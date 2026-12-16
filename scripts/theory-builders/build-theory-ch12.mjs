// Builder for Chapter 12: Information Security and Cyber Laws
// Strictly grounded in all 79 original PDF MCQs (public/data/chapters/ch-12.json)
// and standard CS textbooks (William Stallings, Behrouz A. Forouzan, NCERT Class XI–XII CS, Indian IT Act 2000/2008).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH12_REFERENCES = [
  'William Stallings, Cryptography and Network Security: Principles and Practice, 7th/8th Ed., Pearson.',
  'Behrouz A. Forouzan & Debdeep Mukhopadhyay, Cryptography and Network Security, 3rd Ed., McGraw-Hill.',
  'Charles P. Pfleeger, Shari Lawrence Pfleeger & Jonathan Margulies, Security in Computing, 5th Ed., Prentice Hall.',
  'NCERT Class XI Computer Science — Chapter 11: Societal Impact; NCERT Class XII Computer Science — Cyber Safety, IPR, IT Act & E-Waste.',
  'Information Technology Act, 2000 & Information Technology (Amendment) Act, 2008 (Ministry of Electronics & IT, Government of India) & DPDP Act, 2023.',
  'Kenneth C. Laudon & Carol Guercio Traver, E-Commerce: Business, Technology, Society, Pearson.',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 12-01: DISTRIBUTED INFORMATION SYSTEMS, INTERNET & WEB SERVICES (8 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-01',
    title: 'Distributed Information Systems Security, SOA, Web Services (SOAP/WSDL/UDDI/REST) & Cloud Basics',
    summaryIntro:
      'Modern enterprise applications run as interconnected Distributed Information Systems, Service-Oriented Architectures (SOA), Web Services, and Cloud SaaS platforms rather than isolated mainframes. This topic masters distributed security goals (CIA Triad vs Openness), core defense mechanisms (Authentication, Access Control/RBAC, Encryption, Auditing), Fault Tolerance, DDoS & Insider Threats, SOAP/WSDL/UDDI vs REST, XML Security, and Cloud Security.',
    definitions: [
      {
        term: 'Distributed Information System',
        englishDefinition:
          'A collection of autonomous networked computers communicating over a network via message passing that coordinate their actions to appear to end-users as a single coherent system.',
        hinglishExplanation:
          'Distributed System mein alag-alag autonomous computers network ke through milkar kaam karte hain, lekin user ko lagta hai jaise woh ek hi single system use kar raha hai (jaise UPI, Google Search, ya banking networks).',
      },
      {
        term: 'Fault Tolerance',
        englishDefinition:
          'The architectural property of a distributed system that enables it to continue operating reliably and without service interruption even when one or more nodes or network links fail.',
        hinglishExplanation:
          'Agar distributed system ke kuch servers/nodes crash bhi ho jayein, phir bhi poora system bina ruke chalta rahe — isi ability ko Fault Tolerance kehte hain.',
      },
      {
        term: 'Service-Oriented Architecture (SOA) & Web Services',
        englishDefinition:
          'An architectural style where loosely coupled, platform-independent software services expose standardized network interfaces (SOAP/WSDL/UDDI or REST/HTTP) so heterogeneous systems can interoperate over the Internet.',
        hinglishExplanation:
          'Web Services ke zariye alag-alag languages (Java, Python, .NET) aur alag OS par chalne wale apps Internet par data share kar sakte hain — purane enterprise systems SOAP/XML use karte hain aur modern web/mobile apps REST/JSON.',
      },
      {
        term: 'Role-Based Access Control (RBAC)',
        englishDefinition:
          'An access control model widely deployed in distributed systems that assigns permissions to organizational roles (e.g., Admin, Auditor, Teller) rather than individual users, simplifying administration and least-privilege enforcement.',
        hinglishExplanation:
          'Distributed system mein hazaron users ko ek-ek karke permission dene ke bajay unke Job Role (jaise Manager, Doctor, Student) ko permission di jaati hai — yahi RBAC hai.',
      },
    ],
    detailedContent: `### 1. Security Goals vs Design Properties in Distributed Systems
A classic exam distinction tests what IS vs IS NOT a security goal:
- **Core Security Goals (The CIA Triad)**:
  1. **Confidentiality**: Preventing unauthorized disclosure of sensitive data (enforced via **Encryption** and Access Control).
  2. **Integrity**: Ensuring data is accurate and cannot be altered without authorization (enforced via cryptographic hashes, MACs, and digital signatures).
  3. **Availability**: Ensuring authorized users can access services reliably when needed (protected against **DDoS** via redundancy and rate limiting).
- **Distributed System Design Properties (NOT Security Goals!)**: **Openness** (extensibility via published interfaces), Transparency, Scalability, and Concurrency. In particular, **Openness** improves interoperability, NOT security!

### 2. Core Data-Protection Mechanisms & Threats in Distributed Systems
- **Four Defensive Pillars**:
  1. **Authentication**: Verifies user or device identity so **only verified users access resources**.
  2. **Access Control (especially RBAC)**: Enforces what authenticated principals are allowed to read, write, or execute across distributed nodes.
  3. **Encryption**: Safeguards **data during transmission** (data-in-transit via TLS/IPsec) and data-at-rest over untrusted open networks.
  4. **Auditing**: Logs user actions, logins, and state changes across nodes for forensic accountability.
- **Major Distributed Threats**:
  - **DDoS (Distributed Denial-of-Service)**: Uses a botnet of many compromised computers simultaneously flooding a target distributed system with requests to exhaust CPU, RAM, or bandwidth.
  - **Insider Threats**: A uniquely severe challenge in distributed systems because permissions, APIs, and endpoints are spread across many users, branches, and remote devices, making internal misuse far harder to monitor than in a single locked mainframe!

### 3. Client-Server, SOA & Web Services Stack (SOAP, WSDL, UDDI, REST)
- **Client-Server / 3-Tier Architecture**: Separates Presentation Tier (Browser/App), Application/Logic Tier (Web/API Servers), and Data Tier (Database Cluster).
- **Classic SOAP Web Services Triangle (SOA)**:
  - **SOAP (Simple Object Access Protocol)**: Strict XML-based messaging protocol (Envelope, Header, Body) supporting transport independence (HTTP, SMTP) and enterprise **WS-Security** (message-level **XML Encryption** & **XML Digital Signatures**).
  - **WSDL (Web Services Description Language)**: XML contract describing *what* operations a service offers, message formats, and *where* (endpoint URL) to call it.
  - **UDDI (Universal Description, Discovery, and Integration)**: Yellow-pages directory registry where providers publish WSDL entries and consumers discover services.
- **REST (Representational State Transfer)**: Lightweight, stateless architectural style over HTTP verbs (\`GET\`, \`POST\`, \`PUT\`, \`DELETE\`) using JSON or XML; relies on transport-layer **HTTPS (TLS)** + OAuth 2.0 / JWT tokens for security.

### 4. Cloud Computing & SaaS Security Basics
- **Service Models**: **IaaS** (VMs, networks — e.g., AWS EC2), **PaaS** (managed runtimes — e.g., Google App Engine), **SaaS** (ready end-user apps — e.g., Gmail, Microsoft 365).
- **Shared Responsibility Model**: The Cloud Provider secures the *security OF the cloud* (physical data centers, hypervisors, network hardware), while the Customer ALWAYS remains responsible for *security IN the cloud* (IAM/RBAC, MFA, data encryption, customer configurations — misconfigured storage buckets are the #1 cloud breach cause!).`,
    keyPoints: [
      'CIA Triad (Confidentiality, Integrity, Availability) are distributed security goals; Openness is a system interoperability property, NOT a security goal.',
      'Distributed data protection combines Access Control (most commonly RBAC), Authentication, Encryption (for transmission), and Auditing.',
      'Fault Tolerance enables distributed systems to continue operating even when some nodes fail.',
      'DDoS overwhelms distributed resources using traffic from multiple compromised machines; Insider Threats are a major decentralized monitoring challenge.',
      'Classic Web Services triad: SOAP (XML messaging), WSDL (XML interface contract), UDDI (service registry); WS-Security adds XML Encryption & XML Signatures.',
    ],
    formulas: [],
    tables: [
      {
        title: 'SOAP Web Services vs RESTful Web Services',
        headers: ['Feature', 'SOAP (Simple Object Access Protocol)', 'REST (Representational State Transfer)'],
        rows: [
          ['Nature', 'Strict XML-based Protocol', 'Lightweight Architectural Style'],
          ['Data Format', 'XML only (verbose)', 'JSON (preferred), XML, plain text, HTML'],
          ['Transport', 'HTTP, SMTP, TCP, JMS', 'HTTP / HTTPS verbs (GET, POST, PUT, DELETE)'],
          ['Service Contract', 'WSDL (+ UDDI discovery)', 'OpenAPI / Swagger (optional)'],
          ['Security Model', 'WS-Security (XML Signature/Encryption) + SSL', 'HTTPS (TLS) + OAuth 2.0 / JWT / API Keys'],
          ['Best For', 'Legacy banking, ACID enterprise transactions', 'Modern web/mobile APIs, microservices'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Service-Oriented Architecture (SOA) Web Services Triangle',
        caption: 'Publish–Find–Bind workflow across Provider, Registry, and Consumer',
        ascii: `                     +---------------------------+
                     |    SERVICE REGISTRY       |
                     |          (UDDI)           |
                     +-------------+-------------+
                        ^                     |
           1. Publish   |                     |  2. Find / Discover
             (WSDL)     |                     |       (WSDL)
                        |                     v
      +-----------------+---+             +---+-----------------+
      |  SERVICE PROVIDER   |<----------->|  SERVICE CONSUMER   |
      |  (Exposes Endpoint) |  3. Bind &  |  (Client / App)     |
      +---------------------+ Invoke(SOAP)+---------------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'HTTPS encrypts data point-to-point (hop-by-hop) on the transport layer, whereas WS-Security (XML Encryption/Signature) provides end-to-end message-level security even across intermediate proxy/routing servers.',
    ],
    commonMisconceptions: [
      'Thinking "Openness" is a security goal — FALSE! Openness enables interoperability via open standards, whereas Confidentiality, Integrity, and Availability are the security goals.',
      'Assuming the Cloud Provider handles all security in SaaS — FALSE! Customers still manage RBAC permissions, strong passwords/MFA, and data classification.',
    ],
    examTips: [
      'Original PDF (ch12-q0001): NOT a goal of distributed system security → Openness.',
      'Original PDF (ch12-q0002–q0008): Protection mechanisms = Access Control + Auditing + Authentication; Flood from multiple machines = DDoS; Verify identity = Authentication; Safeguard transmission = Encryption; Widely used access model = RBAC; Survive node failure = Fault Tolerance; Unique challenge = Insider threats.',
    ],
    realWorldApplications: [
      'NPCI’s UPI switch, GSTN tax portal, and Aadhaar e-KYC APIs are massive Indian distributed web-service architectures protected by XML Digital Signatures, TLS mutual auth, RBAC, and fault-tolerant clusters.',
    ],
    connectionsToOtherTopics: [
      'Directly introduces CIA Triad & Attacks (12-02), Access Control Models (12-06), and Firewalls/DDoS defense (12-07).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0001', 'ch12-q0002', 'ch12-q0003', 'ch12-q0004',
      'ch12-q0005', 'ch12-q0006', 'ch12-q0007', 'ch12-q0008',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 12-02: THREATS, ATTACKS, DAMAGE ASSESSMENT & MOBILE/WIRELESS SECURITY (10 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-02',
    title: 'CIA Triad, Active vs Passive Attacks, Malware Taxonomy, Web Attacks & Damage Assessment',
    summaryIntro:
      'Every cyber defense starts with understanding the threat landscape. This topic covers the extended security goals (CIA + Authenticity + Non-Repudiation), External Threat classifications, Stallings’ Active vs Passive Attacks (Masquerade, Replay, Modification, DoS — Teardrop/Smurf/SYN Flood, Bucket Brigade/MITM), Complete Malware Taxonomy (Perverse Software, MBR/Partition Table viruses, Worms, Trojans, Ransomware, Rootkits), Phishing, SQLi/XSS, and Honeypots.',
    definitions: [
      {
        term: 'Active Attack vs Passive Attack',
        englishDefinition:
          'A Passive Attack merely eavesdrops or monitors traffic without altering system resources (hard to detect, prevented via encryption); an Active Attack modifies data streams, impersonates entities, replays packets, or disrupts services (hard to prevent completely, detected and recovered).',
        hinglishExplanation:
          'Passive attack mein attacker chupchap data sunta/padhta hai (eavesdropping, traffic analysis) bina kuch badle — isliye pakadna mushkil hai; Active attack mein woh data badalta hai, fake identity banta hai (Masquerade), ya server down karta hai (DoS).',
      },
      {
        term: 'Masquerade Attack',
        englishDefinition:
          'An active security attack in which one entity pretends (impersonates) to be a different authorized entity to gain illegitimate privileges or deceive a recipient.',
        hinglishExplanation:
          'Jab koi ek entity (attacker) nakli pehchan banakar kisi dusri trusted entity hone ka natak kare (pretend to be another entity), to usey Masquerade Attack kehte hain.',
      },
      {
        term: 'Phishing',
        englishDefinition:
          'A social-engineering attack using deceptive emails, links, or attachments masquerading as legitimate institutions to trick victims into divulging sensitive credentials (Aadhaar, bank account, OTP, passwords).',
        hinglishExplanation:
          'Nakli bank/government email ya SMS bhejkar darakar ya lalach dekar user se uska password, Aadhaar, ya bank card details nikalwane ko Phishing kehte hain.',
      },
      {
        term: 'Malware (Perverse Software)',
        englishDefinition:
          'Short for Malicious Software (also called Perverse Software) — any program deliberately designed to disrupt, damage, spy upon, or gain unauthorized access to a computer system.',
        hinglishExplanation:
          'Malicious Software (Malware) ka hi dusra purana exam term "Perverse Software" hai — isme Virus, Worm, Trojan Horse, Ransomware, Spyware, Adware, Rootkit aur Logic Bomb sab aate hain.',
      },
      {
        term: 'Honeypot System',
        englishDefinition:
          'A deliberately vulnerable decoy computer system or network resource deployed to attract attackers, deflect them away from real production assets, and study their attack tactics and tools.',
        hinglishExplanation:
          'Honeypot ek nakli "jaal" (decoy system) hota hai jo hackers ko attract karne ke liye lagaya jaata hai — taaki security teams unki strategy aur tools ko safely study kar sakein.',
      },
    ],
    detailedContent: `### 1. Security Services: CIA Triad + Authenticity + Non-Repudiation
Beyond **Confidentiality**, **Integrity**, and **Availability**, network security (X.800 / Stallings) demands:
- **Authenticity**: Proof that a communicating entity or message origin is genuinely who it claims to be.
- **Non-Repudiation**: Cryptographic guarantee preventing either the sender from falsely denying having sent a message (*Origin Non-Repudiation*, via Digital Signatures) or the receiver from denying receipt.

### 2. External Threat Categories & Hacking
- **Hacking**: The act of gaining illegal/unauthorized entry to computer files or systems through remote terminals or networks.
- **External Security Threats**:
  1. **Front-Door Threats**: Entering through the normal login interface using stolen/phished valid credentials.
  2. **Back-Door Threats**: Bypassing normal authentication via hidden developer backdoors, trojans, or unpatched vulnerabilities.
  3. **Denial of Service (DoS) Threats**: Exhausting system availability.
  *(Exam Trap: **"Underground Threats"** is NOT a standard external security threat category!)*

### 3. Stallings’ Active vs Passive Attacks (High-Frequency PYQs!)
- **Passive Attacks** (Threaten Confidentiality — Prevention via Encryption):
  1. **Release of Message Contents**: Reading confidential emails, files, or unencrypted chats.
  2. **Traffic Analysis**: Even when traffic is encrypted, observing packet frequency, length, timing, and endpoints to infer sensitive metadata.
- **Active Attacks** (Threaten Integrity, Authenticity & Availability):
  1. **Masquerade**: One entity pretends to be another entity.
  2. **Replay Attack**: Capturing a valid data transmission (e.g., an authenticated customer-to-bank request) and fraudulently **retransmitting/delaying** it later to produce an unauthorized effect. *(Defeated using timestamps & nonces!)*
  3. **Modification of Messages**: Altering, delaying, or reordering legitimate data in transit.
  4. **Man-in-the-Middle (MITM) / Bucket Brigade Attack**: Attacker intercepts communication between two parties (especially unauthenticated **Diffie-Hellman key exchange**), establishes separate keys with each side, and silently relays/alters messages! In Diffie-Hellman literature, MITM is famously dubbed the **Bucket Brigade Attack** *(sometimes printed as "Bucket bridge attack" in Indian exams)*.
  5. **Denial of Service (DoS) Attacks** — Three Classic Examples:
     - **Teardrop Attack**: Sends malformed, overlapping IP fragmentation offsets that crash the target OS during packet reassembly.
     - **Smurf Attack**: Sends ICMP Echo Requests (ping) to a network's broadcast address with the **victim's spoofed source IP**, flooding the victim with amplified replies.
     - **SYN Flood Attack**: Exploits TCP 3-way handshake by sending huge floods of \`SYN\` packets without returning \`ACK\`, exhausting half-open connection tables.
     - *(Exam Trap: **Code Red** is a famous 2001 **Worm** targeting Microsoft IIS servers — NOT a DoS attack type!)*

### 4. Complete Malware (Perverse Software) Taxonomy & Partition Table Damage
- **Virus**: Malicious code attaching to a host executable/boot sector; requires user action to spread. **Hard Disk Damage Alert**: If a boot-sector virus corrupts the **Partition Table** (stored inside the Master Boot Record / MBR), the OS cannot locate any partition and **the entire hard disk becomes totally inaccessible**!
- **Worm**: Standalone self-replicating malware spreading automatically across networks via vulnerabilities (e.g., *Code Red*, *Morris Worm*, *Conficker*); consumes bandwidth/CPU without needing a host file.
- **Trojan Horse**: Disguised as useful legitimate software (e.g., cracked game); does **NOT self-replicate**, opens hidden backdoors.
- **Ransomware**: Encrypts victim files (e.g., *WannaCry*, *Petya*) and demands cryptocurrency ransom for the decryption key.
- **Spyware & Keyloggers**: Covertly monitors browsing/keystrokes and exfiltrates credentials.
- **Adware**: Displays unwanted intrusive advertisements; often bundled with freeware.
- **Rootkit**: Stealthy privileged malware hiding deep inside OS kernel/boot layers to conceal attacker presence from antivirus and OS tools.
- **Logic Bomb / Time Bomb**: Dormant code embedded by an insider that detonates when a specific logical condition or calendar date triggers (e.g., employee fired from payroll DB).

### 5. Web Application Attacks & Social Engineering
- **Social Engineering**: Manipulating human psychology (pretexting, baiting, tailgating, phishing, **Spear Phishing** [targeted], **Whaling** [targeting CEOs], **Vishing** [voice], **Smishing** [SMS]).
- **SQL Injection (SQLi)**: Injecting malicious SQL syntax (e.g., \`' OR '1'='1' --\`) into unsanitized user inputs to bypass login or dump tables. **Fix**: Parameterized Queries / Prepared Statements!
- **Cross-Site Scripting (XSS)**: Injecting malicious JavaScript into web pages viewed by other users to steal session cookies (Stored, Reflected, DOM-based). **Fix**: Output encoding + Content Security Policy (CSP).`,
    keyPoints: [
      'Passive attacks = Eavesdropping & Traffic Analysis (prevent via encryption); Active attacks = Masquerade, Replay, Modification, MITM, DoS.',
      'Masquerade = pretending to be another entity; Bucket Brigade (Bucket bridge) = Man-in-the-Middle attack in Diffie-Hellman.',
      'Teardrop, Smurf, and SYN Flood are DoS attacks; Code Red is a Worm (NOT a DoS attack!).',
      'Corrupting the Partition Table (in MBR) makes the entire hard disk totally inaccessible.',
      'Perverse Software = Malicious Software (Malware); Honeypots are decoy systems attracting attackers to learn their tactics; "Underground Threats" is NOT an external threat category.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Active Attacks vs Passive Attacks (Stallings X.800)',
        headers: ['Dimension', 'Passive Attack', 'Active Attack'],
        rows: [
          ['Data Modification', 'None (read-only observation)', 'Modifies, injects, replays, or blocks traffic'],
          ['Primary Target', 'Confidentiality', 'Integrity, Authenticity, Availability'],
          ['Detection Difficulty', 'Very difficult (leaves no trace)', 'Easier to detect via IDS/logs/hashes'],
          ['Defense Priority', 'Prevention (Strong Encryption)', 'Detection, Mitigation & Recovery'],
          ['Examples', 'Eavesdropping, Packet Sniffing, Traffic Analysis', 'Masquerade, Replay, Modification, MITM, DoS'],
        ],
      },
      {
        title: 'Malware (Perverse Software) Classification Matrix',
        headers: ['Malware Type', 'Self-Replicates?', 'Needs Host File?', 'Primary Behavior / Payload'],
        rows: [
          ['Virus', 'Yes', 'Yes', 'Attaches to executables/MBR; corrupts files/Partition Table'],
          ['Worm', 'Yes (Auto)', 'No (Standalone)', 'Spreads over networks; consumes bandwidth & system resources'],
          ['Trojan Horse', 'No', 'Disguised as app', 'Masquerades as legitimate app; installs remote backdoors'],
          ['Ransomware', 'Sometimes (Worm)', 'No', 'Encrypts victim data and extorts ransom payment'],
          ['Spyware', 'No', 'No', 'Secretly tracks user activity and exfiltrates data'],
          ['Adware', 'No', 'No', 'Forces unwanted pop-ups and tracks ad clicks'],
          ['Rootkit', 'No', 'Hooks OS/Kernel', 'Hides malware & attacker processes at root/admin privilege'],
          ['Logic Bomb', 'No', 'Embedded code', 'Executes destructive payload on specific trigger condition/date'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'SQL Injection Vulnerability vs Parameterized Query Fix',
        language: 'sql',
        code: `-- VULNERABLE (String Concatenation):
-- Attacker enters username: admin' --
SELECT * FROM users WHERE username = 'admin' --' AND password = 'anything';

-- SECURE (Parameterized / Prepared Statement):
PREPARE login_stmt FROM 'SELECT * FROM users WHERE username = ? AND password_hash = ?';
EXECUTE login_stmt USING @user_input, @hashed_pwd;`,
        output: 'Vulnerable query comments out the password check and logs in as admin; Prepared statement treats input strictly as literal data, neutralizing SQLi.',
        explanation:
          'Separating SQL code structure from user-supplied data via prepared statements completely prevents SQL Injection.',
      },
    ],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'UGC NET 2016 (ch12-q0015) Note: When an attacker captures a valid customer-to-banker transmission and retransmits it, the exam keyed **Replay Attack** (even though the stem also mentions altering — strictly speaking, unaltered retransmission = Replay, altered transmission = Modification/MITM).',
    ],
    commonMisconceptions: [
      'Confusing Trojan Horse with Virus/Worm: Trojans do NOT self-replicate!',
      'Thinking Honeypots are antivirus programs or firewalls — FALSE! Honeypots are intentional decoy targets used to study attacker behavior.',
    ],
    examTips: [
      'NVS 2022 (ch12-q0009): Deceptive emails stealing Aadhaar/bank details → Phishing.',
      'Bihar STET 2020 (ch12-q0010): NOT an External Security Threat → Underground Threats.',
      'RPSC 2016 (ch12-q0011, q0012, q0013): Pretending to be another entity = Masquerade; NOT a DoS attack = Code Red; Diffie-Hellman MITM = Bucket Brigade ("Bucket bridge") attack.',
      'DSSSB 2021 (ch12-q0014, q0018): Honeypots = decoy systems to learn attacker tactics; Perverse Software = Malicious Software.',
      'BPSC 2023 (ch12-q0016, q0017): Hard disk totally inaccessible when virus corrupts → Partition table; Illegal entry via remote terminals → Hacking.',
    ],
    realWorldApplications: [
      'Global ransomware outbreaks like WannaCry (2017, exploiting EternalBlue SMB worm vulnerability) demonstrate why patch management, immutable backups, and network segmentation are critical.',
    ],
    connectionsToOtherTopics: [
      'Virus/Worm/Spyware distinctions continue into Network Security (Topic 12-07-01); Diffie-Hellman MITM math is worked out in Topic 12-06-03.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0009', 'ch12-q0010', 'ch12-q0011', 'ch12-q0012', 'ch12-q0013',
      'ch12-q0014', 'ch12-q0015', 'ch12-q0016', 'ch12-q0017', 'ch12-q0018',
    ],
  },

  {
    subChapterId: '12-02',
    title: 'Mobile & Wireless Computing Security: WEP, WPA/WPA2/WPA3, Evil Twin & Bluetooth Attacks',
    summaryIntro:
      'Wireless radio waves broadcast across physical walls, exposing Wi-Fi and Bluetooth networks to passive sniffing and rogue access points. This topic covers the complete evolution of Wi-Fi encryption (WEP → WPA → WPA2/802.11i → WPA3), Evil Twin & Wardriving threats, Bluetooth attacks (Bluejacking, Bluesnarfing, Bluebugging), and mobile endpoint security.',
    definitions: [
      {
        term: 'WPA2 (Wi-Fi Protected Access 2 / IEEE 802.11i)',
        englishDefinition:
          'The long-standing enterprise and consumer WLAN security standard defined by IEEE 802.11i that replaced weak RC4/TKIP with strong AES encryption using CCMP (Counter Mode with CBC-MAC Protocol).',
        hinglishExplanation:
          'Wi-Fi security ka sabse popular standard WPA2 hai (jo IEEE 802.11i standard par based hai) — isme purane weak RC4 ko hata kar strong AES-CCMP encryption use hoti hai.',
      },
      {
        term: 'Evil Twin Attack',
        englishDefinition:
          'A wireless Man-in-the-Middle attack in which an adversary sets up a rogue Wi-Fi Access Point broadcasting the exact same SSID (network name) as a legitimate public hotspot (e.g., "Airport_Free_WiFi") to intercept victim traffic.',
        hinglishExplanation:
          'Attacker kisi cafe ya airport ke free Wi-Fi ke bilkul same naam (SSID) se apna nakli hotspot bana deta hai — user jaise hi us "Evil Twin" se connect hota hai, uska saara unencrypted traffic attacker ke paas jaata hai!',
      },
      {
        term: 'Bluejacking vs Bluesnarfing vs Bluebugging',
        englishDefinition:
          'Three escalating Bluetooth threats: Bluejacking sends unsolicited spam messages/vCards; Bluesnarfing silently steals stored data (contacts, emails, photos); Bluebugging seizes full remote command control of the device.',
        hinglishExplanation:
          'Bluetooth ke 3 famous attacks yaad rakho (severity badhte order mein): Bluejacking = sirf bina maange spam messages bhejna (harmless prank); Bluesnarfing = phone ka private data chura lena; Bluebugging = poora phone remotely control kar lena!',
      },
    ],
    detailedContent: `### 1. Evolution of IEEE 802.11 Wireless (Wi-Fi) Security Standards
1. **WEP (Wired Equivalent Privacy, 1997)** — *COMPLETELY BROKEN*:
   - Used **RC4** stream cipher with tiny **24-bit Initialization Vectors (IVs)** and static shared keys. IVs repeat rapidly, letting tools like Aircrack-ng crack WEP in under 2 minutes!
2. **WPA (Wi-Fi Protected Access, 2003)** — *DEPRECATED*:
   - Interim software-upgradeable bridge using **TKIP (Temporal Key Integrity Protocol)** with 48-bit IVs and MIC (Michael) integrity check, still over RC4. Vulnerable to TKIP/Beck-Tews attacks.
3. **WPA2 (IEEE 802.11i, 2004)** — *WIDELY DEPLOYED*:
   - Replaced RC4/TKIP with **AES (128-bit)** in **CCMP** mode for both encryption and message integrity. Modes: **WPA2-Personal (PSK)** for homes and **WPA2-Enterprise (802.1X / RADIUS)** for organizations. *(Subject to KRACK key-reinstallation attack if unpatched.)*
4. **WPA3 (2018)** — *MODERN GOLD STANDARD*:
   - Replaces vulnerable PSK 4-way handshake with **SAE (Simultaneous Authentication of Equals / Dragonfly handshake)**, stopping offline dictionary attacks and providing **Forward Secrecy**; mandates Protected Management Frames (PMF) and 192-bit security suite for Enterprise.

### 2. Common Wireless & Mobile Attack Vectors
- **Rogue Access Point**: Unauthorized Wi-Fi AP plugged into a corporate Ethernet port bypassing firewalls.
- **Evil Twin AP**: Rogue AP impersonating a legitimate SSID to harvest credentials via captive portals or MITM.
- **Deauthentication Flood**: Spoofing unencrypted 802.11 management frames to kick victims off legitimate Wi-Fi so they auto-reconnect to an Evil Twin (mitigated by WPA3 PMF / 802.11w).
- **Wardriving**: Driving/walking around with GPS + directional antennas mapping open/weak Wi-Fi networks.
- **Bluetooth Threats**: Keep Bluetooth non-discoverable when unused to prevent **Bluejacking** (unsolicited OBEX messages), **Bluesnarfing** (unauthorized data theft), and **Bluebugging** (AT-command remote device hijacking).
- **Mobile Device Defenses**: Full-disk encryption, biometric/PIN screen lock, Mobile Device Management (MDM) with remote wipe, avoiding unencrypted public Wi-Fi without a **VPN**, and installing apps strictly from verified app stores.`,
    keyPoints: [
      'Wi-Fi evolution: WEP (RC4, 24-bit IV, broken) -> WPA (RC4/TKIP, deprecated) -> WPA2 (IEEE 802.11i, AES-CCMP) -> WPA3 (SAE Dragonfly, Forward Secrecy).',
      'Evil Twin = Rogue Wi-Fi AP cloning a trusted SSID to intercept traffic.',
      'Bluetooth attacks: Bluejacking (spam messages) < Bluesnarfing (data theft) < Bluebugging (full remote control).',
      'Always tunnel traffic through a VPN on public Wi-Fi to defeat Evil Twin sniffing.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Wi-Fi Security Standards Comparison (WEP vs WPA vs WPA2 vs WPA3)',
        headers: ['Standard', 'Cipher / Protocol', 'Key Exchange / Auth', 'Security Status'],
        rows: [
          ['WEP (1997)', 'RC4 + 24-bit IV (CRC-32)', 'Static shared key', 'Broken (cracked in minutes)'],
          ['WPA (2003)', 'RC4 + TKIP (48-bit IV)', 'PSK / 802.1X', 'Deprecated / Vulnerable'],
          ['WPA2 (802.11i)', 'AES-CCMP (128-bit)', '4-way PSK / 802.1X', 'Strong (patch against KRACK)'],
          ['WPA3 (2018)', 'AES-GCMP / 192-bit Enterprise', 'SAE (Dragonfly) + Forward Secrecy', 'Current Gold Standard'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Hiding a Wi-Fi SSID (disabling SSID broadcast) and MAC-address filtering are "security through obscurity" — attackers easily sniff probe requests and spoof allowed MAC addresses in seconds.',
    ],
    commonMisconceptions: [
      'Confusing Bluejacking with Bluesnarfing: Bluejacking only SENDS unsolicited messages (no data stolen); Bluesnarfing STEALS private contacts/files!',
    ],
    examTips: [
      'Remember IEEE 802.11i = WLAN Security Standard (WPA2) — directly tested in HTET PGT CS 2019 (ch12-q0059 in Subchapter 12-07)!',
    ],
    realWorldApplications: [
      'Enterprise campuses combine WPA2/WPA3-Enterprise with RADIUS/802.1X certificates and Wireless IDS (WIDS) sensors to detect Evil Twin hotspots automatically.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to IEEE 802.11i in Subchapter 12-07 and AES/RC4 ciphers in Subchapter 12-06.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [],
  },

  // =========================================================================
  // SUBCHAPTER 12-03: SECURITY THREATS TO E-COMMERCE, E-GOVERNANCE & EDI (14 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-03',
    title: 'E-Commerce, E-Business, M-Commerce, E-Governance Models & EDI Standards',
    summaryIntro:
      'Electronic Commerce, Mobile Commerce, E-Governance, and Electronic Data Interchange (EDI) form the backbone of the digital economy — and generated 14 original PDF MCQs across BPSC, Bihar STET, UGC NET, KVS, DSSSB, RPSC, and LT Grade exams! This topic masters every business model (B2B/B2C/C2C/C2B/G2C/G2B), E-Commerce vs E-Business scope, Reverse Auctions, Vertical vs Horizontal marketplaces, B2B Net Marketplaces vs Private Industrial Networks, Online Direct Marketing, E-Banking, M-Commerce, and EDI (ANSI X12 & UN/EDIFACT).',
    definitions: [
      {
        term: 'E-Commerce vs E-Business',
        englishDefinition:
          'E-Commerce is the buying and selling of goods and services over the Internet; E-Business (Digital Business) is a broader umbrella encompassing E-Commerce PLUS all digitally enabled internal processes (ERP, CRM, SCM, HR, payroll).',
        hinglishExplanation:
          'Yaad rakho: E-Commerce sirf online kharid-farokht (buying & selling) hai, jabki E-Business mein E-Commerce ke saath company ke saare internal digital systems (inventory, HR, CRM) bhi aate hain — isliye E-Commerce ka scope E-Business se NARROWER (chhota) hota hai!',
      },
      {
        term: 'Reverse Auction',
        englishDefinition:
          'A procurement model (common in B2B e-commerce) in which a single buyer posts its demand for a specified quantity of goods and multiple sellers compete by submitting successively LOWER price bids until one lowest-cost seller wins.',
        hinglishExplanation:
          'Normal auction mein buyers boli badhate hain (highest bid jeetti hai), lekin Reverse Auction mein buyer apni requirement daalta hai aur sellers ek-dusre se KAM (lower) price ki boli lagate hain — sabse sasta bid dene wala seller jeetta hai!',
      },
      {
        term: 'Vertical vs Horizontal E-Marketplace',
        englishDefinition:
          'A Vertical E-Marketplace connects buyers and sellers operating within a single specialized industry or niche (e.g., steel, healthcare, pharma); a Horizontal E-Marketplace serves multiple diverse industries (e.g., Amazon, eBay).',
        hinglishExplanation:
          'Vertical marketplace sirf EK specific industry ke buyers aur sellers ko jodta hai (jaise sirf textiles ya medical supplies), jabki Horizontal marketplace har tarah ki categories bechta hai (jaise Amazon).',
      },
      {
        term: 'EDI (Electronic Data Interchange)',
        englishDefinition:
          'The standardized computer-to-computer exchange of structured business documents (Purchase Orders, Invoices, Advance Ship Notices) between trading partners in machine-readable formats without human re-keying.',
        hinglishExplanation:
          'EDI mein do companies ke computers bina kagaz (paperless) aur bina manual typing ke direct standard electronic format mein Purchase Order aur Invoices exchange karte hain — mukhya standards hain ANSI X12 (USA) aur UN/EDIFACT (International).',
      },
    ],
    detailedContent: `### 1. Core E-Commerce & E-Governance Models
- **B2B (Business-to-Business)**: Wholesale transactions between enterprises (e.g., *Alibaba*, *IndiaMART*, OEM-to-supplier portals). Largest share of global e-commerce volume! Two main types of Internet-based B2B commerce (Laudon & Traver):
  1. **Net Marketplaces** (digital hubs uniting many buyers & sellers — e-distributors, e-procurement, exchanges, industry consortia).
  2. **Private Industrial Networks (Private Trading Exchanges / PTX)**: Web-enabled private networks coordinating supply chains between a lead firm and its trusted partners (e.g., Walmart Retail Link).
- **B2C (Business-to-Consumer)**: Businesses selling directly to retail consumers (e.g., *Amazon*, *Flipkart*, *Myntra*). Uses **Online Direct Marketing** to sell directly over the Internet bypassing physical **Brick-and-Mortar** stores.
- **C2C (Consumer-to-Consumer)**: Consumers selling directly to other consumers via an intermediary platform (e.g., *OLX*, *eBay*, *Quikr*).
- **C2B (Consumer-to-Business)**: Individuals offering products/services/bids to companies (e.g., *Upwork*, *Freelancer*, stock-photo contributors, Priceline).
- **E-Governance Models**:
  - **G2C (Government-to-Citizen)**: *DigiLocker*, *UMANG*, *e-Seva*, online passport/PAN, land records.
  - **G2B (Government-to-Business)**: *MCA21*, *GST Portal*, *GeM (Government e-Marketplace)* reverse auctions.
  - **G2G (Government-to-Government)**: Inter-departmental digital coordination (*e-Office*, *CCTNS*).
  - **G2E (Government-to-Employee)**: Online payroll, PF, service books.

### 2. Eight Key Components of an E-Commerce Business Model (Laudon & Traver)
Every viable e-commerce business model integrates **8 elements** (explicitly tested in RPSC 2016):
1. **Value Proposition** (why customers buy from you)
2. **Revenue Model** (advertising, subscription, transaction fee, sales, affiliate)
3. **Market Opportunity**
4. **Competitive Environment**
5. **Competitive Advantage**
6. **Market Strategy** (promotion & customer acquisition plan)
7. **Organizational Development** (how work is structured inside the firm)
8. **Management Team**

### 3. E-Banking & M-Commerce (Mobile Commerce)
- **E-Banking (Electronic Banking)**: Uses electronic means to transfer funds directly from one bank account to another rather than using physical cash or paper cheques (includes NEFT, RTGS, IMPS, net banking, mobile banking).
- **M-Commerce**: Buying and selling goods/services over wireless handheld devices (smartphones/tablets). Key traits (DSSSB 2021):
  1. **Mobile security** (lost devices, rogue Wi-Fi, malicious apps) is one of its most prominent impediments;
  2. Reduces overall transaction costs through streamlined digital workflows;
  3. Provides ubiquity, instant connectivity, and location-based personalization.

### 4. EDI (Electronic Data Interchange) Standards & Transport
- **ANSI ASC X12**: Dominant North American EDI standard (e.g., \`850\` = Purchase Order, \`810\` = Invoice).
- **UN/EDIFACT** (*Electronic Data Interchange For Administration, Commerce and Transport*): Global international standard maintained by the United Nations.
- **Transport Channels**: Legacy **VAN (Value-Added Network)** private mailboxes vs modern encrypted Internet EDI using **AS2 (Applicability Statement 2)** over HTTPS with S/MIME digital signatures.`,
    keyPoints: [
      'E-Commerce (buying/selling online) has a NARROWER scope than E-Business / Digital Business.',
      'Four primary E-Commerce models: B2B (largest revenue), B2C (Amazon/Flipkart), C2C (OLX/eBay), C2B (Upwork).',
      'Reverse Auction = buyer posts demand, sellers compete by submitting successively LOWER bids.',
      'Vertical E-Marketplace = buyers & sellers from the SAME industry; Horizontal = across many industries.',
      'Two main Internet-based B2B commerce types: Net Marketplaces and Private Industrial Networks.',
      'E-Banking transfers funds electronically between accounts instead of cash/cheque; Online Direct Marketing sells directly online bypassing Brick & Mortar.',
      'EDI key standards: ANSI X12 (North America) and UN/EDIFACT (International).',
    ],
    formulas: [],
    tables: [
      {
        title: 'E-Commerce & E-Governance Models Matrix',
        headers: ['Model', 'Participants', 'Real-World Examples', 'Primary Mechanism'],
        rows: [
          ['B2B', 'Business ↔ Business', 'Alibaba, IndiaMART, Ariba', 'Net Marketplaces, Private Industrial Networks, EDI'],
          ['B2C', 'Business → Consumer', 'Amazon, Flipkart, Myntra', 'Online Direct Marketing, Retail Storefronts'],
          ['C2C', 'Consumer ↔ Consumer', 'OLX, eBay, Quikr', 'Classifieds & Peer Auctions'],
          ['C2B', 'Consumer → Business', 'Upwork, Shutterstock', 'Freelance Bids & Reverse Pricing'],
          ['G2C', 'Government → Citizen', 'DigiLocker, UMANG, Passport Seva', 'Digital Public Services'],
          ['G2B', 'Government ↔ Business', 'GST Portal, GeM, MCA21', 'E-Procurement, Reverse Auctions, Tax Filing'],
        ],
      },
      {
        title: 'Vertical vs Horizontal E-Marketplaces',
        headers: ['Feature', 'Vertical E-Marketplace', 'Horizontal E-Marketplace'],
        rows: [
          ['Scope', 'Single specific industry / niche', 'Multiple diverse industries'],
          ['Product Range', 'Deep specialized domain goods', 'Wide general-purpose catalog'],
          ['Example', 'ChemConnect (chemicals), SteelMint', 'Amazon, eBay, Alibaba general'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'BPSC 2024 Trap (ch12-q0029): Between Alibaba (predominantly B2B wholesale), Amazon (classic B2C retail), and Google (search/ads), **Amazon** is the canonical B2C E-Commerce website!',
      'BPSC 2024 Trap (ch12-q0028): "Which is NOT a common E-Commerce model?" when options are B2C, C2B, C2C → ALL three ARE common E-Commerce models, so the answer is **E: None of the above**!',
    ],
    commonMisconceptions: [
      'Assuming E-Commerce is wider than E-Business — FALSE! E-Commerce is a SUBSET (narrower scope) of E-Business.',
      'Confusing Reverse Auction with regular Auction: in Reverse Auction, SELLERS bid LOWER prices, not buyers bidding higher!',
    ],
    examTips: [
      'Bihar STET 2023 (ch12-q0019, q0020, q0021): B2B/B2C/C2B = All of the above; Sellers submit successively lower bids = Reverse Auction; Same industry = Vertical marketplace.',
      'RPSC 2016 (ch12-q0022): E-commerce business model components include BOTH Value proposition/Competitive env/Revenue model AND Market strategy/Org dev/Management team.',
      'LT Grade 2018 (ch12-q0024): Two main types of Internet-based B2B commerce → Net marketplaces and private industrial networks.',
      'BPSC 2024 (ch12-q0026–q0029): E-commerce has NARROWER scope than E-business; Online Direct Marketing specializes in selling online; Amazon = B2C.',
      'UGC NET 2015 (ch12-q0030): Electronic transfer of funds directly between accounts → E-Banking. KVS 2017 (ch12-q0031): Buying/selling over Internet → E-Commerce. DSSSB 2021 (ch12-q0032): All 3 statements about M-Commerce are correct.',
    ],
    realWorldApplications: [
      'India’s Government e-Marketplace (GeM) uses B2G/G2B Reverse Auctions to procure public supplies transparently at lower costs.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to E-Commerce Security Protocols (SSL/TLS, SET, PKI in Topic 12-03-02) and Electronic Payment Systems (Topic 12-04-01).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0019', 'ch12-q0020', 'ch12-q0021', 'ch12-q0022', 'ch12-q0024',
      'ch12-q0026', 'ch12-q0027', 'ch12-q0028', 'ch12-q0029', 'ch12-q0030',
      'ch12-q0031', 'ch12-q0032',
    ],
  },

  {
    subChapterId: '12-03',
    title: 'E-Commerce Security Threats, SSL/TLS, SET Dual Signatures & PKI / X.509 Digital Certificates',
    summaryIntro:
      'Without ironclad cryptographic trust, online shoppers would never enter card numbers over the public Internet. This topic covers E-Commerce security threats (Information Destruction, Alteration, Release), SSL/TLS architecture, the SET (Secure Electronic Transaction) protocol with Dual Signatures, Public Key Infrastructure (PKI), X.509 Digital Certificates, Certificate Authorities (CA), and E-Commerce fraud mitigations.',
    definitions: [
      {
        term: 'SSL / TLS (Secure Sockets Layer / Transport Layer Security)',
        englishDefinition:
          'A cryptographic protocol suite sitting between the Transport Layer (TCP) and Application Layer (HTTP) that provides server/client authentication, encrypted confidentiality, and MAC-verified integrity for HTTPS.',
        hinglishExplanation:
          'Browser ke address bar mein jo lock icon (HTTPS) dikhta hai, woh TLS (purana naam SSL) ki wajah se hota hai — yeh TCP ke UPAR aur HTTP ke NEECHE kaam karta hai aur data ko encrypt karke safe banata hai.',
      },
      {
        term: 'SET (Secure Electronic Transaction)',
        englishDefinition:
          'A specialized cryptographic e-commerce payment protocol designed by Visa and MasterCard that uses Dual Signatures so the Merchant sees only Order Information (never the customer’s card number) and the Bank sees only Payment Information (never what items were bought).',
        hinglishExplanation:
          'SSL mein merchant ko aapka card number dikh jaata hai, lekin SET protocol mein **Dual Signature** ki wajah se merchant ko sirf Order details dikhti hain (card number nahi!) aur bank ko sirf Payment details dikhti hain (aapne kya kharida woh nahi!).',
      },
      {
        term: 'Public Key Infrastructure (PKI) & X.509 Digital Certificate',
        englishDefinition:
          'The governance and cryptographic ecosystem (CA, RA, Repositories, CRL/OCSP) that issues, distributes, and revokes X.509 Digital Certificates binding an entity’s identity to its Public Key via the CA’s digital signature.',
        hinglishExplanation:
          'Digital Certificate ek online "Passport / Aadhaar" hota hai jo Trusted Certificate Authority (CA) sign karke deti hai — yeh verify karta hai ki website ki Public Key sach mein usi asli website (jaise sbi.co.in) ki hai, kisi hacker ki nahi.',
      },
    ],
    detailedContent: `### 1. Security Requirements & Threats in E-Commerce
Every e-commerce transaction MUST guarantee **Confidentiality**, **Integrity**, **Security (Availability & Authentication)**, and **Non-Repudiation**:
- **Three Classic Information Security Threats** (LT Grade 2018):
  1. **Information Destruction** (attacks Availability — deleting order databases, ransomware, hardware sabotage).
  2. **Information Alteration** (attacks Integrity — tampering with product prices, shipping address, or transfer amount in transit).
  3. **Information Release** (attacks Confidentiality — leaking credit card numbers, Aadhaar, passwords via sniffing or SQLi).
- **E-Commerce Frauds & Mitigations**: Web skimming (*Magecart* JS injection), Carding (automated testing of stolen card dumps), Phishing storefronts, Chargeback fraud, and Account Takeover — mitigated by TLS 1.3, PCI-DSS compliance, Web Application Firewalls (WAF), Tokenization, and 3-D Secure OTP.

### 2. SSL / TLS Architecture (HTTPS)
- **Layer Placement**: Operates **above TCP (Transport Layer) and below Application Layer** (HTTP → HTTPS on port 443).
- **Two Core Sub-Protocols**:
  1. **Handshake Protocol**: Authenticates server using its **X.509 Digital Certificate**, negotiates Cipher Suite, and establishes a shared symmetric **Session Key** using asymmetric cryptography (RSA or Ephemeral Diffie-Hellman ECDHE for Forward Secrecy).
  2. **Record Protocol**: Fragments application messages, optionally compresses, appends HMAC/AEAD tag (Integrity), and encrypts using fast symmetric AES-GCM (Confidentiality).

### 3. SET (Secure Electronic Transaction) & Dual Signatures
Why did Visa/MasterCard invent SET? Because SSL secures the channel, NOT the merchant's honesty!
- Customer creates **OI (Order Information)** and **PI (Payment Information)**.
- Computes hashes: \`OIMD = H(OI)\` and \`PIMD = H(PI)\`.
- Concatenates and hashes both: \`POMD = H(PIMD || OIMD)\`, then signs \`POMD\` with the **Customer's Private Key** to create the **Dual Signature (DS)**.
- **Privacy Guarantee**:
  - Merchant receives: \`OI\`, \`PIMD\` (hash only — cannot read card number!), \`DS\`, and Encrypted \`PI\` (encrypted with Bank's public key).
  - Payment Gateway / Bank receives: \`PI\`, \`OIMD\` (hash only — cannot see items purchased!), and \`DS\`.
  - Both independently verify the Dual Signature without ever seeing the other's confidential payload!

### 4. PKI Components & X.509 Certificate Fields
- **CA (Certificate Authority)**: Trusted third party (e.g., DigiCert, Let's Encrypt, CCA India / eMudhra) that digitally signs certificates using the CA's Private Key.
- **RA (Registration Authority)**: Verifies applicant identity before the CA issues a certificate.
- **CRL (Certificate Revocation List)** & **OCSP (Online Certificate Status Protocol)**: Check whether a compromised certificate has been revoked before expiry.
- **Mandatory X.509 Certificate Contents**: Version, Serial Number, Signature Algorithm, **Issuer (CA) Name**, Validity Period (\`Not Before\` / \`Not After\`), Subject Name, **Subject's Public Key**, and **CA's Digital Signature**.`,
    keyPoints: [
      'E-Commerce transactions must guarantee Integrity, Confidentiality, and Security (plus Authenticity & Non-Repudiation).',
      'Information Destruction (Availability), Information Alteration (Integrity), and Information Release (Confidentiality) are ALL security threats.',
      'SSL/TLS operates above TCP (Transport Layer) and below Application Layer; uses asymmetric crypto during Handshake and fast symmetric crypto in Record Protocol.',
      'SET uses Dual Signatures so the Merchant cannot read payment card info and the Bank cannot read order item details.',
      'X.509 Digital Certificates ALWAYS contain the issuing CA’s name, Subject’s Public Key, Validity Period, Serial Number, and CA’s signature.',
    ],
    formulas: [
      {
        name: 'SET Dual Signature Construction',
        formula: 'DS = E(PR_Customer,  H( H(PI) || H(OI) ))',
        variables: 'PI = Payment Info, OI = Order Info, H = SHA hash, PR_Customer = Customer Private Key',
        derivationOrNote: 'Cryptographically links Order Info and Payment Info while keeping each confidential from the unauthorized party.',
        example: 'Merchant verifies DS using H(OI) computed locally + PIMD received, without ever decrypting PI.',
      },
    ],
    tables: [
      {
        title: 'SSL/TLS vs SET Protocol Comparison',
        headers: ['Feature', 'SSL / TLS', 'SET (Secure Electronic Transaction)'],
        rows: [
          ['Primary Scope', 'General-purpose secure web channel', 'Card-based e-commerce payment security'],
          ['Parties Authenticated', 'Usually Server only (optional Client)', 'Customer, Merchant, AND Payment Gateway (3-way)'],
          ['Merchant Sees Card #?', 'Yes (unless tokenized)', 'NO (hidden via Bank’s Public Key & Dual Signature)'],
          ['Deployment Overhead', 'Low (built into every browser)', 'High (required client wallets & CAs — superseded by 3-DS/Tokenization)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'SET Dual Signature Privacy Split',
        caption: 'Merchant sees Order only; Bank sees Payment only; Both verify link via Dual Signature',
        ascii: `    Payment Info (PI)                  Order Info (OI)
           |                                  |
         [Hash]                             [Hash]
           v                                  v
         PIMD                               OIMD
           \\                                 /
            +--------> [Concat & Hash] <----+
                             |
                           POMD
                             |
                  [Sign w/ Customer PR_key]
                             |
                             v
                    DUAL SIGNATURE (DS)
                      /             \\
       To BANK: PI + OIMD + DS     To MERCHANT: OI + PIMD + DS`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Although SET was largely replaced in consumer retail by HTTPS + 3-D Secure + PCI-DSS Tokenization due to client-certificate complexity, SET Dual Signatures remain a staple CS exam topic.',
    ],
    commonMisconceptions: [
      'Believing a Digital Certificate does NOT contain the CA’s name — FALSE! Every X.509 certificate explicitly includes the Issuer (CA) name (tested directly in DSSSB 2021, ch12-q0047).',
    ],
    examTips: [
      'Bihar STET 2023 (ch12-q0023): During E-Commerce transaction ensure → Integrity, Confidentiality, Security (All of the above).',
      'LT Grade 2018 (ch12-q0025): Possible security threats → Information destruction, Information alteration, Information release (All of the above).',
    ],
    realWorldApplications: [
      'India’s Controller of Certifying Authorities (CCA) operates the Root PKI hierarchy powering e-Sign, MCA21 filings, and Income Tax DSC signatures.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Digital Certificates & Signatures (Topic 12-06-03) and SSL Layer Placement (Topic 12-07-01).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0023', 'ch12-q0025'],
  },

  // =========================================================================
  // SUBCHAPTER 12-04: CONCEPTS IN ELECTRONIC PAYMENT SYSTEMS, E-CASH, CARDS (2 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-04',
    title: 'Electronic Payment Systems, E-Cash (Blind Signatures), Cards (EMV/3-DS) & Indian Payment Rails (UPI/IMPS/MMID)',
    summaryIntro:
      'Electronic Payment Systems convert commercial intent into authenticated, tamper-proof money movement. This topic covers Payment Gateways, E-Cash & Chaum’s Blind Signatures, Credit/Debit Cards (CVV, EMV Chip, 3-D Secure, Tokenization), Smart Cards, Digital Wallets, what is NOT an e-payment (Cash on Delivery), and India’s NPCI/RBI digital payment rails including MMID (7-digit IMPS identifier), UPI, NEFT, and RTGS.',
    definitions: [
      {
        term: 'Electronic Payment (E-Payment)',
        englishDefinition:
          'Any paperless financial transaction in which value is transferred electronically between payer and payee via digital channels (cards, net banking, UPI, e-wallets) without physical cash or paper cheques.',
        hinglishExplanation:
          'Bina physical cash ya cheque ke digital tarike se paisa bhejna E-Payment hai (jaise UPI, Debit Card, Net Banking, E-Wallet). Dhyaan rahe: **Cash on Delivery (COD)** ek e-payment mode NAHI hai kyunki isme delivery ke waqt physical cash diya jaata hai!',
      },
      {
        term: 'MMID (Mobile Money Identifier)',
        englishDefinition:
          'A unique 7-digit number issued by a bank to its customer upon registering for mobile banking, used alongside the customer’s mobile number to identify the beneficiary account for instant IMPS fund transfers in India.',
        hinglishExplanation:
          'India mein IMPS ke zariye mobile banking transfer karne ke liye bank ek **7-digit** unique number deta hai jise **MMID (Mobile Money Identifier)** kehte hain.',
      },
      {
        term: 'Blind Signature (E-Cash / DigiCash)',
        englishDefinition:
          'A cryptographic signing scheme invented by David Chaum in which a bank digitally signs a blinded electronic coin without seeing its serial number, preserving payer anonymity while preventing counterfeiting and double-spending.',
        hinglishExplanation:
          'E-Cash mein physical note jaisi privacy dene ke liye David Chaum ne Blind Signature banaya — bank coin ko sign karke validate kar deta hai bina uska serial number dekhe, taaki bank yeh track na kar sake ki user ne woh note kahan kharch kiya!',
      },
      {
        term: 'Card Tokenization',
        englishDefinition:
          'A PCI-DSS and RBI-mandated security process that replaces sensitive 16-digit Primary Account Numbers (PAN) with unique, domain-restricted surrogate Tokens so merchants never store raw card credentials.',
        hinglishExplanation:
          'Tokenization aapke asli 16-digit card number ko ek random "Token" se replace kar deta hai — agar merchant ka database hack bhi ho jaye, to hacker ko sirf bekar token milega, asli card number nahi!',
      },
    ],
    detailedContent: `### 1. Electronic Payment Gateway Architecture
When a customer pays online, four entities interact in real time:
1. **Customer (Cardholder)** submits payment via Merchant Checkout.
2. **Payment Gateway** (e.g., Razorpay, PayU, Stripe) encrypts credentials and routes requests safely.
3. **Acquiring Bank (Merchant's Bank) & Card Network** (RuPay, Visa, MasterCard) routes authorization to the customer's bank.
4. **Issuing Bank (Customer's Bank)** checks balance/fraud/OTP, approves (**Authorization**), and settles funds (**Clearing & Settlement**, typically T+1).
- **Exam Alert**: **Cash on Delivery (COD)** involves handing over physical currency upon delivery — it is explicitly **NOT an e-payment mode**, even when placed on an e-commerce app like Paytm or Amazon!

### 2. E-Cash & Smart Cards
- **E-Cash (Electronic Cash)**: Digital bearer tokens representing stored monetary value. Solves two hard security problems:
  1. **Anonymity**: Achieved via **Blind Signatures** (Chaum, 1983).
  2. **Double-Spending Prevention**: Online verification against the bank's spent-serial-number ledger (or tamper-resistant hardware chips + identity-revealing cryptographic traps for offline e-cash).
- **Smart Cards**: Plastic cards with an embedded microprocessor/secure element chip — **Contact Cards** (inserted into reader) and **Contactless NFC Cards** (tap-to-pay via ISO 14443).

### 3. Credit Cards & Debit Cards Security Controls
- **CVV / CVC (Card Verification Value/Code)**: 3-digit (Visa/MasterCard/RuPay) or 4-digit (Amex) security code printed on the card (NOT stored on magnetic stripe) verifying physical card possession in Card-Not-Present (CNP) online payments.
- **EMV Chip (Europay, MasterCard, Visa)**: Generates a **unique dynamic cryptographic code (ARQC)** for every single transaction — eliminating magnetic-stripe cloning/skimming!
- **3-D Secure (3DS — Verified by Visa / MasterCard Identity Check / RuPay PaySecure)**: Adds **Two-Factor Authentication (2FA)** via SMS OTP or biometric bank-app approval (mandated by RBI as AFA — Additional Factor of Authentication).
- **Digital Wallets (Prepaid Payment Instruments / PPI)**: Categorized by RBI as **Closed** (merchant-only, e.g., brand gift cards), **Semi-Closed** (accepted at partner merchants, no cash withdrawal — e.g., Paytm/PhonePe Wallet), and **Open** (bank-issued cards/wallets allowing ATM withdrawal).

### 4. India’s Digital Payment Ecosystem (NPCI & RBI)
- **UPI (Unified Payments Interface)**: Real-time 24×7 mobile push/pull payments using a **VPA (Virtual Payment Address, e.g., \`name@upi\`)** + 2-factor device binding & MPIN — no need to share IFSC/account numbers!
- **IMPS (Immediate Payment Service)**: Real-time 24×7 interbank transfer using either (Account + IFSC) OR (Mobile Number + **7-digit MMID**).
- **NEFT (National Electronic Funds Transfer)**: 24×7 electronic transfer settled in **half-hourly batches** (no minimum limit).
- **RTGS (Real-Time Gross Settlement)**: 24×7 real-time individual settlement for **high-value transfers (minimum ₹2 Lakh)**.`,
    keyPoints: [
      'Cash on Delivery (COD) is NOT an e-payment mode; E-wallet, Debit/Credit Card, Net Banking, and UPI are e-payments.',
      'MMID (Mobile Money Identifier) is a 7-digit number issued by banks to identify mobile money users for IMPS transactions.',
      'EMV chips generate dynamic per-transaction cryptograms (defeating skimming); Tokenization replaces raw 16-digit PANs with merchant-specific tokens.',
      'E-Cash uses Chaum’s Blind Signatures for privacy and serial-number tracking to prevent double-spending.',
      'NEFT = half-hourly batches (no minimum); RTGS = real-time gross settlement (min ₹2 Lakh); IMPS & UPI = instant 24×7.',
    ],
    formulas: [],
    tables: [
      {
        title: 'India’s Electronic Fund Transfer Rails Compared',
        headers: ['System', 'Operator', 'Settlement Mode', 'Minimum Limit', 'Key Identifier'],
        rows: [
          ['UPI', 'NPCI', 'Instant real-time (24×7)', '₹1', 'VPA (user@bank) + MPIN'],
          ['IMPS', 'NPCI', 'Instant real-time (24×7)', '₹1', 'Mobile + 7-digit MMID (or A/c + IFSC)'],
          ['NEFT', 'RBI', 'Half-hourly batches (24×7)', '₹1 (No min)', 'Account Number + 11-char IFSC'],
          ['RTGS', 'RBI', 'Real-time gross (24×7)', '₹2,00,000', 'Account Number + 11-char IFSC'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Remember IFSC (Indian Financial System Code) is an **11-character** alphanumeric code (first 4 = bank code, 5th character is always `0`, last 6 = branch code), whereas MMID is a **7-digit** numeric code!',
    ],
    commonMisconceptions: [
      'Thinking COD on an online app counts as an e-payment — FALSE! Only digital value transfers count as e-payment.',
      'Confusing MMID with MCID or RSID — MMID stands for Mobile Money Identifier.',
    ],
    examTips: [
      'RPSC 2016 (ch12-q0033): Payment mode NOT an e-payment on Paytm → Cash on delivery payment.',
      'Bihar STET 2023 (ch12-q0034): Used to identify mobile money → MMID (Mobile Money Identifier).',
    ],
    realWorldApplications: [
      'UPI processes billions of monthly transactions across India using device-bound cryptographic tokens, VPA abstraction, and mandatory two-factor MPIN verification.',
    ],
    connectionsToOtherTopics: [
      'Links directly to E-Banking & SET Dual Signatures (Subchapter 12-03) and Salami Financial Attacks (Subchapter 12-10).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0033', 'ch12-q0034'],
  },

  // =========================================================================
  // SUBCHAPTER 12-05: PHYSICAL SECURITY, DISASTER, CONTROLS & ENTRY CONTROLS (2 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-05',
    title: 'Physical Security, Environmental Controls, Entry Controls, Endpoint Hardening & Disaster Recovery',
    summaryIntro:
      'Even unbreakable 256-bit AES encryption collapses if an intruder walks out the door with the hard drive, floods the server room, or logs your keystrokes. This topic covers Physical & Environmental threats, Power/HVAC/Fire Suppression (Halon, FM-200, CO₂), Physical Access Controls (Biometrics, Mantraps, RFID, CCTV), Endpoint Anti-Keylogger Virtual Keyboards & Strong Passwords, Disaster Recovery Sites (Hot/Warm/Cold), and Backup Types (Full/Incremental/Differential).',
    definitions: [
      {
        term: 'Physical Security',
        englishDefinition:
          'Layered tangible safeguards protecting IT facilities, hardware, storage media, and personnel from natural disasters, environmental hazards, theft, vandalism, and unauthorized physical entry.',
        hinglishExplanation:
          'Digital security (firewalls/passwords) tabhi kaam aayegi jab server room aur hardware physically safe hon — tala, CCTV, biometrics, UPS, fire extinguisher aur backup sites sab Physical Security ke hisse hain.',
      },
      {
        term: 'Mantrap (Access Control Vestibule)',
        englishDefinition:
          'A two-door physical interlocking security enclosure where the outer door must lock completely before the inner door opens, preventing tailgating (piggybacking) into high-security server rooms.',
        hinglishExplanation:
          'Mantrap ek do-darwaze wala security cabin hota hai — pehla door band aur lock hone ke baad hi dusra door khulta hai, jisse koi anjaan vyakti aapke peeche chipak kar (tailgating) server room mein ghus nahi sakta.',
      },
      {
        term: 'Virtual Keyboard (On-Screen Keyboard)',
        englishDefinition:
          'A graphical software keyboard rendered on-screen (often with randomized key layouts) used during internet banking logins to defeat hardware and software Keyloggers that intercept physical keyboard presses.',
        hinglishExplanation:
          'Internet banking karte waqt screen par jo Virtual Keyboard aata hai, uspe mouse se click karne se physical keyboard ke keystrokes record karne wale **Keylogger** software aapka password chura nahi paate!',
      },
    ],
    detailedContent: `### 1. Physical Threats & Environmental Controls
- **Threat Categories**: Natural disasters (fire, flood, earthquake, storm), Environmental failures (power blackout/brownout/surge, overheating, humidity, static ESD, EMI), and Human physical threats (theft, vandalism, sabotage, **tailgating / piggybacking**).
- **Power Protection**:
  - **Surge Protector**: Absorbs brief high-voltage spikes.
  - **UPS (Uninterruptible Power Supply)**: Provides instantaneous battery power during blackouts/brownouts for graceful shutdown (Online Double-Conversion UPS gives cleanest zero-transfer-time power).
  - **Diesel Backup Generators**: Sustain data centers during prolonged multi-hour/day outages.
- **HVAC (Heating, Ventilation, Air Conditioning)**: Maintains server room temperature (~18–27°C) and relative humidity (**40–60%** — too dry causes Electro-Static Discharge [ESD] frying chips; too humid causes condensation & corrosion!).
- **Fire Suppression Classes**:
  - **Class A** (Wood/Paper — Water/Soda-acid), **Class B** (Flammable liquids — CO₂/Foam), **Class C** (Live Electrical / Server Rooms — **NEVER use water!**).
  - **Clean Agents for Data Centers**: **FM-200 (HFC-227ea)**, **Novec 1230**, **Inergen**, and **CO₂** (note: CO₂ displaces oxygen, hazardous in occupied rooms; legacy **Halon 1301** was banned under the Montreal Protocol for ozone depletion!).

### 2. Physical Entry Controls & Endpoint Hardening (PDF MCQs!)
- **Perimeter & Facility Controls**: Security guards, fences, bollard barriers, **CCTV**, motion detectors, **Smart Cards / RFID badges**, **Mantraps**, cable locks, and **Faraday Cages** (blocking electromagnetic eavesdropping / TEMPEST).
- **Biometrics** (Type 3 Authentication — *Something You Are*): Fingerprint, Iris/Retina scan, Facial geometry, Voiceprint. Measured by **FAR** (False Acceptance Rate — letting an impostor in), **FRR** (False Rejection Rate — blocking a valid user), and **CER / EER** (Crossover Error Rate — lower CER = more accurate biometric!).
- **Virtual Keyboard vs Keyloggers**: Internet banking portals display an on-screen **Virtual Keyboard** specifically to stop **Keyloggers** (malicious hardware dongles or software hooks recording physical keystrokes).
- **Strong Password Policy**: Combine **≥ 10–14 characters** mixing **Uppercase (\`A-Z\`), Lowercase (\`a-z\`), Digits (\`0-9\`), and Special Symbols (\`!@#$%\`)** — e.g., \`Ap9#2@cQ\`. Avoid dictionary words (\`STRONG\`, \`Admin\`), personal names, or sequential strings (\`abc 1234\`).

### 3. Disaster Recovery Sites (Hot vs Warm vs Cold) & Backup Strategies
- **Hot Site**: Fully equipped mirror facility with live servers, network, power, and continuously replicated data. *Fastest RTO (minutes–hours), HIGHEST cost.*
- **Warm Site**: Facility with power, HVAC, racks, and partial hardware/network, but **no live data** (must restore recent backups). *Moderate RTO (hours–1 day), moderate cost.*
- **Cold Site**: Empty leased shell space with basic electricity/HVAC only — all servers, networking, and backups must be procured/shipped and installed. *Slowest RTO (days–weeks), LOWEST cost.*
- **Three Backup Types**:
  1. **Full Backup**: Copies ALL selected data every time (clears archive bit). *Slowest backup, most storage, FASTEST single-set restore.*
  2. **Incremental Backup**: Copies ONLY files changed since the **last backup of ANY type** (Full or Incremental; clears archive bit). *Fastest backup, least storage, SLOWEST restore* (needs Last Full + ALL subsequent incrementals in sequence!).
  3. **Differential Backup**: Copies ALL files changed since the **last FULL backup** (does NOT clear archive bit). *Moderate backup speed/storage, FAST restore* (needs ONLY Last Full + Latest Differential!).`,
    keyPoints: [
      'A Virtual Keyboard in internet banking defeats Keyloggers (NOT Adware, Cookies, or Sniffers).',
      'A strong password mixes uppercase, lowercase, digits, and special characters (e.g., Ap9#2@cQ) and avoids dictionary words like STRONG or Admin.',
      'Electrical/Server fires (Class C) use clean agents (FM-200, Novec 1230, CO₂; legacy Halon) — NEVER water!',
      'Disaster Recovery Sites: Hot Site (fastest, costliest, live data) > Warm Site (hardware ready, restore data) > Cold Site (empty shell, cheapest, slowest).',
      'Backups: Full (1 file to restore), Differential (Last Full + Latest Diff = 2 sets), Incremental (Last Full + EVERY Incremental since).',
    ],
    formulas: [],
    tables: [
      {
        title: 'Disaster Recovery Sites: Hot vs Warm vs Cold',
        headers: ['Site Type', 'Hardware Ready?', 'Live Data?', 'Recovery Time (RTO)', 'Cost'],
        rows: [
          ['Hot Site', 'Yes (100% duplicate)', 'Yes (real-time sync)', 'Minutes to Hours', 'Highest'],
          ['Warm Site', 'Yes (core servers/links)', 'No (restore backups)', 'Hours to 1–2 Days', 'Moderate'],
          ['Cold Site', 'No (empty room + power)', 'No (ship & build)', 'Days to Weeks', 'Lowest'],
        ],
      },
      {
        title: 'Backup Strategies: Full vs Incremental vs Differential',
        headers: ['Type', 'What Is Backed Up', 'Archive Bit Cleared?', 'Backup Speed', 'Restore Requirement'],
        rows: [
          ['Full', 'Everything', 'Yes', 'Slowest', '1 set (Latest Full only)'],
          ['Incremental', 'Changed since LAST backup (any)', 'Yes', 'Fastest', 'Last Full + ALL Incrementals'],
          ['Differential', 'Changed since LAST FULL backup', 'No', 'Moderate', '2 sets (Last Full + Latest Diff)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'While Virtual Keyboards block standard physical keystroke loggers, advanced spyware using screen-capture/mouse-click coordinate logging can still observe clicks — hence always pair virtual keyboards with OTP/2FA and updated anti-malware.',
    ],
    commonMisconceptions: [
      'Confusing Differential and Incremental restore chains: Differential ALWAYS needs just **2 tapes/sets** (Last Full + Latest Differential); Incremental needs the entire chain since the last Full!',
    ],
    examTips: [
      'RPSC 2016 (ch12-q0035): Virtual keyboard during internet banking avoids passwords captured by → Keylogger.',
      'KVS PGT 2023 (ch12-q0036): Very strong password example → Ap9#2@cQ (mixes upper, lower, digits, symbols).',
    ],
    realWorldApplications: [
      'Tier-IV banking data centers combine biometric mantraps, FM-200 gas suppression, dual-grid UPS + diesel generators, and cross-city Hot Sites (e.g., Mumbai primary + Hyderabad DR).',
    ],
    connectionsToOtherTopics: [
      'Complements RTO/RPO Disaster Recovery planning in Chapter 11 (Topic 11-05-02) and Physical vs Cyber Threats in Topic 12-10-01.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0035', 'ch12-q0036'],
  },

  // =========================================================================
  // SUBCHAPTER 12-06: ACCESS CONTROL, CRYPTOGRAPHIC SYSTEMS & POLICIES (13 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-06',
    title: 'Access Control Models (DAC, MAC, RBAC, ABAC), Formal Security Models (Bell-LaPadula/Biba) & Kerberos',
    summaryIntro:
      'Cryptographic strength is wasted without disciplined authorization policies controlling who can access what. This topic masters the four Access Control models (DAC, MAC, RBAC, ABAC), the classic formal mathematical security models (Bell-LaPadula for Confidentiality vs Biba for Integrity), Kerberos ticket-based SSO authentication, and enterprise Security Policies.',
    definitions: [
      {
        term: 'DAC vs MAC vs RBAC vs ABAC',
        englishDefinition:
          'Four authorization architectures: DAC lets resource owners set permissions (ACLs); MAC enforces centralized OS security labels (Top Secret/Secret); RBAC maps permissions to job roles; ABAC dynamically evaluates user, resource, and environment attributes.',
        hinglishExplanation:
          'DAC mein file ka owner decide karta hai ki kisey access dena hai (jaise Linux chmod); MAC mein system/military labels fixed hote hain (owner bhi change nahi kar sakta); RBAC job role dekhta hai; ABAC dynamic rules (time, location, device) check karta hai.',
      },
      {
        term: 'Bell-LaPadula Model (Confidentiality)',
        englishDefinition:
          'A formal state-machine MAC model protecting Confidentiality via two axioms: Simple Security Property ("No Read Up") and *-Property ("No Write Down").',
        hinglishExplanation:
          'Bell-LaPadula Confidentiality bachata hai: kam clearance wala aadmi upar ka secret document padh nahi sakta (**No Read Up**), aur Top-Secret clearance wala aadmi neeche public folder mein secret leak nahi kar sakta (**No Write Down**)!',
      },
      {
        term: 'Biba Model (Integrity)',
        englishDefinition:
          'A formal mathematical dual of Bell-LaPadula protecting Data Integrity via Simple Integrity Axiom ("No Read Down") and *-Integrity Axiom ("No Write Up").',
        hinglishExplanation:
          'Biba model Data Integrity bachata hai (Bell-LaPadula ka exact ulta!): high-integrity user low-integrity/untrusted data read nahi karega (**No Read Down**), aur untrusted low-level user high-integrity official data modify nahi kar sakta (**No Write Up**)!',
      },
      {
        term: 'Kerberos',
        englishDefinition:
          'A trusted third-party, symmetric-key network authentication protocol (developed at MIT) using a Key Distribution Center (KDC = AS + TGS) and encrypted time-stamped Tickets to provide Single Sign-On (SSO) without sending passwords over the network.',
        hinglishExplanation:
          'Kerberos ek Ticket-based SSO protocol hai (Active Directory mein use hota hai): password kabhi network par plain nahi jaata — KDC pehle Ticket Granting Ticket (TGT) deta hai, aur phir har service ke liye alag Service Ticket milta hai.',
      },
    ],
    detailedContent: `### 1. The Four Access Control Models
1. **DAC (Discretionary Access Control)**: The **owner** of an object decides who gets read/write/execute rights via **Access Control Lists (ACLs)** (e.g., Windows NTFS permissions, Unix \`chmod\`). Flexible, but vulnerable to Trojan horses inheriting user privileges.
2. **MAC (Mandatory Access Control)**: Access is governed strictly by system-enforced **Security Labels** (Clearance of Subject vs Classification of Object: *Top Secret > Secret > Confidential > Unclassified*). Even the file creator cannot downgrade a Top Secret file! Used in military/defense and SELinux.
3. **RBAC (Role-Based Access Control)**: Permissions attach to **Roles** (not individuals); users are assigned roles. Ideal for enterprises and distributed systems (easy onboarding/offboarding + Separation of Duties).
4. **ABAC (Attribute-Based Access Control)**: Context-aware policy engine evaluating boolean rules on Subject attributes (Dept=Finance), Resource attributes (Sensitivity=High), and Environment attributes (Time=9AM–6PM, IP=OfficeVPN).

### 2. Formal Mathematical Security Models
- **Bell-LaPadula (1973)** — Focus: **Confidentiality** (Military secrecy):
  - *Simple Security Property*: **No Read Up (NRU)** — A Secret user cannot read a Top Secret file.
  - *Star (*)-Property*: **No Write Down (NWD)** — A Top Secret user cannot copy/write into an Unclassified file.
- **Biba (1977)** — Focus: **Integrity** (Preventing data corruption):
  - *Simple Integrity Property*: **No Read Down (NRD)** — Prevent tainting high-integrity processes with untrusted low-integrity input.
  - *Star (*)-Integrity Property*: **No Write Up (NWU)** — Prevent low-integrity subjects from modifying high-integrity records.
- **Clark-Wilson (1987)** — Focus: **Commercial Integrity** using Well-Formed Transactions and **Separation of Duties**.

### 3. Kerberos Authentication Flow (MIT)
Uses symmetric encryption + synchronized clocks (preventing replay via timestamps) inside a **KDC (Key Distribution Center)** containing:
- **AS (Authentication Server)**: Verifies user identity and issues an encrypted **TGT (Ticket-Granting Ticket)**.
- **TGS (Ticket-Granting Server)**: Accepts valid TGT and issues a service-specific **Service Ticket** to access Mail/DB/File servers.

### 4. Enterprise Information Security Policies
- **Policy Hierarchy**: **Policies** (high-level mandatory management intent, e.g., *Acceptable Use Policy [AUP]*, *Password Policy*) → **Standards** (mandatory technical specs, e.g., AES-256) → **Procedures** (step-by-step SOPs) → **Guidelines** (recommended best practices).
- **Defense in Depth**: Stacking independent security controls (Physical + Network Firewall + IDS + Host Antivirus + Encryption + RBAC + Audit Logs) so a single breached layer never causes total compromise.`,
    keyPoints: [
      'DAC = owner-controlled ACLs; MAC = non-discretionary OS clearance labels; RBAC = role-based (best for distributed enterprises); ABAC = dynamic attribute policies.',
      'Bell-LaPadula = Confidentiality (No Read Up, No Write Down); Biba = Integrity (No Read Down, No Write Up).',
      'Kerberos uses symmetric-key KDC (AS + TGS) and time-stamped tickets (TGT + Service Ticket) for SSO.',
      'Defense in Depth layers multiple independent controls across physical, network, host, and application tiers.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Access Control Models Comparison (DAC, MAC, RBAC, ABAC)',
        headers: ['Model', 'Who Controls Access?', 'Enforcement Mechanism', 'Primary Use Case'],
        rows: [
          ['DAC', 'Resource Owner', 'Access Control Lists (ACLs)', 'Desktop OS (Windows/Linux files)'],
          ['MAC', 'Central Security Policy / OS', 'Clearance & Classification Labels', 'Military, Defense, SELinux'],
          ['RBAC', 'Security Administrator', 'Job Roles → Permission Sets', 'Corporate ERP & Distributed Systems'],
          ['ABAC', 'Dynamic Policy Engine', 'User + Object + Context Attributes', 'Zero-Trust Cloud & API Gateways'],
        ],
      },
      {
        title: 'Bell-LaPadula vs Biba Formal Models',
        headers: ['Model', 'Security Goal', 'Read Rule', 'Write Rule'],
        rows: [
          ['Bell-LaPadula', 'Confidentiality (Secrecy)', 'No Read Up (NRU)', 'No Write Down (NWD)'],
          ['Biba', 'Integrity (Trustworthiness)', 'No Read Down (NRD)', 'No Write Up (NWU)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Kerberos requires tightly synchronized clocks across all clients and servers (typically within 5 minutes via NTP) because ticket authenticators rely on timestamps to stop Replay attacks!',
    ],
    commonMisconceptions: [
      'Mixing up Bell-LaPadula and Biba rules: Memory trick — **BLP = Confidentiality ("Read Down, Write Up" is allowed; NO Read Up, NO Write Down)**; **Biba = Integrity (exact reverse!)**.',
    ],
    examTips: [
      'Connect RBAC directly to ch12-q0006 (most common access control model in distributed information systems) and Formal Protection Models to ch11-q0029.',
    ],
    realWorldApplications: [
      'Microsoft Active Directory relies on Kerberos v5 for enterprise SSO, while SELinux implements MAC confinement on Linux production servers.',
    ],
    connectionsToOtherTopics: [
      'Leads directly to Symmetric & Asymmetric Cryptography (Topics 12-06-02 and 12-06-03).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [],
  },

  {
    subChapterId: '12-06',
    title: 'Classical Ciphers, Confusion & Diffusion, Symmetric Cryptography (DES/3DES/AES/IDEA/RC4) & Cipher Modes',
    summaryIntro:
      'Symmetric-key cryptography provides high-speed bulk data encryption across networks and disks. This topic covers Cryptology vs Cryptanalysis, Claude Shannon’s Confusion and Diffusion, Classical Substitution & Transposition Ciphers (Caesar, Vigenère, Playfair, Vernam/One-Time Pad, Rail Fence, Columnar Transposition), Polymorphic Virus Mutation Engines, Modern Symmetric Ciphers (DES, 3DES, AES, IDEA, RC4), and NIST Block Cipher Modes (ECB, CBC, CFB, OFB, CTR).',
    definitions: [
      {
        term: 'Cryptanalysis',
        englishDefinition:
          'The art and science of breaking or analyzing ciphertext to recover the original plaintext (or secret key) without possessing authorized access to the secret key.',
        hinglishExplanation:
          'Cryptography ka matlab data encrypt karna, aur **Cryptanalysis** ka matlab bina key ke ciphertext ko tod kar (break karke) wapas plaintext nikalna! Dono ko milakar Cryptology kehte hain.',
      },
      {
        term: 'Confusion vs Diffusion (Claude Shannon)',
        englishDefinition:
          'Confusion obscures the statistical relationship between the encryption key and the ciphertext (achieved via Substitution/S-boxes); Diffusion dissipates/spreads the statistical redundancy of plaintext across many ciphertext symbols (achieved via Permutation/Transposition).',
        hinglishExplanation:
          'Shannon ke do golden rules: **Confusion** key aur ciphertext ka rishta chhupata hai (Substitution se); **Diffusion** ek plaintext character ka asar kai ciphertext characters mein faila deta hai (Permutation/Transposition se — plaintext ki redundancy ko ciphertext mein spread/hide karta hai).',
      },
      {
        term: 'Vernam Cipher (One-Time Pad / OTP)',
        englishDefinition:
          'A polyalphabetic/bit-level stream cipher combining plaintext with a truly random, single-use secret key of equal length via XOR; mathematically proven by Claude Shannon to achieve Perfect Secrecy (unbreakable).',
        hinglishExplanation:
          'Vernam Cipher ko hi **One-Time Pad (OTP)** kehte hain — agar key bilkul random ho, message jitni lambi ho, aur sirf EK baar use ho, to duniya ka koi bhi supercomputer ise break nahi kar sakta!',
      },
      {
        term: 'Mutation Engine (Polymorphic Virus)',
        englishDefinition:
          'The code component inside a polymorphic virus that generates a fresh random encryption key and alters its decryption stub on every infection so static signature-based antivirus scanners fail to detect it.',
        hinglishExplanation:
          'Polymorphic virus har baar failne par apna roop badal leta hai — iske andar ka **Mutation Engine** har infection par ek naya random encryption key banakar baaki virus body ko encrypt kar deta hai!',
      },
    ],
    detailedContent: `### 1. Classical Ciphers: Substitution vs Transposition
- **Substitution Ciphers** (replace characters with other symbols; preserve positions, alter identities):
  1. **Caesar Cipher**: Monoalphabetic shift cipher: $C = (P + k) \\bmod 26$, $P = (C - k) \\bmod 26$ (classic $k = 3$; easily broken by brute-forcing 25 keys or frequency analysis).
  2. **Playfair Cipher**: Digraph (pair-of-letters) substitution using a $5 \\times 5$ key matrix (merging \`I/J\`).
  3. **Vigenère Cipher**: Polyalphabetic cipher using a repeating keyword ($C_i = (P_i + K_{i \\bmod m}) \\bmod 26$) — flattens single-letter frequency analysis.
  4. **Vernam Cipher (One-Time Pad)**: $C_i = P_i \\oplus K_i$ with truly random, never-reused key of length $|K| = |P|$. Information-theoretically unbreakable!
- **Transposition Ciphers** (reorder/permute character positions; **NEVER change the letters or their counts!**):
  1. **Rail Fence Cipher**: Writes plaintext zig-zag across $k$ rails, reads row-by-row.
  2. **Columnar Transposition Cipher**: Writes plaintext into rows under a keyword (e.g., \`MEGA\`), then reads columns in alphabetical order of keyword letters (\`A, E, G, M\`). **Exam Property**: Because transposition only permutes positions, the count of EVERY letter (e.g., how many times \`g\` appears in \`Fragmentation\`) is **100% identical** in plaintext and ciphertext!

### 2. Modern Symmetric-Key Ciphers (Same Secret Key for Encrypt & Decrypt)
- **DES (Data Encryption Standard, IBM/NIST 1977)**:
  - **64-bit block size**, **56-bit effective key** (64-bit input with 8 parity bits), **16-round Feistel network**. Now insecure against modern brute force ($2^{56}$ keys).
- **3DES (Triple DES)**: Applies DES three times (**EDE: Encrypt–Decrypt–Encrypt**) with 2 keys (**112-bit** effective) or 3 keys (**168-bit**); 64-bit block; slow and being phased out for AES.
- **IDEA (International Data Encryption Algorithm, Lai & Massey 1991)**:
  - Symmetric block cipher used inside **PGP**: **64-bit block size**, **128-bit key**, 8.5 rounds using XOR, addition mod $2^{16}$, and multiplication mod $2^{16}+1$.
- **AES (Advanced Encryption Standard / Rijndael, NIST 2001)**:
  - Substitution-Permutation Network (NOT Feistel!): **128-bit fixed block size**; key sizes **128 / 192 / 256 bits** with **10 / 12 / 14 rounds** respectively (4 operations per round: SubBytes, ShiftRows, MixColumns, AddRoundKey).
- **RC4**: Fast symmetric **Stream Cipher** (variable key 40–2048 bits); historically used in WEP and early SSL/TLS — now deprecated due to keystream biases.

### 3. Five Standard Block Cipher Modes of Operation (NIST SP 800-38A)
Block ciphers encrypt one fixed block (64/128 bits) at a time; Modes of Operation securely handle arbitrary-length messages:
1. **ECB (Electronic Codebook Mode)**: Each plaintext block encrypted independently with the same key. *Flaw*: Identical plaintext blocks produce identical ciphertext blocks (leaks image/data patterns!).
2. **CBC (Cipher Block Chaining Mode)**: XORs each plaintext block with the previous ciphertext block (first block uses an **IV — Initialization Vector**). Hides patterns; sequential encryption.
3. **CFB (Cipher Feedback Mode)**: Converts a block cipher into a self-synchronizing **stream cipher**.
4. **OFB (Output Feedback Mode)**: Generates independent keystream blocks XORed with plaintext (no bit-error propagation!).
5. **CTR (Counter Mode)**: Encrypts incrementing counter values and XORs with plaintext — fully parallelizable and random-access!
- **Exam Alert (DSSSB 2021)**: **"Stem Cipher Mode"** is NOT a valid cipher mode! (Distractor mimicking "Stream Cipher").`,
    keyPoints: [
      'Cryptanalysis = process of breaking ciphertext to obtain plaintext without the secret key.',
      'Diffusion spreads plaintext redundancy across ciphertext (Permutation); Confusion hides key–ciphertext relation (Substitution).',
      'Vernam Cipher = One-Time Pad (XOR with truly random single-use key of equal length — mathematically unbreakable).',
      'DES = Data Encryption Standard (64-bit block, 56-bit key, 16 rounds); IDEA = 128-bit key (64-bit block); AES = 128-bit block with 128/192/256-bit keys (10/12/14 rounds).',
      'Valid NIST Block Cipher Modes: ECB, CBC, CFB, OFB, CTR — "Stem Cipher Mode" does NOT exist!',
      'Columnar Transposition only reorders characters — letter frequencies remain 100% unchanged! Polymorphic viruses use a Mutation Engine to generate random keys.',
    ],
    formulas: [
      {
        name: 'Caesar & Vigenère Modular Encryption',
        formula: 'Caesar: C = (P + k) mod 26   |   Vigenère: C_i = (P_i + K_{i mod m}) mod 26',
        variables: 'A=0, B=1, ..., Z=25; k = fixed shift; K = repeating keyword of length m',
        derivationOrNote: 'Decryption subtracts the shift modulo 26: P = (C − k + 26) mod 26.',
        example: 'Encrypt "CS" with Caesar k=3: C(2)+3=5(F), S(18)+3=21(V) => "FV".',
      },
      {
        name: 'Vernam / One-Time Pad XOR Symmetry',
        formula: 'C = P ⊕ K   ==>   P = C ⊕ K',
        variables: 'P = Plaintext bits, K = Truly random key bits (|K| = |P|), ⊕ = Bitwise XOR',
        derivationOrNote: 'Because K ⊕ K = 0 and P ⊕ 0 = P, applying XOR with the same key decrypts cleanly.',
        example: 'P = 10110, K = 01101 => C = 11011; C ⊕ K = 10110 = P.',
      },
    ],
    tables: [
      {
        title: 'Modern Symmetric Block Ciphers Comparison',
        headers: ['Algorithm', 'Type', 'Block Size', 'Key Size', 'Rounds', 'Status'],
        rows: [
          ['DES', 'Feistel Block', '64-bit', '56-bit (+8 parity)', '16', 'Insecure (brute-forced)'],
          ['3DES', 'Feistel Block (EDE)', '64-bit', '112 / 168-bit', '48', 'Legacy / Deprecated'],
          ['IDEA', 'Lai-Massey Block', '64-bit', '128-bit', '8.5', 'Used in classic PGP'],
          ['AES (Rijndael)', 'SPN Block', '128-bit', '128 / 192 / 256-bit', '10 / 12 / 14', 'Global Standard'],
          ['RC4', 'Stream Cipher', 'Byte-by-byte', '40–2048-bit', 'N/A', 'Deprecated (WEP bias)'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Vernam (One-Time Pad) Bitwise XOR Encryption & Decryption',
        language: 'python',
        code: `def vernam_xor(data: bytes, key: bytes) -> bytes:
    assert len(data) == len(key), "OTP key must equal message length!"
    return bytes(b ^ k for b, k in zip(data, key))

plaintext = b"BPSC"
key       = bytes([0x1F, 0x2A, 0x3C, 0x4D])  # Truly random, single-use
cipher    = vernam_xor(plaintext, key)
recovered = vernam_xor(cipher, key)
print("Cipher hex:", cipher.hex(), "| Decrypted:", recovered.decode())`,
        output: 'Cipher hex: 5d7a6f0e | Decrypted: BPSC',
        explanation:
          'Vernam cipher XORs each plaintext bit with a one-time random key bit; XORing again with the same key restores the exact plaintext.',
      },
    ],
    diagrams: [],
    workedExamples: [
      {
        title: 'Caesar & Vigenère Cipher Encryption',
        problem:
          '(a) Encrypt "SECURITY" using Caesar cipher with k = 3. (b) Encrypt "DATA" using Vigenère cipher with key "KEY".',
        steps: [
          '(a) Shift each letter +3: S(18)→V(21), E(4)→H(7), C(2)→F(5), U(20)→X(23), R(17)→U(20), I(8)→L(11), T(19)→W(22), Y(24)→(27 mod 26=1)→B.',
          '(a) Caesar Ciphertext = "VHFXULWB".',
          '(b) Repeat key "KEY" to match "DATA" => Key stream = "KEYK" (K=10, E=4, Y=24, K=10).',
          '(b) Add mod 26: D(3)+10=13(N); A(0)+4=4(E); T(19)+24=43≡17(R); A(0)+10=10(K).',
        ],
        finalAnswer: '(a) VHFXULWB | (b) NERK',
      },
      {
        title: 'Columnar Transposition Letter-Count Invariance (Haryana PGT 2024)',
        problem:
          'Plaintext "Fragmentation" is encrypted using Columnar Transposition with key "MEGA". How many times does the letter "g" appear in the ciphertext?',
        steps: [
          'Write "Fragmentation" (13 letters) in 4 columns under M(4), E(2), G(3), A(1): Row1=F r a g, Row2=m e n t, Row3=a t i o, Row4=n x x x (padded).',
          'Read columns in alphabetical order of key (A→E→G→M): "gtox" + "retx" + "anix" + "Fman".',
          'Observe shortcut: Transposition NEVER substitutes letters — "Fragmentation" contains exactly ONE "g", so the ciphertext MUST contain exactly ONE "g"!',
        ],
        finalAnswer: '1 time (transposition preserves exact character counts!).',
      },
    ],
    exceptionsAndSpecialCases: [
      'DES takes a 64-bit key input, but every 8th bit is an odd-parity bit ignored by the cipher — so the effective key strength is strictly **56 bits** (NOT 64 bits!).',
    ],
    commonMisconceptions: [
      'Thinking "Polymorphic Engine" is the textbook name of the random-key generator in polymorphic viruses — in LT Grade CS 2018 (ch12-q0038) & Stallings, the exact standard term is **Mutation Engine**!',
      'Confusing ECB and CBC: ECB leaks visual patterns (the famous ECB Penguin!), whereas CBC chains each block with the previous ciphertext block using an IV.',
    ],
    examTips: [
      'LT Grade 2018 (ch12-q0038): Portion of polymorphic virus creating random encryption key → Mutation engine.',
      'RPSC 2016 (ch12-q0041–q0045): Spread/increase redundancy of plaintext = Diffusion; Vernam cipher = One Time Pad; IDEA key size = 128 bit; DES = Data Encryption Standard; Breaking ciphertext = Cryptanalysis.',
      'DSSSB 2021 (ch12-q0046): NOT a cipher mode → Stem Cipher Mode.',
      'Haryana PGT 2024 (ch12-q0049): Count of "g" in columnar transposition of "Fragmentation" → 1 (instant shortcut: count "g" in plaintext!).',
    ],
    realWorldApplications: [
      'AES-256-GCM powers TLS 1.3 HTTPS, WPA2/WPA3 Wi-Fi, BitLocker/FileVault disk encryption, and Aadhaar biometric vaults.',
    ],
    connectionsToOtherTopics: [
      'Directly prepares for Asymmetric Cryptography (RSA, Diffie-Hellman), Digital Signatures, and PGP in Topic 12-06-03.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0038', 'ch12-q0041', 'ch12-q0042', 'ch12-q0043',
      'ch12-q0044', 'ch12-q0045', 'ch12-q0046', 'ch12-q0049',
    ],
  },

  {
    subChapterId: '12-06',
    title: 'Asymmetric Cryptography (RSA, Diffie-Hellman, ECC), Hash Functions, Digital Signatures & PGP',
    summaryIntro:
      'Symmetric ciphers suffer from the Key Distribution Problem: how do two strangers over the Internet agree on a shared secret? Public-Key (Asymmetric) Cryptography solves this elegantly using mathematically linked key pairs. This topic masters Symmetric vs Asymmetric comparison, complete RSA math & worked numerical, Diffie-Hellman Key Exchange & worked numerical, ECC, Hash Functions (MD5/SHA-256), Digital Signatures, X.509 Digital Certificates, and PGP’s 5 email security services.',
    definitions: [
      {
        term: 'Public-Key Cryptography (Asymmetric Cryptography)',
        englishDefinition:
          'A cryptographic paradigm employing two mathematically related keys: a publicly distributed Public Key and a closely guarded Private Key — solving key distribution and enabling Digital Signatures.',
        hinglishExplanation:
          'Public-Key Cryptography ko hi **Asymmetric Cryptography** kehte hain: isme har user ke paas 2 alag keys hoti hain — **Public Key** (sabko baanti jaati hai) aur **Private Key** (sirf owner apne paas secret rakhta hai).',
      },
      {
        term: 'Digital Signature',
        englishDefinition:
          'A cryptographic stamp generated by hashing a message and encrypting the digest with the SENDER’s Private Key; anyone verifies it using the SENDER’s Public Key to guarantee Authentication, Integrity, and Non-Repudiation.',
        hinglishExplanation:
          'Digital Signature banane (sign) ke liye **Sender ki Private Key** use hoti hai, aur usey verify karne ke liye **Sender ki Public Key**! Yeh 3 cheezein prove karta hai: Authentication (sender asli hai), Integrity (message badla nahi), aur Non-Repudiation (sender mukar nahi sakta).',
      },
      {
        term: 'Cryptographic Hash Function (Message Digest)',
        englishDefinition:
          'A deterministic one-way mathematical function mapping arbitrary-length input data into a fixed-length digest (e.g., 128-bit MD5, 256-bit SHA-256) exhibiting pre-image resistance, second pre-image resistance, collision resistance, and the avalanche effect.',
        hinglishExplanation:
          'Hash function kisi bhi size ke message ka ek fixed-size "digital fingerprint" (digest) banata hai — yeh one-way hota hai (hash se wapas original message nahi ban sakta), aur input mein 1 bit bhi badalne par poora hash badal jaata hai (Avalanche Effect).',
      },
      {
        term: 'PGP (Pretty Good Privacy)',
        englishDefinition:
          'A hybrid cryptographic email & file security suite (created by Phil Zimmermann) providing five integrated services: Authentication (Digital Signatures), Confidentiality (Hybrid RSA + IDEA/AES), Compression (ZIP), E-mail Compatibility (Radix-64/Base64), and Segmentation/Reassembly.',
        hinglishExplanation:
          'PGP emails ko secure karne ka complete toolkit hai jo 5 services deta hai: Confidentiality (encryption), Authentication (digital signature), Compression (ZIP se size kam karna), E-mail compatibility (Radix-64 ASCII conversion), aur Segmentation.',
      },
    ],
    detailedContent: `### 1. Golden Key-Usage Rule: Encryption vs Digital Signature (Never Confuse!)
Students frequently mix up whose key is used when! Memorize this ironclad rule:
- **For Confidentiality (Encryption)**:
  - Sender encrypts with **Receiver's Public Key** → **Receiver decrypts with Receiver's Private Key** *(BPSC 2023: Private key is kept secret by the Receiver!)*.
- **For Authentication, Integrity & Non-Repudiation (Digital Signature)**:
  - Sender signs hash with **Sender's Private Key** → **Receiver verifies with Sender's Public Key** *(RPSC 2016!)*.
- **For BOTH Confidentiality + Signature**: Sign first with Sender's Private Key, then encrypt with Receiver's Public Key (or hybrid session key).

### 2. RSA Algorithm (Rivest, Shamir, Adleman — 1977)
Security rests on the computational infeasibility of **factoring the product of two huge prime numbers** ($n = p \\times q$):
1. Choose two distinct primes $p$ and $q$; compute modulus $n = p \\cdot q$.
2. Compute Euler's totient: $\\phi(n) = (p - 1)(q - 1)$.
3. Choose public exponent $e$ such that $1 < e < \\phi(n)$ and $\\gcd(e, \\phi(n)) = 1$.
4. Compute private exponent $d$ as modular multiplicative inverse: $e \\cdot d \\equiv 1 \\pmod{\\phi(n)}$.
5. **Keys**: Public Key = $(e, n)$, Private Key = $(d, n)$.
6. **Encryption**: $C = M^e \\bmod n$  |  **Decryption**: $M = C^d \\bmod n$.

### 3. Diffie-Hellman Key Exchange (1976) & Elliptic Curve Cryptography (ECC)
- **Diffie-Hellman**: Enables two parties to establish a **shared symmetric secret key** over an insecure channel based on the **Discrete Logarithm Problem**:
  - Public parameters: large prime $p$ and primitive root (generator) $g$.
  - Alice picks secret $a$, sends $A = g^a \\bmod p$. Bob picks secret $b$, sends $B = g^b \\bmod p$.
  - Both independently compute identical shared secret: $K = B^a \\bmod p = A^b \\bmod p = g^{ab} \\bmod p$!
  - *Vulnerability*: Pure Diffie-Hellman lacks authentication and is vulnerable to **Man-in-the-Middle (Bucket Brigade) Attack** unless signed with Digital Certificates!
- **ECC (Elliptic Curve Cryptography)**: Uses elliptic curve discrete logarithm over finite fields; achieves **RSA-3072 equivalent security with just a 256-bit key** — faster and lower battery consumption for mobile/IoT/TLS 1.3!

### 4. Cryptographic Hash Functions & Digital Certificates
- **MD5**: 128-bit digest — **Cryptographically broken** (fast collisions; NEVER use for security/passwords!).
- **SHA-1**: 160-bit digest — **Deprecated** (collision demonstrated by Google SHAttered 2017).
- **SHA-256 / SHA-512 (SHA-2 family)** & **SHA-3 (Keccak)**: Modern secure hash standards.
- **Digital Certificates (X.509)**: Built directly on **Public-Key Cryptography**, binding an owner's identity to their Public Key, and **always containing the issuing CA's name**, serial number, validity period, and CA digital signature.

### 5. PGP (Pretty Good Privacy) — All 5 Services
PGP uses **Hybrid Cryptography** (generates a fast one-time symmetric session key using IDEA/AES to encrypt the message, then encrypts only that tiny session key using RSA!):
1. **Authentication** (SHA hash signed via RSA/DSS)
2. **Confidentiality** (Symmetric session key encrypted with recipient's RSA public key)
3. **Compression** (ZIP applied *after* signing and *before* encryption!)
4. **E-mail Compatibility** (Radix-64 / Base64 encodes binary ciphertext into printable ASCII for SMTP mail servers)
5. **Segmentation & Reassembly** (splits large messages to fit email size limits)`,
    keyPoints: [
      'Public-Key Cryptography = Asymmetric Cryptography (2 keys: Public & Private).',
      'Confidentiality: Encrypt w/ Receiver’s Public Key, Decrypt w/ Receiver’s Private Key (Private key kept by Receiver).',
      'Digital Signature: Sign w/ Sender’s Private Key, Verify w/ Sender’s Public Key (gives Authentication, Integrity, Non-Repudiation).',
      'RSA relies on prime factorization; Diffie-Hellman relies on Discrete Logarithm (establishes shared secret, vulnerable to MITM/Bucket Brigade without auth).',
      'PGP supports Confidentiality, Authentication, Compression (ZIP), E-mail Compatibility (Radix-64), and Segmentation.',
      'Digital Certificates are based on Public-Key Cryptography and ALWAYS include the issuing CA’s name.',
    ],
    formulas: [
      {
        name: 'RSA Key Generation, Encryption & Decryption',
        formula: 'n = p·q  |  φ(n) = (p−1)(q−1)  |  e·d ≡ 1 (mod φ(n))  |  C = M^e mod n  |  M = C^d mod n',
        variables: 'p, q = primes; (e, n) = Public Key; (d, n) = Private Key; M < n = Plaintext integer',
        derivationOrNote: 'Correctness follows from Euler’s Theorem: M^{k·φ(n)+1} ≡ M (mod n).',
        example: 'p=3, q=11 => n=33, φ(33)=20; e=7 => d=3 (since 7×3=21≡1 mod 20).',
      },
      {
        name: 'Diffie-Hellman Shared Key Exchange',
        formula: 'A = g^a mod p  |  B = g^b mod p  |  Shared Key K = B^a mod p = A^b mod p = g^{ab} mod p',
        variables: 'p = large prime, g = primitive root mod p, a & b = Alice & Bob private secrets',
        derivationOrNote: 'Eavesdropper sees (p, g, A, B) but cannot compute g^{ab} mod p without solving Discrete Logarithm.',
        example: 'p=23, g=5, a=6, b=15 => A=8, B=19 => K = 19^6 mod 23 = 8^15 mod 23 = 2.',
      },
    ],
    tables: [
      {
        title: 'Symmetric-Key vs Asymmetric-Key (Public-Key) Cryptography',
        headers: ['Feature', 'Symmetric (Secret-Key)', 'Asymmetric (Public-Key)'],
        rows: [
          ['Number of Keys', '1 shared secret key', '2 keys (Public Key + Private Key)'],
          ['Speed', 'Very Fast (1000× faster)', 'Slow (heavy modular exponentiation)'],
          ['Key Distribution', 'Hard (needs secure channel)', 'Easy (Public key shared openly)'],
          ['Key Sizes (Modern)', '128 – 256 bits (AES)', '2048 – 4096 bits (RSA) / 256-bit (ECC)'],
          ['Digital Signatures?', 'No (no non-repudiation)', 'Yes (Authentication + Non-Repudiation)'],
          ['Examples', 'DES, 3DES, AES, IDEA, RC4', 'RSA, Diffie-Hellman, ECC, ElGamal, DSA'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Public-Key Digital Signature Creation & Verification Flow',
        caption: 'Signed with Sender’s Private Key; verified with Sender’s Public Key',
        ascii: `  SENDER (Alice)                                          RECEIVER (Bob)
  Message (M) --+--> [SHA-256 Hash] --> H(M)              Received (M', S)
                |                         |                 |           |
                |        [Encrypt w/ Alice PRIVATE Key]     v           v
                |                         |           [SHA-256]   [Decrypt w/ Alice
                |                         v             H(M')       PUBLIC Key]
                |                    Signature (S)        |             |
                +----------- Send (M, S) ---------------->|         H_decrypted
                                                          +---> [Compare] <---+
                                                       Equal? => VALID & AUTHENTIC!`,
      },
      {
        title: 'Diffie-Hellman Key Exchange Over Public Network',
        caption: 'Alice and Bob derive identical shared secret K without ever transmitting a, b, or K',
        ascii: `  Publicly Agreed: Prime p = 23, Generator g = 5

  ALICE (Secret a = 6)                        BOB (Secret b = 15)
  A = 5^6 mod 23 = 8  ------- sends A=8 ----->
                      <------ sends B=19 ----- B = 5^15 mod 23 = 19
  K = 19^6 mod 23 = 2                          K = 8^15 mod 23 = 2
           [BOTH NOW SHARE IDENTICAL SECRET KEY K = 2!]`,
      },
    ],
    workedExamples: [
      {
        title: 'Complete RSA Key Generation, Encryption, Decryption & Signing',
        problem:
          'Given primes p = 3 and q = 11, with public exponent e = 7: (1) Find the Public and Private Keys. (2) Encrypt plaintext M = 2 and verify decryption. (3) Sign hash H = 4 and verify signature.',
        steps: [
          'Step 1 (Key Gen): n = p × q = 3 × 11 = 33. φ(n) = (3−1)(11−1) = 2 × 10 = 20.',
          'Verify gcd(7, 20) = 1. Find d such that 7d ≡ 1 (mod 20): 7 × 3 = 21 ≡ 1 (mod 20) => d = 3.',
          'Keys: Public Key = (e=7, n=33); Private Key = (d=3, n=33).',
          'Step 2 (Encrypt M = 2): C = 2^7 mod 33 = 128 mod 33 = 29 (since 33×3 = 99, 128−99 = 29).',
          'Decrypt C = 29: M = 29^3 mod 33 = (−4)^3 mod 33 = −64 mod 33 = (−64 + 66) = 2 (Matches!).',
          'Step 3 (Digital Signature on H = 4): Sign with Private Key d=3: S = 4^3 mod 33 = 64 mod 33 = 31.',
          'Verify with Public Key e=7: H’ = 31^7 mod 33 = (−2)^7 mod 33 = −128 mod 33 = (−128 + 132) = 4 (Signature Valid!).',
        ],
        finalAnswer: 'Public=(7,33), Private=(3,33) | Ciphertext C=29 -> Decrypts to 2 | Signature S=31 -> Verifies to 4',
      },
      {
        title: 'Diffie-Hellman Shared Key Computation',
        problem:
          'Using public parameters p = 11 and primitive root g = 2, Alice chooses private secret a = 3 and Bob chooses b = 4. Compute their public values and shared secret key K.',
        steps: [
          'Alice computes A = g^a mod p = 2^3 mod 11 = 8 mod 11 = 8 (sends 8 to Bob).',
          'Bob computes B = g^b mod p = 2^4 mod 11 = 16 mod 11 = 5 (sends 5 to Alice).',
          'Alice derives K = B^a mod p = 5^3 mod 11 = 125 mod 11 = 4 (since 11×11 = 121, 125−121 = 4).',
          'Bob derives K = A^b mod p = 8^4 mod 11 = 64^2 mod 11 = 9^2 mod 11 = 81 mod 11 = 4 (Matches!).',
        ],
        finalAnswer: 'A = 8, B = 5, Shared Secret Key K = 4.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A Digital Signature alone does NOT provide Confidentiality — because anyone holding the Sender’s Public Key can verify the signature, and the message itself travels in plaintext unless separately encrypted!',
    ],
    commonMisconceptions: [
      'Confusing Digital Signature verification key: It is verified using the **Sender’s Public Key** (NOT Receiver’s Private Key, NOT Sender’s Private Key!).',
      'Assuming Diffie-Hellman encrypts messages directly — FALSE! Diffie-Hellman ONLY establishes a shared symmetric key (later used by AES/etc.).',
    ],
    examTips: [
      'Bihar STET 2023 (ch12-q0037): Public key cryptography is also known as → Asymmetric cryptography.',
      'RPSC 2016 (ch12-q0039, q0040): PGP supports Confidentiality, E-mail compatibility, Compression (All of these); Verify digital signature using → Sender’s public-key.',
      'DSSSB 2021 (ch12-q0047): Digital certificates are based on public key cryptography (Statement II ONLY is correct; Statement I is false because certificates ALWAYS include CA name!).',
      'BPSC 2023 (ch12-q0048): In asymmetric cryptography (for decryption), the private key is kept by → Receiver.',
    ],
    realWorldApplications: [
      'HTTPS combines ECDHE (key exchange) + RSA/ECDSA X.509 certificates (authentication) + AES-256-GCM (fast bulk encryption) + SHA-256 (integrity) on every web page load.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to SET Dual Signatures & PKI (12-03-02) and SSL/TLS & IPsec in Network Security (12-07-01).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0037', 'ch12-q0039', 'ch12-q0040', 'ch12-q0047', 'ch12-q0048'],
  },

  // =========================================================================
  // SUBCHAPTER 12-07: NETWORK SECURITY, ATTACKS, INTRUSION MONITORING & DETECTION (13 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-07',
    title: 'Network Security Architecture (Firewalls, DMZ, VPN/IPsec, IDS/IPS), WLAN (802.11i) & Malware/Network Attacks',
    summaryIntro:
      'Securing data moving across LANs, WLANs, and the public Internet demands defense-in-depth perimeter controls and continuous intrusion monitoring. This high-yield subchapter covers all 13 original PDF MCQs (Spyware, Multipartite Viruses, Virus vs Worm, Challenge-Response Auth, SSL layer placement, Spoofing, Comodo vs Code Red/Melissa/ILOVEYOU, Netiquette, CAPTCHA, IEEE 802.11i) plus Firewalls, DMZ, VPN/IPsec (AH vs ESP, Transport vs Tunnel), IDS vs IPS, Honeypots, ARP Poisoning, and DNS Spoofing.',
    definitions: [
      {
        term: 'Multipartite Virus',
        englishDefinition:
          'A fast-spreading hybrid virus combining the mechanisms of BOTH a Program (File-Infector) Virus and a Boot Sector Virus, infecting executable files as well as the disk boot record simultaneously.',
        hinglishExplanation:
          'Multipartite Virus do tarah ke viruses ka hybrid (mixture) hota hai: **Program Virus + Boot Sector Virus** — yeh .exe files ko bhi infect karta hai aur system ke boot sector (MBR) par bhi hamla karta hai!',
      },
      {
        term: 'Challenge-Response Authentication',
        englishDefinition:
          'An authentication protocol family (e.g., CHAP) where a verifier sends a fresh random nonce ("challenge") and the claimant computes a cryptographic response using their secret — proving they know the secret WITHOUT ever transmitting or revealing the secret over the network.',
        hinglishExplanation:
          'Challenge-Response mein user kabhi apna asli password network par nahi bhejta — server ek random sawaal (challenge) bhejta hai aur user apne secret se uska encrypted jawaab (response) bhejkar prove kar deta hai ki uske paas password hai, bina password reveal kiye!',
      },
      {
        term: 'CAPTCHA',
        englishDefinition:
          'Acronym for "Completely Automated Public Turing test to tell Computers and Humans Apart" — a challenge-response mechanism (such as distorted text inside an image) verifying that a human, not an automated bot, is interacting with a web form.',
        hinglishExplanation:
          'Website par jo tedhe-medhe letters wali photo (image text) bharne ko aati hai, usey **CAPTCHA** kehte hain — yeh ek challenge-response test hai jo check karta hai ki dusri taraf insaan (human) hai ya koi automated bot/machine.',
      },
      {
        term: 'Spoofing',
        englishDefinition:
          'The deceptive network attack technique of disguising a communication (IP packet, email header, ARP frame, DNS reply, or caller ID) from an unknown malicious source so it appears to originate from a trusted source.',
        hinglishExplanation:
          'Kisi anjaan source se aane wale communication ko is tarah chhupana/badalna ki woh kisi bharosemand (trusted) source se aaya lage — isi ko **Spoofing** kehte hain (IP Spoofing, Email Spoofing, DNS Spoofing, ARP Spoofing).',
      },
      {
        term: 'IDS vs IPS (Intrusion Detection vs Intrusion Prevention System)',
        englishDefinition:
          'An IDS passively monitors mirrored network traffic/host logs and raises alerts upon spotting suspicious activity; an IPS sits inline in the traffic path and actively blocks, drops, or resets malicious packets in real time.',
        hinglishExplanation:
          'IDS ek security guard camera jaisa hai jo chori dekh kar sirf **alarm (alert)** bajata hai (passive); IPS ek armed gatekeeper hai jo traffic ke beech (inline) baith kar malicious packet ko turant **block/drop** kar deta hai (active)!',
      },
    ],
    detailedContent: `### 1. Network Perimeter Defenses: Firewalls & DMZ
- **Four Firewall Generations**:
  1. **Stateless Packet-Filtering Firewall (Layer 3/4)**: Inspects each packet individually against static ACL rules (Source/Dest IP, Port, Protocol). Fast, cheap, but ignores connection state.
  2. **Stateful Inspection Firewall (Layer 3/4)**: Tracks active TCP/UDP connection states in a dynamic state table; automatically allows legitimate return traffic and blocks unsolicited packets.
  3. **Application-Level Proxy Gateway (Layer 7)**: Acts as full intermediary inspecting HTTP/SMTP/FTP payloads; hides internal IP structure, higher latency. (Also **Circuit-Level Gateway** at Layer 5 validating TCP handshakes.)
  4. **NGFW (Next-Generation Firewall)**: Combines Stateful Inspection + Deep Packet Inspection (DPI) + Integrated IPS + Application Awareness + TLS Inspection.
- **DMZ (Demilitarized Zone / Screened Subnet)**: Isolated buffer network placed between an External Firewall (Internet-facing) and Internal Firewall (LAN-facing) hosting public-facing servers (Web, Mail, DNS). If the Web Server in the DMZ gets compromised, the Internal Firewall still shields the private corporate database!

### 2. VPN & IPsec (Network-Layer Security)
- **VPN (Virtual Private Network)**: Creates an encrypted logical tunnel over the public Internet for remote workers or branch offices.
- **IPsec (Layer 3 Protocol Suite)**:
  - **AH (Authentication Header)**: Provides Authentication, Integrity, and Anti-Replay — **NO Encryption (NO Confidentiality)**!
  - **ESP (Encapsulating Security Payload)**: Provides **Confidentiality (Encryption)** + Authentication + Integrity + Anti-Replay.
  - **Transport Mode**: Encrypts/authenticates ONLY the IP payload (leaves original IP header intact) — used host-to-host.
  - **Tunnel Mode**: Encrypts the **ENTIRE original IP packet** and wraps it inside a new outer IP header — used gateway-to-gateway VPNs!

### 3. IDS vs IPS & Detection Methodologies
- **Signature-Based (Misuse) Detection**: Matches traffic against a database of known attack signatures (like antivirus). *Very low false positives, CANNOT detect Zero-Day attacks!*
- **Anomaly-Based (Behavioral) Detection**: Learns a baseline of normal network behavior and flags statistical deviations. *CAN detect Zero-Day attacks, higher False Positive Rate!*
- **NIDS** (Network-based, monitors wire packets) vs **HIDS** (Host-based, monitors OS logs/file integrity on a single machine).
- **Network Attacks**: **Packet Sniffing** (promiscuous NIC capturing unencrypted LAN traffic), **ARP Poisoning / Spoofing** (forging fake ARP replies to hijack LAN traffic for MITM), **DNS Spoofing / Cache Poisoning** (redirecting domain names to attacker IPs).

### 4. High-Yield Original PDF Network Security & Malware Distinctions (13 Qs!)
- **Virus vs Worm vs Spyware vs Multipartite**:
  - **Virus**: Malicious program code that **attaches itself to legitimate program code**, executes when the host program runs, clones itself, and damages data/programs.
  - **Worm**: Standalone self-replicating malware that **does NOT perform destructive file-attachment directly, instead primarily consumes network bandwidth and system resources**!
  - **Multipartite Virus**: Hybrid of **Program Virus + Boot Sector Virus**.
  - **Spyware**: Secretly **monitors a user's Internet activity** and transmits that information in the background to an outsider.
- **Famous Malware vs Security Vendors (HTET 2022)**: *Code Red* (worm), *Melissa* (macro virus), and *ILOVEYOU* (VBScript worm) are famous malware; **Comodo** is a legitimate cybersecurity vendor / Certificate Authority!
- **SSL Layer Trap (DSSSB 2021)**: SSL requires a server certificate, uses a dedicated TCP socket, and operates **ABOVE the Transport Layer (TCP) and BELOW the Application Layer** — it does **NOT** operate between the Network and Transport layers!
- **WLAN Security Standard (HTET 2019)**: **IEEE 802.11i** specifies WLAN security (WPA2/AES-CCMP), whereas \`802.11\` is base WLAN and \`802.11b / 802.11g\` define PHY speed/frequency specs.
- **Challenge-Response Auth (UGC NET 2018)**: Claimant **proves she knows the secret WITHOUT revealing it**.
- **CAPTCHA (HTET 2018, 2019)** & **Netiquette (HTET 2022)**: CAPTCHA (distorted image text) verifies human vs machine; **Netiquette** governs polite framing of Internet messages so they don't hurt other users.`,
    keyPoints: [
      'Spyware monitors Internet activity in background; Multipartite Virus = hybrid of Program Virus + Boot Sector Virus.',
      'Virus attaches to legitimate host programs & clones/damages data; Worm does NOT attach to hosts and primarily consumes system/network resources.',
      'Challenge-Response Auth proves knowledge of secret WITHOUT revealing it; CAPTCHA verifies human vs bot via image/text challenge.',
      'SSL operates ABOVE TCP (Transport) and BELOW Application — NOT between Network and Transport layers!',
      'IEEE 802.11i = WLAN Security Standard; Comodo is a legitimate CA/antivirus (NOT malware like Code Red, Melissa, ILOVEYOU).',
      'IPsec: AH = Auth/Integrity only (NO encryption); ESP = Encryption + Auth/Integrity; Tunnel Mode encrypts entire IP packet (VPNs).',
      'IDS = passive monitoring & alerting; IPS = inline active blocking. Signature = known attacks (no zero-day); Anomaly = catches zero-day (more false positives).',
    ],
    formulas: [],
    tables: [
      {
        title: 'IDS vs IPS Comparison',
        headers: ['Feature', 'IDS (Intrusion Detection System)', 'IPS (Intrusion Prevention System)'],
        rows: [
          ['Placement', 'Out-of-band / Passive tap (SPAN port)', 'Inline (directly in network traffic path)'],
          ['Primary Action', 'Detects, logs, and alerts SOC admins', 'Actively blocks, drops, or resets malicious flows'],
          ['Latency Impact', 'Zero impact on live packets', 'Slight processing latency; potential bottleneck'],
          ['False Positive Risk', 'Alert fatigue for analysts', 'Can accidentally block legitimate business traffic'],
        ],
      },
      {
        title: 'IPsec Protocols & Modes Summary',
        headers: ['Component', 'Confidentiality (Encryption)?', 'Integrity & Auth?', 'Primary Scope'],
        rows: [
          ['AH (Authentication Header)', 'NO', 'Yes', 'Authenticates IP header + payload'],
          ['ESP (Encapsulating Security Payload)', 'YES', 'Yes', 'Encrypts + authenticates payload (most used)'],
          ['Transport Mode', 'Payload only', 'Yes', 'End-to-end host communication'],
          ['Tunnel Mode', 'Entire original IP packet', 'Yes', 'Site-to-site / Remote-access VPN gateways'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Dual-Firewall DMZ (Demilitarized Zone) Network Architecture',
        caption: 'Public servers reside in the DMZ, isolated from the private internal database LAN',
        ascii: `                 +-------------------+
                 |  PUBLIC INTERNET  |
                 +---------+---------+
                           |
                 +---------+---------+
                 | EXTERNAL FIREWALL |  (Allows HTTP/443, SMTP/25 to DMZ only)
                 +---------+---------+
                           |
         +-----------------+-----------------+
         |       DMZ (Screened Subnet)       |
         |  [Web Server] [Mail] [Public DNS] |
         +-----------------+-----------------+
                           |
                 +---------+---------+
                 | INTERNAL FIREWALL |  (Blocks direct Internet -> LAN access)
                 +---------+---------+
                           |
         +-----------------+-----------------+
         |   PRIVATE INTERNAL CORPORATE LAN  |
         |    [Core DB] [HR/ERP] [Clients]   |
         +-----------------------------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'IPsec AH breaks when traversing NAT (Network Address Translation) routers because NAT rewrites IP addresses in the outer header covered by AH’s integrity check — which is why ESP with NAT-T (UDP port 4500) dominates modern VPNs!',
    ],
    commonMisconceptions: [
      'Placing SSL/TLS between Network (IP) and Transport (TCP) layers — WRONG! SSL/TLS operates ABOVE TCP (between Transport and Application layers).',
      'Thinking IEEE 802.11b or 802.11g is the Wi-Fi security standard — FALSE! **IEEE 802.11i** is the security standard; b/g are speed/PHY standards.',
    ],
    examTips: [
      'LT Grade 2018 (ch12-q0050, q0051): Background Internet monitor = Spyware; Multipartite virus = Program + Boot sector virus.',
      'UGC NET 2018 (ch12-q0052): Challenge-Response claimant proves knowledge of secret WITHOUT revealing it.',
      'BPSC 2023 (ch12-q0053): Virus abilities = Damage data, Damage program, Clone itself (More than one of the above).',
      'DSSSB 2021 (ch12-q0054, q0055): NOT true of SSL = "operates between network and transport layer"; Disguising unknown source as trusted = Spoofing.',
      'HTET 2018–2025 (ch12-q0056–q0062): Odd one out = Comodo; Polite message rules = Netiquette; Human-vs-machine image test = CAPTCHA; WLAN security = IEEE 802.11i; Attaches to legitimate program = Virus; Consumes system resources without direct destructive host attachment = Worm.',
    ],
    realWorldApplications: [
      'Banks deploy dual-firewall DMZs with NGFW + IPS + Cloudflare/Akamai DDoS scrubbing and IPsec/WireGuard VPNs for branch connectivity.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Security Metrics like False Positive Rate & MTTD in Subchapter 12-08 and Netiquette/Ethics in Subchapter 12-09.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0050', 'ch12-q0051', 'ch12-q0052', 'ch12-q0053', 'ch12-q0054',
      'ch12-q0055', 'ch12-q0056', 'ch12-q0057', 'ch12-q0058', 'ch12-q0059',
      'ch12-q0060', 'ch12-q0061', 'ch12-q0062',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 12-08: SECURITY METRICS: CLASSIFICATION & BENEFITS (5 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-08',
    title: 'Security Metrics, Quantitative Risk Analysis (SLE/ALE), CVSS, Penetration Testing & Compliance Frameworks',
    summaryIntro:
      'You cannot manage or improve what you do not measure. This topic covers all 5 original PDF MCQs on Security Metrics (MTTD vs MTTR/MTBF, False Positive Rate, Tracking Open Vulnerabilities, Incident Trend Analysis, Qualities of a Good Security Metric), plus Quantitative Risk formulas (SLE = AV × EF, ALE = SLE × ARO), CVSS scoring, Penetration Testing (White/Black/Grey Box), and ISO/IEC 27001 & NIST CSF.',
    definitions: [
      {
        term: 'MTTD vs MTTR (Mean Time to Detect vs Respond/Recover)',
        englishDefinition:
          'MTTD measures the average elapsed time from when a security incident occurs until it is discovered; MTTR measures the average time required to contain, remediate, and recover after detection.',
        hinglishExplanation:
          'Attack hone ke kitni der baad team ko uska pata chala — is average time ko **MTTD (Mean Time to Detect)** kehte hain; aur pata chalne ke baad usey theek karne mein jo average time lagta hai, woh **MTTR (Mean Time to Respond/Recover)** hai.',
      },
      {
        term: 'False Positive Rate (FPR)',
        englishDefinition:
          'The percentage or proportion of security alerts generated by an IDS/SIEM that turn out upon investigation to be benign, non-legitimate false alarms.',
        hinglishExplanation:
          'Security system ke jitne alerts mein se jo asli attack NAHI nikalte (nakli alarm / non-legitimate alerts), unke percentage ko **False Positive Rate** kehte hain — zyada FPR se SOC analysts thak jaate hain (alert fatigue)!',
      },
      {
        term: 'ALE (Annualized Loss Expectancy)',
        englishDefinition:
          'A quantitative risk-management metric estimating the expected monetary loss from a specific threat over one year, calculated as Single Loss Expectancy (SLE) multiplied by Annualized Rate of Occurrence (ARO).',
        hinglishExplanation:
          'Ek saal mein kisi threat (jaise server crash ya ransomware) se kitne rupay ka expected nuksaan ho sakta hai, usey **ALE = SLE × ARO** se nikalte hain — taaki pata chale security tool par kitna kharch karna samajhdari hai.',
      },
      {
        term: 'CVSS (Common Vulnerability Scoring System)',
        englishDefinition:
          'An open industry standard assigning numerical severity scores from 0.0 (None) to 10.0 (Critical) to software vulnerabilities (CVEs) based on exploitability and CIA impact.',
        hinglishExplanation:
          'Har software bug/vulnerability ko 0.0 se 10.0 tak ek severity score milta hai jise CVSS kehte hain — 9.0–10.0 Critical hota hai aur sabse pehle patch kiya jaata hai.',
      },
    ],
    detailedContent: `### 1. Classification & Characteristics of Good Security Metrics (NIST SP 800-55)
- **What Makes a Good Security Metric?** (PDF \`ch12-q0067\`): Must be **definable, comprehensive, objective, quantifiable, consistent, and allow comparison/benchmarking over time** to guide executive decisions (NEVER constantly fluctuating arbitrarily or measuring compliance alone!).
- **Classification by Purpose (NIST)**:
  1. **Implementation Metrics**: Measure execution of security policies (e.g., % of endpoints patched within 14 days).
  2. **Effectiveness / Efficiency Metrics**: Measure how well controls perform (e.g., **MTTD**, **MTTR**, **False Positive Rate**).
  3. **Impact Metrics**: Measure business/mission outcomes (e.g., cost per breach, revenue preserved).
- **Operational Benefits of Core Metrics**:
  - **MTTD**: Tracks speed of incident discovery (shorter MTTD = drastically smaller breach blast radius!).
  - **False Positive Rate (FPR)**: Measures alert accuracy (% of alerts that are non-legitimate false alarms) to tune IDS/SIEM rules.
  - **Tracking Open Vulnerabilities**: Identifies **critical weak points attackers might exploit** so IT teams prioritize high-CVSS patches first.
  - **Security Incident Trend Analysis**: Reveals recurring attack patterns over months/quarters, enabling organizations to **anticipate future threats and allocate budget/staff proactively**.

### 2. Quantitative Risk Analysis (SLE, ARO, ALE & Safeguard Value)
Risk = Threat × Vulnerability × Impact. Quantitative risk puts exact monetary figures on threats:
1. **AV (Asset Value)**: Monetary replacement + revenue value of the asset.
2. **EF (Exposure Factor)**: Percentage (0% to 100%) of the asset lost if a single threat event occurs.
3. **SLE (Single Loss Expectancy)**: Loss from ONE incident: \`SLE = AV × EF\`.
4. **ARO (Annualized Rate of Occurrence)**: Expected frequency of the incident per year (e.g., once in 5 years = \`0.2\`; twice a year = \`2.0\`).
5. **ALE (Annualized Loss Expectancy)**: \`ALE = SLE × ARO\`.
6. **Safeguard Cost-Benefit**: Only buy a control if **Value of Safeguard** = \`(ALE_before − ALE_after) − Annual Cost of Safeguard (ACS) > 0\`!

### 3. Security Audits & Penetration Testing
- **Security Audit**: Systematic compliance verification against policies/standards (checklists, interviews, log review).
- **Vulnerability Assessment vs Penetration Testing**: A Vulnerability Assessment *scans and lists* weaknesses (automated tools like Nessus/OpenVAS); a **Penetration Test (Ethical Hacking)** actively *exploits* vulnerabilities with written authorization to prove real-world impact.
  - **Black-Box Pen Test**: Tester has **ZERO prior internal knowledge** (simulates external attacker).
  - **White-Box (Crystal-Box) Pen Test**: Tester gets **full architecture diagrams, source code, credentials** (deepest coverage).
  - **Grey-Box Pen Test**: Tester gets **partial knowledge** (e.g., standard employee login — simulates insider or phished user).

### 4. Global Security Standards & Frameworks
- **ISO/IEC 27001**: International certifiable standard specifying requirements for establishing, implementing, maintaining, and continually improving an **ISMS (Information Security Management System)** via PDCA (Plan-Do-Check-Act).
- **NIST Cybersecurity Framework (CSF 2.0)**: Organizes security capabilities across six functions: **Govern, Identify, Protect, Detect, Respond, Recover**.`,
    keyPoints: [
      'MTTD = average time to identify an incident after it occurs; MTTR = average time to respond/recover; MTBF = reliability uptime between hardware failures.',
      'False Positive Rate = percentage of security alerts that turn out to be non-legitimate false alarms.',
      'Tracking open vulnerabilities identifies critical weak points attackers might exploit; Incident Trend Analysis anticipates future threats & guides resource allocation.',
      'A good security metric is definable, comprehensive, and allows comparison over time.',
      'Quantitative Risk: SLE = AV × EF; ALE = SLE × ARO; buy safeguard only if (ALE_before − ALE_after) > Annual Cost.',
      'Pen Testing: Black Box (zero knowledge), White Box (full knowledge), Grey Box (partial knowledge).',
    ],
    formulas: [
      {
        name: 'Single Loss Expectancy (SLE)',
        formula: 'SLE = Asset Value (AV) × Exposure Factor (EF)',
        variables: 'AV = ₹ value of asset, EF = fraction of asset damaged (0 to 1)',
        derivationOrNote: 'Monetary damage from one single occurrence of a risk event.',
        example: 'Server worth ₹10,00,000 with EF = 40% (0.40) => SLE = ₹4,00,000.',
      },
      {
        name: 'Annualized Loss Expectancy (ALE) & Safeguard ROI',
        formula: 'ALE = SLE × ARO   |   Net Safeguard Value = (ALE_before − ALE_after) − ACS',
        variables: 'ARO = Annualized Rate of Occurrence, ACS = Annual Cost of Safeguard',
        derivationOrNote: 'A control is economically justified only when Net Safeguard Value > 0.',
        example: 'SLE = ₹4,00,000, ARO = 0.5/yr => ALE = ₹2,00,000/yr.',
      },
    ],
    tables: [
      {
        title: 'CVSS v3.1/v4.0 Vulnerability Severity Scale',
        headers: ['Severity Rating', 'CVSS Score Range', 'Typical Remediation SLA'],
        rows: [
          ['None', '0.0', 'Informational only'],
          ['Low', '0.1 – 3.9', 'Fix in routine quarterly cycle'],
          ['Medium', '4.0 – 6.9', 'Patch within 30–60 days'],
          ['High', '7.0 – 8.9', 'Patch within 7–14 days'],
          ['Critical', '9.0 – 10.0', 'Emergency patch within 24–72 hours'],
        ],
      },
      {
        title: 'Penetration Testing Approaches',
        headers: ['Approach', 'Prior Knowledge Given', 'Simulates', 'Pros / Cons'],
        rows: [
          ['Black Box', 'None (target name/URL only)', 'External unauthenticated hacker', 'Realistic, but slow & may miss deep flaws'],
          ['White Box', 'Full (code, configs, IPs, creds)', 'Full security code/arch audit', 'Most thorough, highest bug discovery'],
          ['Grey Box', 'Partial (standard user account)', 'Insider threat / compromised user', 'Best balance of realism & depth'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Quantitative Risk Assessment (SLE, ALE & Safeguard Decision)',
        problem:
          'An e-commerce database server is valued at ₹20,00,000. A ransomware attack damages 60% of its value (EF = 0.60) and occurs once every 2 years (ARO = 0.5). A proposed Endpoint Detection & Response (EDR) tool costs ₹2,50,000/year and reduces ARO to once every 10 years (0.1). Should management purchase the EDR?',
        steps: [
          'Compute SLE = AV × EF = ₹20,00,000 × 0.60 = ₹12,00,000.',
          'Compute ALE_before = SLE × ARO_before = ₹12,00,000 × 0.5 = ₹6,00,000/year.',
          'Compute ALE_after = SLE × ARO_after = ₹12,00,000 × 0.1 = ₹1,20,000/year.',
          'Annual Risk Reduction = ALE_before − ALE_after = ₹6,00,000 − ₹1,20,000 = ₹4,80,000/year.',
          'Net Annual Safeguard Benefit = ₹4,80,000 − ₹2,50,000 (ACS) = +₹2,30,000/year > 0.',
        ],
        finalAnswer: 'YES — Purchase the EDR! It saves a net ₹2,30,000 per year in expected risk.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A high False Negative Rate (missed real attacks) is far more dangerous than a moderate False Positive Rate (false alarms) — security tuning always balances sensitivity vs alert noise.',
    ],
    commonMisconceptions: [
      'Confusing MTTD with MTTR or MTBF: **MTTD** = time to DETECT a security incident; **MTTR** = time to RESPOND/RECOVER; **MTBF** = hardware uptime between failures.',
    ],
    examTips: [
      'Original PDF (ch12-q0063–q0067): Avg time to identify incident = MTTD; % of alerts non-legitimate = False Positive Rate; Tracking open vulnerabilities = identifies critical weak points attackers might exploit; Trend analysis = anticipate future threats & allocate resources; Good metric = definable, comprehensive, and allows comparison.',
    ],
    realWorldApplications: [
      'Enterprise Security Operations Centers (SOCs) display live MTTD, MTTR, open Critical CVEs, and False Positive Rates on executive CISO dashboards to maintain ISO 27001 certification.',
    ],
    connectionsToOtherTopics: [
      'Connects directly to IDS/IPS False Positives (12-07) and Economic Feasibility ROI/NPV (Chapter 11-01).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0063', 'ch12-q0064', 'ch12-q0065', 'ch12-q0066', 'ch12-q0067'],
  },

  // =========================================================================
  // SUBCHAPTER 12-09: INFORMATION SECURITY & LAWS, ETHICS & ETHICAL ISSUES (7 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-09',
    title: 'Indian IT Act 2000 & Amendment 2008, IPR, Open Source Licenses, Computer Ethics & E-Waste (NCERT)',
    summaryIntro:
      'Cyber laws and digital ethics are among the highest-scoring topics in BPSC, EMRS, DSSSB, KVS, NVS, and LT Grade exams (directly aligned with NCERT Class XI–XII Societal Impacts!). This topic covers the Indian IT Act 2000 & IT (Amendment) Act 2008 key sections (Sec 43, 43A, 65, 66, 66B–66F, 67, 70B CERT-In, 72), Data Protection Act / DPDP Act 2023, IPR (Copyright, Patent, Trademark, Trade Secret, Plagiarism, Software Piracy), Open Source Licenses (GPL, MIT, BSD, Apache, Creative Commons), Computer Ethics/Netiquette, and E-Waste Management.',
    definitions: [
      {
        term: 'Indian IT Act, 2000 & IT (Amendment) Act, 2008',
        englishDefinition:
          'India’s primary cyber legislation enacted on 17 October 2000 (updated as the IT Amendment Act, 2008, effective 27 October 2009) providing legal recognition to e-commerce and electronic signatures, defining cybercrimes/penalties (imprisonment and fines), and designating CERT-In.',
        hinglishExplanation:
          'Bharat ka mukhya cyber kanoon **IT Act, 2000** hai (jiska updated version **IT Act, 2008** kehlata hai) — yeh e-commerce aur digital signatures ko legal maanyata deta hai, cyber crimes ke liye **imprisonment (jail)** aur fine tay karta hai, aur CERT-In ko legal power deta hai.',
      },
      {
        term: 'Intellectual Property Rights (IPR) & Copyright',
        englishDefinition:
          'Legal ownership rights granted for a CERTAIN (fixed) period of time protecting creations of the human mind — including Copyright (enabling creators to earn recognition and financial benefit from original literary, artistic, musical, or software works), Patents, Trademarks, and Trade Secrets.',
        hinglishExplanation:
          'Dimag ki original creation (kitab, software, gaana, invention, logo) par malikana haq **IPR** kehlata hai aur yeh hamesha ek **fixed (certain) period of time** ke liye milta hai! **Copyright** creator ko uski creation se recognition aur financial benefit kamane ka legal adhikar deta hai.',
      },
      {
        term: 'Plagiarism vs Software Piracy',
        englishDefinition:
          'Plagiarism is stealing and presenting another person’s ideas, text, or creative work as one’s own without credit; Software Piracy is the unauthorized copying, distribution, or installation of copyrighted computer software without a valid license.',
        hinglishExplanation:
          'Kisi aur ke ideas, project ya likhe hue content ko apna batakar pesh karna **Plagiarism** hai; aur kisi software ko author ki permission ya license ke bina copy/install/distribute karna **Software Piracy** hai.',
      },
      {
        term: 'Data Protection Act (and India’s DPDP Act, 2023)',
        englishDefinition:
          'Privacy legislation whose primary purpose is to protect personal privacy by ensuring organizations collect, process, store, and share individuals’ personal data lawfully, transparently, and securely with consent.',
        hinglishExplanation:
          'Data Protection Act ka mukhya uddeshya **personal privacy ko protect karna** hai — taaki companies bina consent aapka personal data misuse ya sell na kar sakein (India mein ab **DPDP Act, 2023** lagu hai).',
      },
    ],
    detailedContent: `### 1. Indian IT Act, 2000 & IT (Amendment) Act, 2008 — Must-Memorize Sections
- Enacted: June 9, 2000 (effective **October 17, 2000**); major update: **IT (Amendment) Act, 2008** (effective **October 27, 2009**).
- Legal remedies for cybercrimes under cyber law include **Imprisonment** (criminal penalty) and **Compensation/Fines** (civil remedy).
- **CERT-In (Section 70B)**: *Indian Computer Emergency Response Team* — India's national nodal agency for cybersecurity incident response, threat advisories, and vulnerability coordination.
- **Landmark Note on Section 66A**: Originally penalized "offensive messages", **struck down as unconstitutional** (violating Article 19(1)(a) Free Speech) by the Supreme Court in *Shreya Singhal v. Union of India (2015)*!

### 2. Intellectual Property Rights (IPR) — NCERT Class XI–XII Core
IPR is ALWAYS granted for a **certain (fixed) period of time** (never unlimited, except Trade Secrets as long as kept secret, or renewable Trademarks):
1. **Copyright**: Protects original literary, dramatic, musical, artistic works, and **computer software code**. Enables creator to earn **recognition and financial benefit**. Duration in India: **Author's Lifetime + 60 years**.
2. **Patent**: Protects novel, non-obvious, industrially useful **inventions** (products/processes). Duration in India: **20 years** from filing date.
3. **Trademark**: Protects brand names, logos, slogans, and symbols distinguishing goods/services (\`™\`, \`®\`). Duration: **10 years** (indefinitely renewable).
4. **Trade Secret**: Confidential business formulas/algorithms (e.g., Coca-Cola recipe, Google search ranking weights) protected via NDAs rather than public registration.

### 3. FOSS & Open Source Licensing (NCERT Favorite!)
- **FOSS (Free and Open Source Software)**: Source code is freely accessible to view, modify, and redistribute (e.g., Linux, Python, LibreOffice, GIMP) — *"Free as in Freedom, not necessarily Free of Cost"*.
- **GNU GPL (General Public License)** — **Strong Copyleft**: Any derivative software incorporating GPL code MUST also be released under the GPL with open source code!
- **MIT & BSD Licenses** — **Permissive**: Allows commercial/proprietary reuse with minimal restriction (usually just retaining the copyright notice).
- **Apache License 2.0**: Permissive license + explicit patent grant protection.
- **Creative Commons (CC)**: Flexible copyright licenses for educational/creative media using 4 building blocks: **BY** (Attribution), **SA** (ShareAlike), **NC** (NonCommercial), **ND** (NoDerivatives).

### 4. Computer Ethics, Netiquette & E-Waste Management (NCERT Societal Impacts)
- **Computer Ethics & Netiquette**: Respect privacy, do not plagiarize or pirate software, verify before forwarding news, avoid cyberbullying, respect others' bandwidth and time online.
- **E-Waste (Electronic Waste)**: Discarded electronic appliances (computers, mobiles, CRTs, batteries) containing toxic heavy metals: **Lead** (brain/kidney damage), **Mercury** (nervous system), **Cadmium** (kidneys/bones), **Beryllium** (lungs), and **Brominated Flame Retardants**.
- **Responsible E-Waste Management**: Follow the **3Rs — Reduce, Reuse, Recycle** (donate working hardware, hand dead electronics ONLY to authorized recyclers/producer take-back centers under India's **E-Waste Management Rules** & **EPR — Extended Producer Responsibility**; NEVER burn or dump in landfills!).`,
    keyPoints: [
      'Updated version of India’s IT Act, 2000 is the IT (Amendment) Act, 2008; CERT-In is empowered under Section 70B.',
      'Legal remedy provided by cyber law for cybercrimes includes Imprisonment (and fines/compensation).',
      'Data Protection Act’s main purpose is to protect personal privacy; Plagiarism = stealing others’ ideas/creations as your own.',
      'Copyright enables creators to earn recognition/financial benefit (Life + 60 yrs in India); Patents = 20 yrs; IPR is granted for a CERTAIN (fixed) period of time.',
      'Software Piracy = copying/distributing software without author permission or license.',
      'GNU GPL = Copyleft (derivatives must stay open); MIT/BSD/Apache = Permissive; E-Waste toxins = Lead, Mercury, Cadmium (manage via Reduce-Reuse-Recycle & EPR).',
    ],
    formulas: [],
    tables: [
      {
        title: 'Key Sections of Indian IT Act, 2000 (Amended 2008)',
        headers: ['Section', 'Offence / Provision', 'Penalty / Remedy'],
        rows: [
          ['Sec 43', 'Unauthorized access, data download, virus introduction, DoS', 'Civil compensation to affected party'],
          ['Sec 43A', 'Corporate negligence failing to protect Sensitive Personal Data', 'Compensation to affected persons'],
          ['Sec 65', 'Tampering with computer source code documents', 'Up to 3 yrs jail and/or ₹2 Lakh fine'],
          ['Sec 66', 'Dishonest/fraudulent computer-related offences (Hacking)', 'Up to 3 yrs jail and/or ₹5 Lakh fine'],
          ['Sec 66B', 'Dishonestly receiving stolen computer resource/device', 'Up to 3 yrs jail and/or ₹1 Lakh fine'],
          ['Sec 66C', 'Identity Theft (fraudulent use of password/digital signature)', 'Up to 3 yrs jail + ₹1 Lakh fine'],
          ['Sec 66D', 'Cheating by personation using computer resource (Phishing)', 'Up to 3 yrs jail + ₹1 Lakh fine'],
          ['Sec 66E', 'Violation of privacy (capturing/publishing private images)', 'Up to 3 yrs jail and/or ₹2 Lakh fine'],
          ['Sec 66F', 'Cyber Terrorism (threatening sovereignty/critical infra)', 'Up to Life Imprisonment'],
          ['Sec 67 / 67A / 67B', 'Publishing obscene / sexually explicit / child sexual abuse content', '3–7 yrs jail + ₹5–10 Lakh fine'],
          ['Sec 70B', 'Establishes CERT-In as national cybersecurity agency', 'Incident reporting & national coordination'],
          ['Sec 72', 'Breach of confidentiality and privacy of electronic records', 'Up to 2 yrs jail and/or ₹1 Lakh fine'],
        ],
      },
      {
        title: 'Intellectual Property Rights (IPR) Comparison (India)',
        headers: ['IPR Type', 'What It Protects', 'Standard Duration', 'Examples'],
        rows: [
          ['Copyright', 'Books, art, music, videos, software code', 'Author’s Life + 60 years', 'NCERT textbook, Windows source code'],
          ['Patent', 'Novel technical inventions & processes', '20 years (non-renewable)', 'New semiconductor chip / drug process'],
          ['Trademark', 'Brand names, logos, taglines, symbols', '10 years (renewable)', 'Nike Swoosh, Tata logo, ISRO emblem'],
          ['Trade Secret', 'Confidential business formulas/methods', 'As long as kept secret', 'Coca-Cola formula, KFC spice mix'],
        ],
      },
      {
        title: 'Open Source & Creative Commons Licenses',
        headers: ['License', 'Category', 'Key Rule'],
        rows: [
          ['GNU GPL', 'Strong Copyleft', 'Modified/derivative works MUST remain open under GPL'],
          ['MIT / BSD', 'Permissive', 'Free commercial/closed use; just keep attribution notice'],
          ['Apache 2.0', 'Permissive + Patent', 'Permissive reuse with explicit patent protection clause'],
          ['Creative Commons', 'Content / Media', 'Modular tags: BY (credit), SA (share-alike), NC, ND'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Section 66A of IT Act 2008 is NO LONGER valid law — struck down by the Supreme Court of India in 2015 (*Shreya Singhal case*).',
    ],
    commonMisconceptions: [
      'Thinking IPR is granted for an "unlimited period of time" — FALSE! In the digital realm (DSSSB 2024, ch12-q0073), IPR is granted for a **certain (fixed) period of time** after which works enter the Public Domain.',
      'Confusing Plagiarism with Software Piracy: Plagiarism steals ideas/text claiming authorship; Piracy copies/uses software without a license.',
    ],
    examTips: [
      'EMRS PGT 2024 (ch12-q0068): Updated version of IT Act, 2000 → IT Act, 2008.',
      'LT Grade 2018 (ch12-q0069, q0070): Stealing ideas/creations of others = Plagiarism; Main purpose of Data Protection Act = Protect personal privacy.',
      'DSSSB TGT 2024 (ch12-q0071, q0072, q0073): Legal remedy in cyber law = Imprisonment; Enables creator recognition/financial benefit = Copyright; IPR duration in digital realm = Certain period of time.',
      'BPSC 2023 (ch12-q0074): Copying computer program without author’s permission → Software piracy.',
    ],
    realWorldApplications: [
      'Indian companies must report major cyber incidents to CERT-In within 6 hours under 2022 CERT-In Directions and comply with user-consent rules under the DPDP Act, 2023.',
    ],
    connectionsToOtherTopics: [
      'Directly connects to Data Privacy, Digital Footprints, Cyber Crimes & Digital Forensics in Subchapter 12-10.',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: [
      'ch12-q0068', 'ch12-q0069', 'ch12-q0070', 'ch12-q0071',
      'ch12-q0072', 'ch12-q0073', 'ch12-q0074',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 12-10: DATA & SOFTWARE PRIVACY, TYPES OF CYBER CRIMES (5 PDF Qs)
  // =========================================================================
  {
    subChapterId: '12-10',
    title: 'Data & Software Privacy, Digital Footprints, Cyber Crime Taxonomy & Digital Forensics',
    summaryIntro:
      'Every click, search, and post leaves a permanent trail online. This final subchapter covers all 5 original PDF MCQs (Physical vs Cyber threats, Cyber Crime vs Physical Hardware Theft, Salami Attack in Financial Crimes, Social Media Privacy & Child Safety), plus Active vs Passive Digital Footprints, Cookies & Trackers, Software Piracy forms, Comprehensive Cyber Crime Taxonomy (Stalking, Bullying, Identity Theft, Data Diddling, Salami Attack, Hacking Hats), and the Digital Forensics lifecycle.',
    definitions: [
      {
        term: 'Cyber Crime',
        englishDefinition:
          'Any unlawful act in which a computer, digital device, or computer network is either the TARGET of the crime (e.g., hacking, DDoS, unauthorized CCTV access) or the TOOL used to commit it (e.g., phishing, online threats, non-consensual photo posting).',
        hinglishExplanation:
          'Cyber Crime mein computer ya network ya to **target** hota hai ya **hathiyar (tool)**! Dhyan rahe: dukaan ya ghar se naya computer, LED monitor, ya router physically chura lena **normal physical chori (theft)** hai — cyber crime NAHI!',
      },
      {
        term: 'Salami Attack (Salami Slicing)',
        englishDefinition:
          'A stealthy financial cybercrime in which an attacker systematically deducts tiny, unnoticeable fractions (e.g., 1 paisa or a few cents) across thousands of bank accounts over time, accumulating a large sum in the attacker’s account.',
        hinglishExplanation:
          'Jaise salami ke patle-patle slices kaate jaate hain, waise hi **Salami Attack** financial crimes mein hota hai — lakhon bank accounts se har mahine 10–20 paise chupchap kaat kar hacker ke account mein bhej diye jaate hain, jisse kisi ek customer ko shaq nahi hota!',
      },
      {
        term: 'Digital Footprint (Active vs Passive)',
        englishDefinition:
          'The traceable trail of data left behind by a user’s online activities: Active Footprints are intentionally shared (posts, emails, form submissions), while Passive Footprints are collected silently without explicit user submission (IP address, browsing history, cookies, geolocation).',
        hinglishExplanation:
          'Internet par aap jo bhi karte hain uske nishaan reh jaate hain (Digital Footprint): jo aap khud post/comment/email karein woh **Active Footprint**, aur jo websites chupchap record karein (IP address, browser cookies, search history) woh **Passive Footprint**.',
      },
      {
        term: 'Data Diddling',
        englishDefinition:
          'A cybercrime involving unauthorized alteration of raw data just before or during entry into a computer system (and sometimes reversing the change after output is generated) to commit fraud — e.g., inflating payroll hours or altering exam marks.',
        hinglishExplanation:
          'System mein raw data enter karte waqt hi usey chupchap badal dena (jaise marks ya salary figures modify kar dena) **Data Diddling** kehlata hai.',
      },
    ],
    detailedContent: `### 1. Cyber Crime vs Physical Crime / Physical Threats (Top Exam Trap!)
Tested repeatedly in Bihar STET, NVS, and KVS exams:
- **Physical Threats**: Storm, Fire, Flood, Earthquake, Hardware Failure. **Hacking** is a **Cyber Threat**, NOT a physical threat!
- **Physical Theft (NOT Cyber Crime!)**: Physically stealing a brand-new computer from a shop, stealing an LED monitor from a neighbor's house, or stealing brand-new internet routers from a showroom → handled under ordinary criminal theft law (IPC/BNS), **NOT registered as Cyber Crime**!
- **Genuine Cyber Crimes**:
  - Posting pictures of people online without their permission (Violation of Privacy — IT Act Sec 66E);
  - Accessing a private company's CCTV camera remotely without knowledge (Unauthorized Access — Sec 66);
  - Sending online threats, cyberstalking, or transmitting pornographic material online (Sec 67);
  - Accessing your *own* bank account online is completely legal (NOT a crime!).

### 2. Data Privacy, Digital Footprints, Cookies & Social Media Safety
- **Cookies**: Small text files stored by websites in your browser to remember login sessions and preferences.
  - *Session Cookies* (temporary, deleted on browser close) vs *Persistent Cookies* (remain until expiry);
  - *First-Party Cookies* (set by the visited site) vs *Third-Party Tracking Cookies* (set by ad networks to profile users across websites!).
  - *Privacy Controls*: Incognito/Private mode (stops local history/cookie retention — does NOT hide your IP from your ISP or employer!), VPNs, clearing cookies, blocking third-party trackers.
- **Social Media Privacy & Child Safety (DSSSB 2024)**:
  - Online sharing on social media — **especially by children** — MUST be monitored to prevent grooming, oversharing personal addresses, and cyberbullying;
  - Social media addiction measurably hampers academic performance and mental health;
  - Fake news and online rumors create severe law-and-order tension and threaten public administration.

### 3. Forms of Software Piracy
1. **Softlifting**: Purchasing one single-user license and installing it on multiple machines illegally.
2. **Hard-Disk Loading**: Computer dealers pre-installing unauthorized pirated OS/Office copies onto new PCs to boost sales.
3. **Counterfeiting**: Producing and selling fake packaged copies mimicking genuine software.
4. **Online / Internet Piracy**: Downloading cracked software via torrents/warez sites.
5. **Client-Server Overuse**: Allowing more simultaneous LAN users than the licensed seat count.

### 4. Comprehensive Cyber Crime & Hacker Taxonomy
- **Hacker Hats**: **White Hat** (authorized ethical hackers improving security), **Black Hat / Crackers** (malicious illegal hackers), **Grey Hat** (violates rules without permission to find bugs, sometimes notifies owner).
- **Key Cyber Crimes**:
  - **Salami Attack**: Micro-slicing tiny amounts across huge numbers of accounts for **Financial Crimes**.
  - **Data Diddling**: Altering raw input data before/during processing.
  - **Identity Theft**: Stealing Aadhaar, PAN, SSN, passwords, or credit cards to impersonate victims (IT Act Sec 66C).
  - **Cyber Stalking**: Repeated online harassment, tracking, or threatening an individual.
  - **Cyber Bullying / Trolling**: Deliberate humiliation, mockery, or intimidation on social platforms.
  - **Cyber Terrorism**: Digitally attacking critical national infrastructure (power grids, banking switches, defense) to cause terror/harm (IT Act Sec 66F — up to life imprisonment).
  - **Web Jacking / Defacement**: Hijacking a website or replacing its homepage content with attacker messages.
  - **Internet Time Theft**: Unauthorized use of another person's paid ISP/broadband hours or credentials.

### 5. Digital Forensics Basics (5-Stage Investigation Lifecycle)
When a cybercrime occurs, Digital Forensics preserves legally admissible electronic evidence (Indian Evidence Act / Bharatiya Sakshya Adhiniyam Sec 63):
1. **Identification**: Locate potential digital evidence sources (disks, RAM, mobile, logs, cloud).
2. **Preservation & Chain of Custody**: Isolate devices (Faraday bag for phones), document **who handled evidence, when, and why** (unbroken Chain of Custody!).
3. **Collection (Acquisition)**: Create a **bit-by-bit forensic image** using a hardware **Write Blocker** and compute cryptographic **SHA-256 hashes** proving the copy is 100% unaltered — NEVER analyze the original drive!
4. **Examination & Analysis**: Recover deleted files, inspect timestamps, browser artifacts, registry keys, and network logs.
5. **Reporting & Presentation**: Present objective, reproducible findings clearly to courts or management.`,
    keyPoints: [
      'Hacking is a cyber threat, NOT a physical threat (Storm, Fire, Flood are physical threats).',
      'Stealing physical hardware (computer/monitor/router) from a shop/showroom is ordinary theft, NOT cybercrime; posting photos without consent, unauthorized CCTV access, and online threats ARE cybercrimes.',
      'Salami Attack is specifically used for Financial Crimes (micro-slicing tiny amounts across thousands of accounts).',
      'Digital Footprint: Active (deliberately posted) vs Passive (silently tracked via IP, cookies, logs).',
      'Social media sharing especially by children must be monitored; fake news/rumors threaten law and order.',
      'Digital Forensics golden rule: Maintain unbroken Chain of Custody, use Write Blockers, hash with SHA-256, and analyze ONLY forensic copies.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Cyber Crime Quick-Reference Taxonomy',
        headers: ['Cyber Crime', 'Mechanism / Target', 'Example / Legal Link'],
        rows: [
          ['Salami Attack', 'Micro-skimming tiny fractions across many accounts', 'Financial crime (rounding-off bank interest paise)'],
          ['Data Diddling', 'Tampering raw data before/during computer entry', 'Altering payroll hours or exam marks before processing'],
          ['Identity Theft', 'Stealing personal credentials to impersonate victim', 'Opening loans using stolen PAN/Aadhaar (IT Act 66C)'],
          ['Cyber Stalking', 'Persistent online tracking, messages & threats', 'Harassing victim across social media/email'],
          ['Cyber Bullying', 'Online humiliation, rumor-spreading, intimidation', 'Targeting school students on messaging groups'],
          ['Cyber Terrorism', 'Attacking critical national infrastructure/sovereignty', 'Disabling power grids or banking switches (IT Act 66F)'],
          ['Web Defacement', 'Replacing a website’s visual pages illegally', 'Hacktivist vandalizing a portal homepage'],
        ],
      },
      {
        title: 'Active vs Passive Digital Footprint',
        headers: ['Feature', 'Active Digital Footprint', 'Passive Digital Footprint'],
        rows: [
          ['User Intent', 'Deliberately shared by the user', 'Collected automatically without explicit user post'],
          ['Examples', 'Social media posts, comments, emails, online forms', 'IP address, third-party cookies, search/click logs, GPS'],
          ['How to Minimize', 'Think before posting; tighten privacy settings', 'Block third-party cookies, use VPN & privacy browsers'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Digital Forensics 5-Stage Evidence Lifecycle',
        caption: 'Preserving integrity via Write Blockers, SHA-256 Hashing, and Chain of Custody',
        ascii: `  +----------------+   +-------------------+   +------------------+   +--------------+   +--------------+
  | 1. IDENTIFY    |-->| 2. PRESERVE       |-->| 3. ACQUIRE       |-->| 4. ANALYZE   |-->| 5. PRESENT   |
  | Locate Devices |   | Isolate & Start   |   | Write-Blocker +  |   | Inspect Copy |   | Court Report |
  | Logs & Media   |   | Chain of Custody  |   | Bit-Image + Hash |   | (Never Orig!)|   | & Testimony  |
  +----------------+   +-------------------+   +------------------+   +--------------+   +--------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Private / Incognito browsing hides your history from other users of the same laptop, NOT from your ISP, school/office network administrator, or the websites you log into!',
    ],
    commonMisconceptions: [
      'Classifying "stealing a router/laptop from a showroom" as a cybercrime just because the stolen item is an IT gadget — FALSE! Physical theft of hardware from a store is ordinary theft, NOT cybercrime (tested in BOTH NVS 2022 and KVS 2023!).',
      'Thinking Salami Attack is for website defacement — FALSE! Salami Attack is specifically for **Financial Crimes** (LT Grade 2018).',
    ],
    examTips: [
      'Bihar STET 2023 (ch12-q0075): NOT a physical threat → Hacking.',
      'NVS PGT 2022 (ch12-q0076): Dealt under cyber crime → Posting pictures of people without seeking their permission.',
      'KVS PGT 2023 (ch12-q0077): CANNOT be registered under cyber crime → Stealing brand new internet routers from a showroom.',
      'LT Grade 2018 (ch12-q0078): Salami attack is for → Financial crimes.',
      'DSSSB TGT 2024 (ch12-q0079): Correct social media privacy statement → Sharing on social media especially by children must be monitored at all times.',
    ],
    realWorldApplications: [
      'India’s National Cyber Crime Reporting Portal (`cybercrime.gov.in`) and helpline `1930` enable rapid freezing of stolen funds in phishing, UPI fraud, and salami financial crimes.',
    ],
    connectionsToOtherTopics: [
      'Ties together legal penalties under IT Act 2000/2008 (12-09), Physical Security (12-05), and Audit Trails (Chapter 11-05).',
    ],
    references: CH12_REFERENCES,
    pdfQuestionIds: ['ch12-q0075', 'ch12-q0076', 'ch12-q0077', 'ch12-q0078', 'ch12-q0079'],
  },
];

const learningChecklist = [
  'Distinguish Distributed System Security Goals (CIA Triad) from system properties (Openness, Fault Tolerance) and compare SOAP/WSDL/UDDI vs REST & Cloud Shared Responsibility.',
  'Classify Active Attacks (Masquerade, Replay, Modification, MITM/Bucket Brigade, DoS: Teardrop/Smurf/SYN Flood) vs Passive Attacks (Eavesdropping, Traffic Analysis) and all Malware types (Perverse Software, MBR Partition Table damage, Honeypots).',
  'Compare Wireless security standards (WEP, WPA, WPA2/IEEE 802.11i, WPA3), Evil Twin attacks, and Bluetooth attacks (Bluejacking, Bluesnarfing, Bluebugging).',
  'Differentiate E-Commerce (narrower) vs E-Business, B2B/B2C/C2C/C2B/G2C/G2B models, Reverse Auctions, Vertical vs Horizontal marketplaces, EDI (X12/EDIFACT), SSL/TLS, SET Dual Signatures, and X.509 PKI.',
  'Contrast Electronic Payment modes (excluding COD!), Chaum’s E-Cash Blind Signatures, EMV/3-D Secure/Tokenization, and Indian payment rails (UPI, IMPS + 7-digit MMID, NEFT, RTGS).',
  'Apply Physical Security controls (UPS, HVAC, FM-200/CO₂ clean agents, Mantraps, Biometrics), Virtual Keyboards vs Keyloggers, Strong Passwords, Hot/Warm/Cold DR sites, and Full/Incremental/Differential Backups.',
  'Compare DAC, MAC, RBAC, ABAC, Bell-LaPadula (No Read Up, No Write Down), Biba (No Read Down, No Write Up), and Kerberos SSO.',
  'Solve Caesar, Vigenère, Vernam (One-Time Pad), and Columnar Transposition ciphers; explain Confusion vs Diffusion, Mutation Engines, DES/3DES/AES/IDEA/RC4, and NIST Cipher Modes (ECB/CBC/CFB/OFB/CTR).',
  'Execute complete RSA key generation/encryption/signing and Diffie-Hellman key exchange calculations; verify Digital Signatures with Sender’s Public Key and list PGP’s 5 services.',
  'Design dual-firewall DMZ networks; distinguish Firewalls, VPN/IPsec (AH vs ESP, Transport vs Tunnel), IDS vs IPS, Virus vs Worm vs Multipartite vs Spyware, Challenge-Response Auth, CAPTCHA, and SSL layer placement.',
  'Compute SLE = AV × EF, ALE = SLE × ARO, and Safeguard ROI; interpret MTTD, MTTR, False Positive Rate, CVSS, White/Black/Grey Box Pen Testing, ISO 27001, and NIST CSF.',
  'Recall Indian IT Act 2000 & Amendment 2008 sections (Sec 43, 65, 66, 66C–66F, 67, 70B CERT-In, 72), IPR durations (Copyright/Patent/Trademark), Plagiarism vs Piracy, FOSS licenses (GPL/MIT/CC), E-Waste 3Rs, Digital Footprints, Salami/Data Diddling crimes, and Digital Forensics.',
];

const importantConceptsToRemember = [
  { category: 'Rule', title: 'Distributed Security Goals vs Openness', detail: 'CIA Triad (Confidentiality, Integrity, Availability) are security goals; Openness is an interoperability property, NOT a security goal! RBAC is the most common distributed access model.' },
  { category: 'Difference', title: 'Active vs Passive Attacks & DoS Traps', detail: 'Passive = Eavesdropping & Traffic Analysis; Active = Masquerade (pretending to be another), Replay, Modification, MITM (Bucket Brigade in DH), DoS (Teardrop, Smurf, SYN Flood — Code Red is a WORM, not DoS!).' },
  { category: 'Fact', title: 'Malware & Disk Damage Essentials', detail: 'Perverse Software = Malware; Partition Table (MBR) corruption renders entire hard disk inaccessible; Multipartite = Program + Boot Sector virus; Polymorphic uses Mutation Engine; Virus attaches to host, Worm consumes resources standalone; Comodo is a CA/Antivirus.' },
  { category: 'Difference', title: 'Wireless & Bluetooth Security', detail: 'IEEE 802.11i = WLAN Security (WPA2 AES-CCMP); WEP (RC4) is broken; WPA3 uses SAE. Bluejacking (spam) < Bluesnarfing (data theft) < Bluebugging (remote control).' },
  { category: 'Difference', title: 'E-Commerce Models & Scope', detail: 'E-Commerce has NARROWER scope than E-Business. Reverse Auction = sellers bid LOWER prices; Vertical marketplace = SAME industry; B2B Internet types = Net Marketplaces & Private Industrial Networks; Amazon = B2C.' },
  { category: 'Rule', title: 'SSL/TLS Layer & SET Dual Signature', detail: 'SSL/TLS sits ABOVE TCP (Transport) and BELOW Application — NOT between Network & Transport! SET Dual Signatures hide card info from Merchant and order items from Bank.' },
  { category: 'Fact', title: 'E-Payments & MMID', detail: 'Cash on Delivery (COD) is NOT an e-payment! MMID (Mobile Money Identifier) is a 7-digit bank code for IMPS mobile money transfers. RTGS min = ₹2 Lakh; NEFT = half-hourly batches.' },
  { category: 'Fact', title: 'Virtual Keyboard, Passwords & DR Sites', detail: 'Virtual Keyboard defeats Keyloggers. Strong password mixes Upper/Lower/Digits/Symbols (Ap9#2@cQ). Hot Site (fastest/costliest) > Warm > Cold. Differential restore = 2 sets (Full + Latest Diff).' },
  { category: 'Difference', title: 'Bell-LaPadula vs Biba & Access Control', detail: 'Bell-LaPadula = Confidentiality (No Read Up, No Write Down); Biba = Integrity (No Read Down, No Write Up). DAC (owner ACL), MAC (OS labels), RBAC (roles), ABAC (attributes).' },
  { category: 'Fact', title: 'Symmetric Ciphers, Shannon & Modes', detail: 'Diffusion spreads plaintext redundancy (Permutation); Confusion hides key relation (Substitution). Vernam = One-Time Pad (XOR). DES = 56-bit key (64-bit block); IDEA = 128-bit key; AES = 128-bit block (128/192/256-bit keys). Modes: ECB, CBC, CFB, OFB, CTR (NO "Stem Cipher Mode"!).' },
  { category: 'Formula', title: 'RSA & Diffie-Hellman Core Math', detail: 'RSA: n=pq, φ(n)=(p−1)(q−1), ed≡1(mod φ(n)), C=M^e mod n, M=C^d mod n. Diffie-Hellman: Shared K = g^{ab} mod p (vulnerable to Bucket Brigade MITM without authentication).' },
  { category: 'Rule', title: 'Asymmetric Key Usage & PGP', detail: 'Encryption: Receiver’s Public Key → Decrypt w/ Receiver’s Private Key. Digital Signature: Sign w/ Sender’s Private Key → Verify w/ Sender’s Public Key! PGP = Confidentiality + Auth + Compression + Radix-64 Email Compatibility + Segmentation.' },
  { category: 'Difference', title: 'IPsec (AH vs ESP) & IDS vs IPS', detail: 'IPsec AH = Auth/Integrity ONLY (no encryption); ESP = Encryption + Auth/Integrity; Tunnel Mode encrypts whole packet (VPNs). IDS = passive alert; IPS = inline block. Challenge-Response proves secret WITHOUT revealing it; CAPTCHA = human vs bot.' },
  { category: 'Formula', title: 'Security Metrics & Risk Formulas', detail: 'SLE = AV × EF; ALE = SLE × ARO. MTTD = avg time to detect incident; FPR = % of alerts that are non-legitimate false alarms; Good metric = definable, comprehensive, comparable.' },
  { category: 'Fact', title: 'Indian IT Act 2000/2008 & IPR', detail: 'Updated IT Act 2000 = IT Act 2008 (CERT-In Sec 70B; Cyber Terrorism Sec 66F; Identity Theft Sec 66C; Remedy = Imprisonment). IPR is for a CERTAIN fixed time (Copyright = Life+60 yrs, Patent = 20 yrs). Plagiarism = stealing ideas; Software Piracy = unlicensed copying.' },
  { category: 'Rule', title: 'Cyber Crime vs Physical Theft & Salami Attack', detail: 'Stealing physical routers/computers from a shop is ordinary theft, NOT cybercrime; Hacking is NOT a physical threat. Salami Attack = Financial crimes (micro-skimming). Children’s social media sharing must be monitored.' },
];

writeTheoryChapter({
  chapterId: '12',
  overview:
    'Chapter 12 (Information Security and Cyber Laws) delivers a complete, exam-ready synthesis of Distributed Systems Security, Threats & Malware, Wireless Security, E-Commerce/EDI/E-Payments, Physical Security & DRP, Access Control & Cryptography (Classical, DES/AES/IDEA, RSA, Diffie-Hellman, Digital Signatures, PGP), Network Security (Firewalls, DMZ, IPsec, IDS/IPS), Quantitative Security Metrics (SLE/ALE, MTTD, FPR), Indian IT Act 2000/2008, IPR, FOSS, E-Waste, Privacy, and Cyber Crimes. Grounded strictly in all 79 original PDF MCQs across all 10 subchapters (12-01 through 12-10) and enriched with Stallings, Forouzan, and NCERT Class XI–XII CS.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH12_REFERENCES,
});
