// Textbook-level Complete Theory Builder for Chapter 08: Computer Networks
// Grounded strictly in all 412 original PDF MCQs (public/data/chapters/ch-08.json).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH08_REFS = [
  'Behrouz A. Forouzan — Data Communications and Networking (5th Ed., McGraw-Hill)',
  'Andrew S. Tanenbaum & David J. Wetherall — Computer Networks (5th Ed., Pearson)',
  'James F. Kurose & Keith W. Ross — Computer Networking: A Top-Down Approach (8th Ed., Pearson)',
  'NCERT Class 12 Computer Science — Chapters 10 & 11 (Computer Networks & Data Communication)',
];

const topics = [
  // =========================================================================
  // SUBCHAPTER 08-01: Network Definition, Topologies, Classifications & Protocol
  // =========================================================================
  {
    subChapterId: '08-01',
    topicId: 'th-08-01-01',
    title: 'Computer Networks Fundamentals, ARPANET, Classifications (PAN/LAN/MAN/WAN/VPN) & Protocols',
    summaryIntro:
      'Foundational networking concepts covering network definition, ARPANET history, PAN/LAN/MAN/WAN/VPN classifications, Broadcast vs Point-to-Point links, Distributed vs Parallel computing, ISPs/IXPs/DSL, RFCs, ICANN, and formal protocol anatomy.',
    definitions: [
      {
        term: 'Computer Network & Nodes',
        englishDefinition:
          'A combination of hardware and software facilitating information exchange between autonomous computing devices (nodes: hosts, servers, printers, switches, routers). Two devices are formally in a network if a process in one device is able to exchange information with a process in another device.',
        hinglishExplanation:
          'Jab do ya zyada autonomous devices aapas mein data aur resources (jaise printer, files, internet) share karne ke liye jude hon — aur ek device ka process doosre device ke process se baat kar sake — toh usse Computer Network kehte hain.',
      },
      {
        term: 'Protocol',
        englishDefinition:
          'A formal set of rules, procedures, and conventions governing how communication components and DTEs exchange data. Every protocol defines three key elements: Syntax (format/structure of data), Semantics (meaning of each field/bit), and Timing (when and how fast data is sent).',
        hinglishExplanation:
          'Protocol matlab communication ke niyam (set of rules). Jaise do insaan tabhi baat samajh sakte hain jab common language aur rules hon, waise hi computers Syntax (format), Semantics (matlab), aur Timing (speed/order) follow karte hain.',
      },
      {
        term: 'ARPANET & The Internet',
        englishDefinition:
          'ARPANET (Advanced Research Projects Agency Network, 1969) was the first packet-switched network that initiated the modern Internet. The Internet is a vast global collection of interconnected heterogeneous networks joined via ISPs (Internet Service Providers) and IXPs (Internet Exchange Points).',
        hinglishExplanation:
          'Internet ki shuruat 1969 mein US ke ARPANET se hui (jo Packet Switching par chalta tha). Aaj ka Internet "Network of Networks" hai — isse judne ke liye aapko ISP chahiye, aur alag-alag ISPs aapas mein IXP par traffic exchange karte hain.',
      },
      {
        term: 'Virtual Private Network (VPN)',
        englishDefinition:
          'A private logical network extended securely across a public network (such as the Internet) using encrypted tunneling protocols to connect remote sites or telecommuters safely.',
        hinglishExplanation:
          'Public Internet ke upar ek encrypted surang (tunnel) bana kar office ke private network ko door baithe users ya branches tak surakshit jodne ki technique VPN kehlati hai.',
      },
      {
        term: 'Distributed Processing vs Parallel Processing',
        englishDefinition:
          'Distributed Processing is a Loosely Coupled system where autonomous networked computers with independent memory collaborate via message passing. Parallel Processing is a Tightly Coupled system where multiple CPUs inside one machine share memory/clock to execute tasks concurrently.',
        hinglishExplanation:
          'Distributed = Loosely Coupled (alag-alag PCs network par, apni-apni RAM). Parallel = Tightly Coupled (ek hi machine mein kai processors, shared RAM — isliye Parallel computing Distributed computing ka example NAHI hai!).',
      },
    ],
    detailedContent: `### 1. Geographical Classification: PAN, LAN, MAN & WAN

1. **PAN (Personal Area Network):** Range ~1–10 meters around an individual (Bluetooth, ZigBee, USB tethering).
2. **LAN (Local Area Network):** Connects computers within a limited area such as an office floor, building, or compact university campus (e.g., 3 nearby campus buildings in Pune). Uses Ethernet (IEEE 802.3) or Wi-Fi (IEEE 802.11). **Faster** than WAN, lowest error rate, privately owned (does NOT use satellites/long-haul microwaves). Note: **Frame Relay is a WAN technology, NOT a LAN technology!**
3. **MAN (Metropolitan Area Network):** Spans a city (10–50 km), often interconnects multiple LANs, and supports **both data and voice** (e.g., Cable TV broadband, city-wide optical rings).
4. **WAN (Wide Area Network):** Spans countries or continents (e.g., connecting financial branches in two different countries). Relies on leased lines, optical backbones, **satellites, and microwaves**; typically lower speed and higher propagation delay than LAN.

### 2. Broadcast vs Point-to-Point Networks & Internet Access

- **Broadcast Network:** A single shared communication channel is shared by ALL machines on the network (e.g., classic bus Ethernet, Wi-Fi, satellite downlink). Every packet carries an address; receivers check if it is meant for them.
- **Point-to-Point Network:** Dedicated links connect individual pairs of machines (e.g., switched links, WAN router trunks).
- **DSL (Digital Subscriber Line):** Provides high-speed broadband Internet access by transmitting digital data over existing local copper telephone wires simultaneously with voice.
- **Internet Governance & Standards:**
  - **IETF (Internet Engineering Task Force)** publishes technical standards as **RFC (Request for Comments)** documents.
  - **ICANN (Internet Corporation for Assigned Names and Numbers)** coordinates global IP address allocation and the Domain Name System (DNS).
  - **Domain Name:** Human-friendly text form of a numeric IP address (translated via **DNS**).
  - **Firewall:** A hardware/software security barrier designed to monitor and filter incoming/outgoing network traffic to prevent unauthorized access.

### 3. Essential Computing & Architectural Cross-References (Original PDFs)

- **Flynn's Taxonomy Note:** **MISD** stands for **Multiple Instruction stream, Single Data stream** (alongside SISD, SIMD, MIMD).
- **IEEE 754 Double Precision:** Uses **64 bits** (1 sign + 11 exponent + 52 mantissa) — occasionally cross-tested in Ch 08 networking MCQs!
- **System Bus Basics:** Inside a microcomputer, communication takes place over the **Address Bus** (physical connection carrying memory addresses from CPU to memory/I/O), **Data Bus** (carries actual data), and **Control Bus**.`,
    keyPoints: [
      'ARPANET = Advanced Research Projects Agency Network (first network initiating the Internet; used Packet Switching).',
      'LAN = building/campus, faster than WAN, privately owned (Frame Relay is WAN, NOT LAN); MAN = city-wide, supports data + voice; WAN = countries/continents, uses satellites/microwaves.',
      'Broadcast network shares a single communication channel among all machines.',
      'VPN extends a private network securely across a public network.',
      'Distributed processing = Loosely coupled; Parallel processing = Tightly coupled.',
      'IETF standards = RFC; ICANN = Internet Corporation for Assigned Names and Numbers; DSL = digital data over local telephone wires; IXP = where ISPs exchange traffic.',
    ],
    formulas: [],
    tables: [
      {
        title: 'PAN vs LAN vs MAN vs WAN Comparison',
        headers: ['Type', 'Coverage Range', 'Typical Speed', 'Transmission Media', 'Ownership & Example'],
        rows: [
          ['PAN', 'Up to 10 m', '1–100 Mbps', 'Bluetooth, IR, USB', 'Personal (Phone + Earbuds)'],
          ['LAN', 'Up to 2 km (Floor/Campus)', '100 Mbps – 10 Gbps', 'Twisted pair, Fiber, Wi-Fi', 'Private (Office/College Ethernet)'],
          ['MAN', '5 – 50 km (City)', '10 Mbps – 1 Gbps', 'Optical Fiber, Coax, Microwave', 'Telecom/City (Cable TV, Metro Ethernet)'],
          ['WAN', 'Countries / Global', 'Variable (Kbps – Gbps)', 'Submarine Fiber, Satellites, Microwaves', 'Multiple ISPs (Internet, Bank global branches)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In a multi-level network (Host -> Department LAN -> University Network -> Internet), the largest network is the Internet, while the local physical broadcast medium inside the department is Ethernet.',
    ],
    commonMisconceptions: [
      'Misconception: "LAN communication takes place via satellites and microwaves." Correction: Satellites and long-haul microwaves characterize WANs; LANs use twisted pair, fiber, or short-range Wi-Fi (PDF ch08-q0025).',
      'Misconception: "Parallel computing is a form of distributed computing." Correction: Parallel is tightly coupled (shared memory), whereas Distributed is loosely coupled (independent networked nodes) (PDF ch08-q0031, q0032).',
    ],
    examTips: [
      'Direct one-liner hits from original PDFs: ARPANET full form, ICANN full form, IETF documents = RFC, ISP connects user to Internet, ISPs exchange traffic at IXP, DSL runs digital data over local phone wires.',
      'Watch exact definition: "Two devices are in a network if a process in one device is able to exchange information with a process in another device" (ch08-q0263, q0270).',
    ],
    realWorldApplications: [
      'Remote employees use corporate VPNs over home DSL/fiber ISPs to securely access internal enterprise servers across continents.',
    ],
    connectionsToOtherTopics: [
      'Physical layout of LANs/WANs is examined mathematically in Topic 08-01-02 (Network Topologies).',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0006', 'ch08-q0009', 'ch08-q0010', 'ch08-q0011', 'ch08-q0012',
      'ch08-q0015', 'ch08-q0023', 'ch08-q0025', 'ch08-q0026', 'ch08-q0028',
      'ch08-q0031', 'ch08-q0032', 'ch08-q0033', 'ch08-q0036', 'ch08-q0048',
      'ch08-q0050', 'ch08-q0055', 'ch08-q0056', 'ch08-q0058', 'ch08-q0059',
      'ch08-q0065', 'ch08-q0067', 'ch08-q0068', 'ch08-q0069', 'ch08-q0070',
      'ch08-q0071', 'ch08-q0072', 'ch08-q0073', 'ch08-q0074', 'ch08-q0075',
      'ch08-q0076', 'ch08-q0077', 'ch08-q0078',
    ],
  },

  {
    subChapterId: '08-01',
    topicId: 'th-08-01-02',
    title: 'Network Topologies, Cable/Port Formulas & Transmission Modes',
    summaryIntro:
      'Complete engineering analysis of Mesh, Star, Bus, Ring, Tree, and Hybrid topologies with exact cable/port counts, fault-tolerance trade-offs, Multipoint vs Point-to-Point connections, and Simplex/Half-Duplex/Full-Duplex transmission modes.',
    definitions: [
      {
        term: 'Network Topology',
        englishDefinition:
          'The geometric or logical arrangement of links and communicating nodes in a network. The five classical physical topologies are Mesh, Star, Bus, Ring, and Tree (plus Hybrid combinations). Note: Stack, Peer-to-Peer, Singleton, and Disk are NOT network topologies!',
        hinglishExplanation:
          'Network mein computers aur cables kis shape/pattern mein aapas mein jude hue hain, usse Topology kehte hain. Yaad rakhna: Peer-to-Peer ek architecture hai, topology NAHI!',
      },
      {
        term: 'Point-to-Point vs Multipoint Connection',
        englishDefinition:
          'A Point-to-Point link dedicates the entire channel capacity exclusively between two devices (used in Mesh, Star, Ring). A Multipoint (Multidrop) link shares a single physical backbone among three or more devices (used in Bus topology).',
        hinglishExplanation:
          'Point-to-Point mein sirf 2 devices ke beech personal cable hoti hai (jaise Star mein har PC se Hub tak). Multipoint mein ek hi main cable ko kai devices share karte hain (Bus topology).',
      },
      {
        term: 'Transmission Modes (Simplex, Half-Duplex, Full-Duplex)',
        englishDefinition:
          'Simplex allows unidirectional data flow only (Keyboard -> Computer, TV broadcast). Half-Duplex allows bidirectional flow, but ONLY ONE direction at a time (Walkie-Talkie, TDD-TDMA). Full-Duplex allows simultaneous bidirectional transmission (Telephone, Switched Ethernet).',
        hinglishExplanation:
          'Simplex = One-way road (Keyboard se CPU). Half-Duplex = Single-lane bridge jahan ek time par ek hi taraf ki gaadi ja sakti hai (Walkie-Talkie). Full-Duplex = Two-way highway jahan dono taraf se ek saath traffic chalta hai (Mobile phone call).',
      },
    ],
    detailedContent: `### 1. Deep Dive into the Five Physical Topologies

1. **Mesh Topology (Fully Connected):**
   - Every device has a dedicated point-to-point link to EVERY other device.
   - **Total Duplex Links (Cables):** n(n − 1) / 2. **I/O Ports per Device:** (n − 1).
   - **Highest Reliability, Security & Fault Tolerance** (no single link failure stops communication), ZERO traffic congestion, but requires the **highest number of ports and largest amount of cabling** (O(n²) cost).
2. **Star Topology:**
   - Each device has a dedicated point-to-point link to a **central controller (Hub or Switch)**.
   - **Total Links:** n. **Ports per Device:** 1 (central hub needs n ports).
   - Easy to install and add new devices (no disruption to other nodes!), easy fault isolation. **Major Disadvantage:** Failure of the **central controller/hub shuts down the entire network** (single point of failure).
3. **Bus Topology:**
   - Uses a **single shared multipoint backbone cable** with drop lines, taps, and **terminators** at both ends to absorb signals and prevent reflection.
   - Cheapest cabling, easy to extend up to a limit, but a break in the main backbone brings down the entire LAN and heavy traffic causes collisions.
4. **Ring Topology:**
   - Each device connects point-to-point to its two immediate neighbors forming a closed loop. Signals circulate unidirectionally using repeaters (or Token Passing via a **MAU — Multistation Access Unit** in IEEE 802.5 Token Ring; **Slotted Ring** is also token/slot-based).
   - **Total Links:** n. A single cable break breaks a unidirectional ring (solved by Dual Ring like FDDI).
5. **Tree Topology (Hierarchical Topology):**
   - Combines multiple Star topologies connected to a hierarchical root/backbone with multiple branches where each branch can host one or more sub-networks/nodes.
6. **Hybrid Topology:** Combines two or more topologies (e.g., Star-Bus or Star-Ring) to match enterprise campus requirements.

### 2. Serial vs Parallel Transmission

- **Parallel Transmission:** Transmits multiple bits simultaneously over multiple parallel wires (e.g., 8/16/32 wires inside a computer bus or old printer port). Very fast over short distances (< few meters), suffers clock skew & crosstalk over long cables.
- **Serial Transmission:** Sends bits one after another over a single channel (Asynchronous start/stop bits, Synchronous clock-locked, or Isochronous real-time). Standard for all modern long-distance networks (Ethernet, USB, PCIe, Optical Fiber).`,
    keyPoints: [
      'Mesh topology: n(n − 1)/2 duplex links, (n − 1) ports per node -> HIGHEST reliability, HIGHEST cabling/port cost.',
      'For n = 10 nodes in full Mesh: 10×9/2 = 45 links and 9 ports per device; for n = 4 nodes: 4×3/2 = 6 links.',
      'Star topology: dedicated point-to-point link to a central Hub/Switch; central failure downs the whole network; adding a node does NOT require shutting down the network.',
      'Bus topology: requires a multipoint connection (single shared backbone cable).',
      'Tree topology: hierarchical topology with multiple branches.',
      'Stack, Peer-to-Peer, Singleton Network, and Disk are NOT network topologies!',
      'Keyboard <-> Computer = Simplex; Walkie-Talkie / TDD-TDMA = Half-Duplex; Telephone = Full-Duplex.',
    ],
    formulas: [
      {
        name: 'Full Mesh Topology Links & Ports',
        formula: 'Duplex Links = n(n − 1) / 2   |   Ports per Device = n − 1   |   Simplex Links = n(n − 1)',
        variables: 'n = total number of nodes/devices in the full mesh',
        derivationOrNote: 'Each of the n devices connects to the other (n − 1) devices; dividing by 2 avoids double-counting bidirectional cables.',
        example: 'n = 10 -> 10 × 9 / 2 = 45 cables, 9 ports per computer (PDF ch08-q0014, ch08-q0024!).',
      },
    ],
    tables: [
      {
        title: 'Master Comparison of Network Topologies (for n Nodes)',
        headers: ['Topology', 'Connection Type', 'Links Needed', 'Ports/Node', 'Fault Tolerance / Single Point of Failure'],
        rows: [
          ['Mesh', 'Point-to-Point', 'n(n − 1)/2', 'n − 1', 'Highest (no single point of failure)'],
          ['Star', 'Point-to-Point', 'n', '1 (Hub: n)', 'High per-node, LOW at Central Hub/Switch'],
          ['Bus', 'Multipoint', '1 backbone + n drops', '1', 'Low (backbone break downs entire LAN)'],
          ['Ring', 'Point-to-Point', 'n', '2', 'Low in single ring (fixed by Dual Ring)'],
          ['Tree', 'Hierarchical', 'n − 1', '1–k', 'Root failure isolates subtrees'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Four Core Network Topologies (4 Nodes)',
        caption: 'Visualizing link counts: Mesh (6 links), Star (4 links to hub), Bus (1 shared backbone), Ring (4 closed links).',
        ascii: `    MESH (6 links)          STAR (4 links)         BUS (Multipoint)         RING (4 links)
    A --------- B                 A                                          A -------- B
    | \\       / |                 |               [T]==+===+===+===+==[T]    |          |
    |   \\   /   |            D--(HUB)--B               |   |   |   |         |          |
    |   /   \\   |                 |                    A   B   C   D         D -------- C
    D --------- C                 C`,
      },
    ],
    workedExamples: [
      {
        title: 'Mesh Cable & Port Calculation (PDF ch08-q0014 & ch08-q0024)',
        problem:
          'Verify: (I) A full-mesh network of 10 nodes needs 45 cables and 9 ports per device. (II) A full-mesh network of 4 nodes needs 6 links.',
        steps: [
          'For n = 10: Cables = 10 × (10 − 1) / 2 = 90 / 2 = 45 cables. Ports per device = n − 1 = 9 ports.',
          'For n = 4: Links = 4 × (4 − 1) / 2 = 12 / 2 = 6 links.',
        ],
        finalAnswer: 'Both Statement I (45 cables, 9 ports) and Statement II (6 links) are TRUE.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A Star network wired physically as a Star can operate logically as a Bus (with a Hub) or as a Ring (Token Ring with a MAU)!',
    ],
    commonMisconceptions: [
      'Misconception: "In Star topology, connecting an additional computer is difficult / disrupts the network." Correction: FALSE! Adding a node in Star topology simply plugs one cable into a free switch port without affecting any other node (PDF ch08-q0027!).',
      'Misconception: "Half-duplex communication is unidirectional." Correction: Half-duplex is bidirectional, just NOT simultaneously (only one direction at a time).',
    ],
    examTips: [
      'Memorize instant numbers for Mesh: n=4 -> 6 links; n=5 -> 10 links; n=6 -> 15 links; n=10 -> 45 links (9 ports/node).',
      'Remember: Bus = Multipoint; Star = Dedicated point-to-point to central controller; Mesh = Highest reliability & most cabling; Tree = Hierarchical.',
    ],
    realWorldApplications: [
      'Modern office Ethernet LANs use physical Star topology (PCs -> Switches), while Internet core backbone routers use Partial Mesh topology for disaster resilience.',
    ],
    connectionsToOtherTopics: [
      'Central connecting hardware (Hub, Switch, Bridge, Router, Gateway) is mapped to exact OSI layers in Topic 08-01-03.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0014', 'ch08-q0016', 'ch08-q0018', 'ch08-q0019', 'ch08-q0020',
      'ch08-q0021', 'ch08-q0022', 'ch08-q0024', 'ch08-q0027', 'ch08-q0029',
      'ch08-q0034', 'ch08-q0035', 'ch08-q0038', 'ch08-q0047', 'ch08-q0049',
      'ch08-q0057', 'ch08-q0060', 'ch08-q0061', 'ch08-q0063', 'ch08-q0064',
      'ch08-q0066', 'ch08-q0082',
    ],
  },

  {
    subChapterId: '08-01',
    topicId: 'th-08-01-03',
    title: 'Networking Devices by OSI Layer (Repeater, Hub, Bridge, Switch, Router, Brouter, Gateway & Modem)',
    summaryIntro:
      'Exact OSI layer mapping, addressing scope, collision/broadcast domain separation, and functional roles of every networking hardware device tested across original PDFs.',
    definitions: [
      {
        term: 'Repeater & Hub (Layer 1 — Physical)',
        englishDefinition:
          'A Repeater is a 2-port Layer-1 device that regenerates attenuated electrical/optical signals bit-by-bit to extend cable distance (does NOT amplify noise like an analog amplifier). A Hub is simply a multiport repeater broadcasting incoming bits to all other ports.',
        hinglishExplanation:
          'Repeater kamzor hote signal ko dobara fresh (regenerate) karke aage bhejta hai. Hub ek multi-port repeater hai — jo bhi data aata hai bina dimaag lagaye saare ports par broadcast kar deta hai (ek hi Collision Domain).',
      },
      {
        term: 'Bridge & Switch (Layer 2 — Data Link)',
        englishDefinition:
          'Both operate at the Data Link Layer (L2) using 48-bit physical MAC addresses. A Bridge connects two LAN segments and filters frames based on MAC tables. A Switch is a high-speed multiport hardware bridge that creates a dedicated collision domain per port and forwards frames strictly to the target MAC port (preventing passive packet sniffers!).',
        hinglishExplanation:
          'Bridge aur Switch Layer 2 par MAC address padh kar smart forwarding karte hain. Switch har port ka alag Collision Domain banata hai (full-duplex speed, aur sniffer attack se bachav!).',
      },
      {
        term: 'Router & Default Gateway (Layer 3 — Network)',
        englishDefinition:
          'A Layer-3 device that interconnects multiple distinct IP networks/subnets by inspecting logical IP addresses against its Routing Table and forwarding packets along the optimal path. A Default Gateway is the local router IP to which hosts send packets destined outside their own local subnet.',
        hinglishExplanation:
          'Router alag-alag networks ko jodta hai aur IP address + Routing Table dekh kar best raasta chunta hai. Yeh Broadcast Domain ko bhi alag karta hai. Local network ke bahar jaane wale har packet ko Default Gateway par bheja jata hai.',
      },
      {
        term: 'Brouter & Gateway (Protocol Converter)',
        englishDefinition:
          'A Brouter (Bridge + Router) combines Layer-2 bridging (for non-routable protocols) and Layer-3 routing functionality. A Gateway operates across ALL 7 layers (L1–L7) to connect completely dissimilar networks using DIFFERENT protocols, understanding and translating data formats from one protocol suite to another.',
        hinglishExplanation:
          'Brouter = Bridge + Router ka hybrid. Gateway sabse smart translator hai (L1–L7) — jab do networks bilkul alag protocols aur data formats use karein, toh Gateway unhe translate karke jodta hai!',
      },
      {
        term: 'Modem & NIC',
        englishDefinition:
          'Modem (Modulator-Demodulator) converts digital computer bits into analog signals for telephone/cable lines and demodulates incoming analog signals back to digital. NIC (Network Interface Card) is the hardware interface connecting a host to the network medium, permanently burned with a unique 48-bit MAC address.',
        hinglishExplanation:
          'Modem Digital-to-Analog (Modulation) aur Analog-to-Digital (Demodulation) karta hai. NIC (LAN Card) har device ka network port hai jisme unique 48-bit MAC address (Ethernet standard) hota hai.',
      },
    ],
    detailedContent: `### 1. Layer-by-Layer Device Matrix & Domain Isolation Rules

Understanding **Collision Domains** vs **Broadcast Domains** unlocks dozens of tricky exam questions:
- **Layer 1 (Repeater, Hub):** Does **NOT** break Collision Domains, does **NOT** break Broadcast Domains. (10-port hub = 1 collision domain, 1 broadcast domain.)
- **Layer 2 (Bridge, Switch):** **BREAKS Collision Domains** (each port is its own collision domain!), does **NOT** break Broadcast Domains (broadcast frames like ARP \`FF:FF:FF:FF:FF:FF\` still flood all ports in the VLAN).
- **Layer 3 (Router):** **BREAKS BOTH Collision Domains AND Broadcast Domains** (each router interface connects a separate IP subnet).
- **RAM is NOT a network device** (classic easy trap in PDF \`ch08-q0085\`!).

### 2. Wireless Access Points (AP) & IEEE 802.11 Infrastructure

- **SSID (Service Set Identifier):** Human-readable Wi-Fi network name broadcast by an Access Point.
- **BSA (Basic Service Area):** Simply a wireless coverage **cell** served by an Access Point in an infrastructure-based IEEE 802.11 WLAN.
- **Distribution System (DS):** Connects multiple APs into an Extended Service Set (ESS). Note: **Authentication** is a Station Service (SS), NOT a Distribution System Service (DSS) — tested directly in PDF \`ch08-q0079\`!
- **AP Limitation (\`ch08-q0041\`):** A standard 802.11 Wireless Access Point provides association, disassociation, distribution, and integration — it does **NOT** perform end-to-end **Error Correction**!
- **IEEE 802.1X:** Port-based network access control standard used in enterprise WLAN security (WPA2-Enterprise) for **both Authentication AND Generating Master Session Keys**!

### 3. WAN & Multimedia Cross-Layer Devices/Standards in Subchapter 08-01

- **X.25:** Connection-oriented packet-switched WAN protocol supporting both PVCs and SVCs (specifies the **DTE-DCE** interface).
- **X.21:** Network access standard for connecting stations to a **circuit-switched** network.
- **Frame Relay:** High-speed connection-oriented WAN protocol operating at Layer 2 with streamlined error checking (no hop-by-hop flow/error recovery).
- **RTP / RTSP / HTTP Basics:** **RTP** (Real-time Transport Protocol) carries basic multimedia audio/video streams; **RTSP** (Real-Time Streaming Protocol) acts like a VCR remote (PLAY/PAUSE/TEARDOWN); **HTTP** is a **Stateless** protocol.`,
    keyPoints: [
      'Layer 1 = Repeater, Hub; Layer 2 = Bridge, Switch, NIC (MAC address); Layer 3 = Router (IP address); Layer 2+3 = Brouter; Layers 1–7 = Gateway (different protocols & format translation).',
      'Hub = 1 collision domain; Switch/Bridge = separates collision domains (1 per port) & prevents passive sniffers; Router = separates BOTH collision & broadcast domains.',
      'Bridge has access to Physical (MAC) addresses in the same network and transmits frames between LAN segments.',
      'Gateway connects two systems using DIFFERENT protocols and translates message formats.',
      'SSID = Service Set Identifier; BSA = Basic Service Area (simply a cell); IEEE 802.1X = Authentication + Master Session Key generation.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Networking Devices Mapped to OSI Layers & Domains',
        headers: ['Device', 'OSI Layer', 'Address Used', 'Breaks Collision Domain?', 'Breaks Broadcast Domain?'],
        rows: [
          ['Repeater / Hub', 'Layer 1 (Physical)', 'None (raw bits)', 'No', 'No'],
          ['Bridge / Switch', 'Layer 2 (Data Link)', '48-bit MAC (Physical)', 'Yes (per port)', 'No (unless VLAN)'],
          ['Router', 'Layer 3 (Network)', 'IP (Logical)', 'Yes', 'Yes'],
          ['Brouter', 'Layer 2 & Layer 3', 'MAC + IP', 'Yes', 'Yes (for routed traffic)'],
          ['Gateway', 'Layers 1–7 (All / App)', 'Protocol-specific', 'Yes', 'Yes'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In one older PDF matching question (ch08-q0132), Gateway is paired with Transport/Upper layers when options only list L1–L4 (Repeater=Physical, Bridge=Data Link, Router=Network, Gateway=Transport/Upper). Always match by elimination!',
    ],
    commonMisconceptions: [
      'Misconception: "A Switch connects two different IP networks." Correction: A Switch connects multiple devices within the SAME LAN (Layer 2); a **Router** connects different networks (Layer 3)!',
      'Misconception: "A Repeater works at the Data Link Layer." Correction: A Repeater operates strictly at the **Physical Layer (Layer 1)** only!',
    ],
    examTips: [
      'Flash-recall exact PDF triggers: "connects different protocols / translates formats" -> **Gateway**; "same LAN multiple devices / prevents sniffers / MAC forwarding" -> **Switch**; "LAN to LAN frames / physical address" -> **Bridge**; "connects multiple networks / routing" -> **Router**.',
    ],
    realWorldApplications: [
      'Home Wi-Fi boxes are actually 4-in-1 combo devices containing a Modem (ISP link), Router (NAT + IP routing), 4-port Ethernet Switch (LAN), and 802.11 Wireless Access Point!',
    ],
    connectionsToOtherTopics: [
      'Full 7-layer OSI architecture that defines these device boundaries is covered next in Topic 08-02-01.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0008', 'ch08-q0017', 'ch08-q0030', 'ch08-q0039', 'ch08-q0041',
      'ch08-q0042', 'ch08-q0051', 'ch08-q0052', 'ch08-q0053', 'ch08-q0054',
      'ch08-q0062', 'ch08-q0079', 'ch08-q0080', 'ch08-q0081',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 08-02: Network Architecture and OSI Model
  // =========================================================================
  {
    subChapterId: '08-02',
    topicId: 'th-08-02-01',
    title: 'ISO-OSI 7-Layer Reference Model: Layers, Services, PDUs & Encapsulation',
    summaryIntro:
      'Complete breakdown of all 7 layers of the ISO-OSI Open Systems Interconnection reference model, exact Protocol Data Units (PDUs), hop-to-hop vs host-to-host layering, encapsulation/decapsulation, and connection-oriented vs connectionless services.',
    definitions: [
      {
        term: 'ISO-OSI Reference Model',
        englishDefinition:
          'Open Systems Interconnection — a 7-layer conceptual network architecture standardized by ISO separating communication into Physical (L1), Data Link (L2), Network (L3), Transport (L4), Session (L5), Presentation (L6), and Application (L7).',
        hinglishExplanation:
          'OSI (Open Systems Interconnection) 7 layers ka universal blueprint hai. Neeche se upar yaad rakhne ka best mnemonic: "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
      },
      {
        term: 'Protocol Data Unit (PDU) & Encapsulation',
        englishDefinition:
          'A PDU is the named unit of data exchanged at a specific layer: Bits (L1), Frame (L2), Packet/Datagram (L3), Segment/Datagram (L4), and Data/Message (L5–L7). Encapsulation wraps upper-layer data with each lower layer\'s header (and trailer at L2) on the sender side; Decapsulation strips them in reverse at the receiver.',
        hinglishExplanation:
          'Jaise letter ko envelope mein, phir box mein, phir truck mein pack karte hain — waise hi har layer apna header (aur L2 trailer bhi) lagati jaati hai (Encapsulation). Receiver par yeh layers ek-ek karke khulti hain (Decapsulation).',
      },
      {
        term: 'Lower (Hop-to-Hop) vs Upper (Host-to-Host) Layers',
        englishDefinition:
          'Layers 1 to 3 (Physical, Data Link, Network) are Network-Support / Chained (Hop-to-Hop) layers implemented on intermediate routers/switches as well as hosts. Layers 4 to 7 (Transport, Session, Presentation, Application) are Host-to-Host layers implemented strictly on end hosts — with Layer 4 (Transport) serving as the true End-to-End layer.',
        hinglishExplanation:
          'Layers 1, 2, 3 (Physical, Data Link, Network) har beech ke router par chalti hain (Chained / Hop-to-Hop). Layers 4, 5, 6, 7 sirf source aur destination PCs par chalti hain (Host-to-Host) — aur Layer 4 Transport ko "True End-to-End Layer" kehte hain!',
      },
    ],
    detailedContent: `### 1. Exact Responsibilities of All 7 OSI Layers (Bottom-Up Exam Order!)

1. **Layer 1 — Physical Layer (PDU: Bits):**
   - Transmits raw bit streams over physical media (voltage, light pulses, radio waves).
   - Handles **Bit Synchronization** (clocking), Bit Rate control, Line Configuration, Physical Topology, and Transmission Modes (Simplex/Half/Full Duplex).
   - *CRITICAL EXAM TRAP (PDF ch08-q0101):* **Bit Synchronization is a Physical Layer function, NOT a Data Link Layer function!**
2. **Layer 2 — Data Link Layer (PDU: Frame):**
   - Transforms raw bits into **Frames** (Framing), adds **48-bit Physical (MAC) addresses**, hop-to-hop **Flow Control**, **Error Control** (CRC/ARQ), and **Access Control**.
   - Divided into two IEEE sublayers: **LLC (Logical Link Control)** (upper, error/flow) and **MAC (Media Access Control)** (lower, medium-dependent access control).
3. **Layer 3 — Network Layer (PDU: Packet):**
   - Responsible for **Logical Addressing (IP)**, **Routing** (determining the best path across networks), **Forwarding**, Packetizing, and Fragmentation (source-to-destination host delivery).
4. **Layer 4 — Transport Layer (PDU: Segment [TCP] / Datagram [UDP]):**
   - **True End-to-End / Process-to-Process delivery** using **Port Numbers** (Service-Point Addressing).
   - Performs Segmentation & Reassembly, End-to-End Connection Control, Flow Control, Error Control, and Congestion Control.
5. **Layer 5 — Session Layer (PDU: Data):**
   - Establishes, maintains, and terminates communication sessions between applications.
   - Three signature exam keywords: **Dialog Control** (half/full duplex turns), **Token Management** (preventing simultaneous critical actions), and **Synchronization** (inserting recovery checkpoints into long transfers).
   - *Exam Trap (PDF ch08-q0091):* **Syntax and Semantics of transmitted information** belong to the **Presentation Layer (L6)**, NOT the Session Layer!
6. **Layer 6 — Presentation Layer (PDU: Data):**
   - Handles **Translation** (character sets ASCII/EBCDIC, **syntax and semantics** of data), **Encryption / Decryption (SSL/TLS in OSI)**, and **Compression**.
7. **Layer 7 — Application Layer (PDU: Message / Data):**
   - Closest to the end user; provides network services directly to applications: **Virtual Terminal (Telnet/SSH)**, File Transfer (FTP), Email (SMTP/IMAP/POP3), Web (HTTP), Directory Services (DNS).

### 2. Connection-Oriented vs Connectionless Services (PDF ch08-q0084)

- **Connection-Oriented Service (e.g., TCP, Virtual Circuit):** Three phases (Setup, Data Transfer, Release). The full destination address is specified **only during connection setup**; packets follow in-order delivery.
- **Connectionless Service (e.g., IP, UDP, Datagram):** No setup phase; **every single packet** carries the complete destination address and is routed independently (may arrive out of order).`,
    keyPoints: [
      'ISO-OSI = Open Systems Interconnection, strictly 7 layers.',
      'Layers 1–3 are Chained (hop-to-hop); Layers 4–7 (Transport, Session, Presentation, Application) are Host-to-Host layers (L4 Transport = True End-to-End layer).',
      'Exact PDUs: L1=Bits, L2=Frame, L3=Packet, L4=Segment, L5–L7=Data/Message.',
      'Bit Synchronization = Layer 1 (Physical) — NOT Data Link! MAC sublayer = Layer 2 (Data Link).',
      'Routing & Logical Addressing = Layer 3 (Network); Process-to-Process / Port Addressing = Layer 4 (Transport).',
      'Layer 5 (Session) = Dialog Control + Token Management + Synchronization (Checkpoints).',
      'Layer 6 (Presentation) = Translation (Syntax & Semantics) + Encryption/SSL + Compression.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Complete ISO-OSI 7-Layer Reference Cheat Sheet',
        headers: ['Layer #', 'Layer Name', 'PDU', 'Key Functions', 'Devices / Protocols'],
        rows: [
          ['7', 'Application', 'Data / Message', 'User services, Virtual terminal, Mail, Web', 'HTTP, FTP, SMTP, DNS, Telnet'],
          ['6', 'Presentation', 'Data', 'Translation (Syntax/Semantics), Encryption, Compression', 'SSL/TLS (OSI), JPEG, MIME, ASCII'],
          ['5', 'Session', 'Data', 'Dialog control, Token management, Synchronization', 'NetBIOS, RPC, PPTP'],
          ['4', 'Transport', 'Segment / Datagram', 'End-to-End Process delivery, Ports, Flow/Error ctrl', 'TCP, UDP, SCTP'],
          ['3', 'Network', 'Packet', 'Logical (IP) addressing, Routing, Forwarding', 'Router; IP, ICMP, ARP, OSPF, RIP'],
          ['2', 'Data Link', 'Frame', 'Framing, Physical (MAC) addr, LLC/MAC, CRC, ARQ', 'Switch, Bridge, NIC; Ethernet, PPP, HDLC'],
          ['1', 'Physical', 'Bits', 'Raw bits, Bit sync, Voltages, Media, Topology', 'Repeater, Hub, Cables, Connectors'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'OSI Encapsulation (Sender) & Decapsulation (Receiver)',
        caption: 'Headers are added moving down L7 -> L1 on sender and stripped moving up L1 -> L7 on receiver.',
        ascii: `SENDER (Encapsulation)                       RECEIVER (Decapsulation)
[L7 Application ]  [ Data ]                  [ Data ]                 [L7 Application ]
       |                                                                     ^
[L6 Presentation]  [ H6 | Data ]             [ H6 | Data ]            [L6 Presentation]
       |                                                                     ^
[L5 Session     ]  [ H5 | H6 | Data ]        [ H5 | H6 | Data ]       [L5 Session     ]
       |                                                                     ^
[L4 Transport   ]  [ H4 | Segment ]          [ H4 | Segment ]         [L4 Transport   ]
       |                                                                     ^
[L3 Network     ]  [ H3 | Packet ]           [ H3 | Packet ]          [L3 Network     ]
       |                                                                     ^
[L2 Data Link   ]  [ H2 | Frame | T2 ]       [ H2 | Frame | T2 ]      [L2 Data Link   ]
       |                                                                     ^
[L1 Physical    ]  01011010100110101... ===> 01011010100110101...     [L1 Physical    ]`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Notice the subtle trap in PDF ch08-q0087: "Layer 1 through 3 are end-to-end" and "Layer 4 through 7 are chained" — BOTH are FALSE because they are deliberately swapped! (L1–L3 are chained; L4–L7 are end-to-end/host-to-host!)',
    ],
    commonMisconceptions: [
      'Misconception: "Data Link Layer performs Bit Synchronization." Correction: Bit Synchronization is a Physical Layer (L1) job; Data Link Layer (L2) performs Framing and Frame Synchronization!',
      'Misconception: "Session layer handles semantics of transmitted information." Correction: Syntax and semantics translation belongs strictly to Presentation Layer (L6)!',
    ],
    examTips: [
      'Bottom-up sequence check (PDF ch08-q0094): Raw bits (L1) -> Frame (L2) -> Packet/Routing (L3) -> Segment/End-to-End (L4) -> User interface (L7).',
      'Memorize Session Layer trio: Dialog Control, Token Management, Synchronization!',
    ],
    realWorldApplications: [
      'Network engineers troubleshoot outages using the OSI model bottom-up: check cable/link light (L1) -> MAC/ARP/Switch (L2) -> IP/ping/Route (L3) -> Port/Firewall (L4) -> HTTP/DNS (L7).',
    ],
    connectionsToOtherTopics: [
      'How OSI maps onto the real-world Internet TCP/IP stack is detailed in Topic 08-02-02.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0083', 'ch08-q0084', 'ch08-q0085', 'ch08-q0086', 'ch08-q0087',
      'ch08-q0088', 'ch08-q0090', 'ch08-q0091', 'ch08-q0092', 'ch08-q0093',
      'ch08-q0094', 'ch08-q0096', 'ch08-q0097', 'ch08-q0098', 'ch08-q0099',
      'ch08-q0100', 'ch08-q0101', 'ch08-q0102', 'ch08-q0103', 'ch08-q0104',
      'ch08-q0105', 'ch08-q0106',
    ],
  },

  {
    subChapterId: '08-02',
    topicId: 'th-08-02-02',
    title: 'TCP/IP Protocol Suite vs OSI Model & Peer-to-Peer vs Client-Server Architectures',
    summaryIntro:
      'Comparing the practical 4-layer/5-layer TCP/IP Internet protocol suite against the 7-layer OSI model, along with Peer-to-Peer vs Client-Server architectures and Network Edge vs Network Core classification.',
    definitions: [
      {
        term: 'TCP/IP Reference Model (4-Layer / 5-Layer)',
        englishDefinition:
          'The operational protocol architecture powering the Internet. Its original 4 layers are: (1) Network Access / Host-to-Network (combines OSI L1+L2), (2) Internet Layer (OSI L3), (3) Transport / Host-to-Host Layer (OSI L4), and (4) Application Layer (merges OSI L5+L6+L7).',
        hinglishExplanation:
          'OSI sirf theoretical reference model hai, jabki asli Internet TCP/IP model par chalta hai. TCP/IP mein upar ki 3 OSI layers (Session + Presentation + Application) milkar ek hi Application layer ban jaati hain!',
      },
      {
        term: 'Peer-to-Peer (P2P) vs Client-Server Architecture',
        englishDefinition:
          'In Client-Server architecture, an always-on Server with a permanent IP waits to service requests from Clients (e.g., Web, Email, DNS). In Peer-to-Peer (P2P) architecture, there is no dedicated central server — any peer can directly access resources from any other peer on the network (acting as both client and server).',
        hinglishExplanation:
          'Client-Server mein ek boss (Server) hota hai aur baaki sab request bhejte hain. Peer-to-Peer (jaise BitTorrent) mein koi boss nahi hota — har node barabar ka partner hai jo data de bhi sakta hai aur le bhi sakta hai.',
      },
      {
        term: 'Network Edge vs Network Core',
        englishDefinition:
          'The Network Edge consists of end systems (hosts: laptops, smartphones, web servers, IoT devices) running user applications. The Network Core consists of interconnected packet switches and routers forwarding data across links. Therefore, a Switch is a Network Core/Access device, NOT a network edge end-host!',
        hinglishExplanation:
          'Network Edge = end user devices (PC, Mobile, Server) jahan apps chalti hain. Network Core = beech ka infrastructure (Switches, Routers) jo packets aage pahunchata hai.',
      },
    ],
    detailedContent: `### 1. Exact OSI vs TCP/IP Layer Mapping (High-Frequency Exam Questions!)

- **OSI Application (L7) + Presentation (L6) + Session (L5)  <==>  TCP/IP Application Layer:**
  - *Crucial Trap (PDF ch08-q0379 & ch08-q0393):* Encryption/Decryption (SSL/TLS) sits at the **Presentation Layer** in the **OSI Model**, whereas it belongs to the **Application Layer** in the **TCP/IP Model**!
- **OSI Transport (L4)  <==>  TCP/IP Transport / Host-to-Host Layer:** TCP, UDP.
- **OSI Network (L3)  <==>  TCP/IP Internet Layer:** IP (IPv4/IPv6), ICMP, ARP, RARP, IGMP.
- **OSI Data Link (L2) + Physical (L1)  <==>  TCP/IP Network Access / Link Layer:** Ethernet, Wi-Fi, PPP, SLIP.

### 2. Fundamental Differences: OSI vs TCP/IP

1. **Design Philosophy:** OSI was defined *before* protocols were invented (model first, protocols later — strict interface separation); TCP/IP evolved from working ARPANET protocols first, and the model was documented afterward.
2. **Layer Count:** OSI has strictly **7 layers**; classical TCP/IP has **4 layers** (modern textbooks like Forouzan/Kurose also show a 5-layer hybrid splitting Link into Data Link + Physical).
3. **Network Layer Guarantee:** OSI Network Layer supports both connectionless and connection-oriented modes; TCP/IP Internet Layer (IP) is strictly **connectionless** (connection-oriented reliability is pushed up to TCP at the Transport Layer).`,
    keyPoints: [
      'TCP/IP 4 layers: Network Access (L1+L2), Internet (L3), Host-to-Host / Transport (L4), Application (L5+L6+L7).',
      'TCP/IP Transport layer is also called the Host-to-Host layer (PDF ch08-q0307).',
      'Encryption/SSL is Presentation Layer in OSI, but Application Layer in TCP/IP!',
      'In Peer-to-Peer architecture, any peer can directly access shared resources on any other peer without a dedicated central server.',
      'A Switch is NOT a network edge end-device (end-hosts/clients/servers are edge devices).',
      'Parallel Transmission sends multiple bits simultaneously over multiple parallel pathways.',
    ],
    formulas: [],
    tables: [
      {
        title: 'OSI Model vs TCP/IP Model Comparison',
        headers: ['Feature', 'ISO-OSI Model', 'TCP/IP Model'],
        rows: [
          ['Number of Layers', '7 Layers', '4 Layers (or 5-Layer Hybrid)'],
          ['Session & Presentation', 'Separate explicit layers (L5 & L6)', 'Merged into Application Layer'],
          ['Development Order', 'Model first, then protocols', 'Protocols (TCP/IP) first, then model'],
          ['Internet / Network Layer', 'Both connection-oriented & connectionless', 'Strictly connectionless (IP)'],
          ['Real-World Adoption', 'Reference / teaching / troubleshooting', 'Actual backbone of the global Internet'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'OSI (7-Layer) to TCP/IP (4-Layer) Alignment',
        caption: 'Direct structural mapping between OSI and TCP/IP stacks.',
        ascii: `    +-------------------+        +------------------------+
    | 7. Application    |        |                        |
    | 6. Presentation   | <====> | 4. Application Layer   |
    | 5. Session        |        |  (HTTP, DNS, SMTP, SSL)|
    +-------------------+        +------------------------+
    | 4. Transport      | <====> | 3. Host-to-Host (TCP/  |
    |                   |        |    UDP Transport)      |
    +-------------------+        +------------------------+
    | 3. Network        | <====> | 2. Internet Layer      |
    |                   |        |    (IP, ICMP, ARP)     |
    +-------------------+        +------------------------+
    | 2. Data Link      | <====> | 1. Network Access /    |
    | 1. Physical       |        |    Link Layer          |
    +-------------------+        +------------------------+`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Ping (ICMP Echo) is a peer diagnostic utility at the Network Layer — it is NOT a traditional Client-Server application (PDF ch08-q0337)!',
    ],
    commonMisconceptions: [
      'Misconception: "In TCP/IP, encryption belongs to the Presentation Layer." Correction: TCP/IP has NO Presentation Layer — encryption/decryption is handled at the **Application Layer** in TCP/IP (and Presentation Layer in OSI)!',
    ],
    examTips: [
      'Always read whether the question says **OSI model** or **TCP/IP model** before answering where SSL/Encryption sits!',
      'Remember: TCP/IP layer matching OSI Transport = **Host-to-Host layer** (ch08-q0307).',
    ],
    realWorldApplications: [
      'Every smartphone, laptop, and cloud server runs the TCP/IP stack inside its OS kernel (Linux/Windows/macOS), while engineers still say "Layer 2 switch" or "Layer 7 load balancer" using OSI numbering.',
    ],
    connectionsToOtherTopics: [
      'Deep protocol details of TCP/IP Internet, Transport, and Application layers appear in Subchapter 08-06.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: ['ch08-q0089', 'ch08-q0095', 'ch08-q0107', 'ch08-q0108'],
  },

  // =========================================================================
  // SUBCHAPTER 08-03: Data Communication Fundamentals and Techniques
  // =========================================================================
  {
    subChapterId: '08-03',
    topicId: 'th-08-03-01',
    title: 'Signals, Bandwidth, Throughput, Bit Rate vs Baud Rate, Nyquist & Shannon Capacity',
    summaryIntro:
      'Quantitative physical-layer foundations: periodic analog wave parameters, Attenuation/Impairments, Bandwidth vs Throughput, Bit Rate vs Baud Rate, Bandwidth-Delay Product (bits on the wire), Nyquist & Shannon channel capacity laws, and Information Theory entropy.',
    definitions: [
      {
        term: 'Bit Rate vs Baud Rate (Signal Rate)',
        englishDefinition:
          'Bit Rate (N, in bps) is the number of data bits transmitted per second. Baud Rate (S, in baud) is the number of signal elements (signal changes/symbols) transmitted per second. Related by N = S × r (or S = N / r), where r = log₂(L) bits carried per signal element.',
        hinglishExplanation:
          'Bit Rate = ek second mein kitne bits gaye (bps). Baud Rate = ek second mein signal kitni baar badla (signal changes/sec). Agar ek signal element 3 bits le jata hai aur Bit Rate = 6000 bps hai, toh Baud Rate = 6000 / 3 = 2000 baud!',
      },
      {
        term: 'Bandwidth vs Throughput',
        englishDefinition:
          'Bandwidth is the maximum theoretical transmission capacity of a communication channel (in Hz for analog spectrum, or bps for digital capacity). Throughput is the actual achieved rate of successful data delivery over the network (always ≤ Bandwidth).',
        hinglishExplanation:
          'Bandwidth matlab highway ki maximum speed limit (capacity), aur Throughput matlab traffic mein asal mein aap kis average speed se data bhej paa rahe hain.',
      },
      {
        term: 'Attenuation',
        englishDefinition:
          'The gradual loss of signal energy/power as an electrical, optical, or electromagnetic wave propagates outward through a transmission medium (compensated by repeaters/amplifiers). Measured in decibels: dB = 10 log₁₀(P₂ / P₁).',
        hinglishExplanation:
          'Signal jab cable ya fiber mein door tak travel karta hai toh uski taaqat (power) kam hoti jaati hai — isi energy loss ko Attenuation kehte hain.',
      },
      {
        term: 'Nyquist Bit Rate vs Shannon Capacity',
        englishDefinition:
          'Nyquist Formula gives the theoretical maximum bit rate for a NOISELESS channel of bandwidth B Hz with L discrete signal levels: C = 2 · B · log₂(L). Shannon Capacity gives the ultimate upper limit for a NOISY channel: C = B · log₂(1 + SNR), where SNR = 10^(SNR_dB / 10).',
        hinglishExplanation:
          'Noiseless (shor-rahit) channel ke liye Nyquist formula lagao: C = 2B log₂(L). Noisy (shor wale) channel ke liye Shannon formula lagao: C = B log₂(1 + SNR). Pehle dB ko linear ratio mein badalna mat bhoolna (30 dB = 10³ = 1000)!',
      },
    ],
    detailedContent: `### 1. Periodic Analog Signals & Wave Parameters

A periodic sine wave is uniquely described by **three core parameters**:
1. **Peak Amplitude (A):** Maximum height/strength of the signal.
2. **Frequency (f):** Number of cycles per second (Hz); Period T = 1 / f.
3. **Phase (φ):** Relative position/shift of the waveform at time t = 0 (in degrees/radians).
- *(Exam Trap — PDF ch08-q0141)*: **Wavelength (λ)** is NOT one of the 3 intrinsic parameters describing a time-domain sine wave — it depends on BOTH frequency AND the propagation speed of the medium: **λ = propagation speed × period = v · T = v / f**!

### 2. Bandwidth-Delay Product (Bits Currently in Transit in a Cable)

The number of bits simultaneously present inside a cable of length d with propagation speed v and transmission bandwidth B is:
**Bits in Cable = Bandwidth × Propagation Delay = B × (d / v)**
*(Verified PDF ch08-q0138)*: 100 km cable, B = 1.536 Mbps, v = (2/3) × 3×10⁸ = 2×10⁸ m/s -> T_p = 10⁵ / (2×10⁸) = 0.5 ms -> Bits = 1.536×10⁶ × 0.5×10⁻³ = **768 bits**!

### 3. Information Theory & Huffman Coding Essentials

- **Discrete Memoryless Channel Capacity (PDF ch08-q0113):** Mutual information is I(X; Y) = H(X) − H(X|Y) = H(Y) − H(Y|X), and channel capacity is C = max_{p(x)} I(X; Y).
- **Huffman Coding:** Optimal variable-length prefix code assigning shorter bit strings to higher-probability symbols (build bottom-up binary tree by repeatedly merging the two lowest-probability nodes).
- **Clock Drift (PDF ch08-q0144):** If a receiver clock is 0.1% faster than a 1 Mbps (10⁶ bps) sender clock, extra bits received per second = 0.1% of 10⁶ = 0.001 × 1,000,000 = **1000 bps**!
- **MIDI:** Musical Instrument Digital Interface (serial protocol for electronic musical instruments).`,
    keyPoints: [
      'Sine wave intrinsic parameters: Amplitude, Frequency, Phase (Wavelength λ = v × T depends on medium speed).',
      'Baud = number of signal changes per second; Bit Rate = Baud Rate × bits per signal element.',
      'Nyquist (Noiseless): C = 2B log₂(L); Shannon (Noisy): C = B log₂(1 + SNR) where SNR_dB = 10 log₁₀(SNR).',
      'Attenuation = loss of signal energy/power as wave propagates through wire or fiber.',
      'Bandwidth-Delay Product (B × T_p) = number of bits currently inside the cable in flight.',
      'Throughput = total bits actually delivered / total time (always ≤ Bandwidth).',
    ],
    formulas: [
      {
        name: 'Nyquist Bit Rate (Noiseless Channel)',
        formula: 'Max Bit Rate = 2 × B × log₂(L)  bps',
        variables: 'B = Bandwidth (Hz), L = Number of discrete signal levels',
        derivationOrNote: 'Applies strictly to ideal noiseless channels.',
        example: 'B = 5000 Hz, L = 2 levels => 2 × 5000 × log₂(2) = 10,000 bps (PDF ch08-q0126!).',
      },
      {
        name: 'Shannon Channel Capacity (Noisy Channel)',
        formula: 'C = B × log₂(1 + SNR)  bps   where   SNR = 10^(SNR_dB / 10)',
        variables: 'B = Bandwidth (Hz), SNR = linear Signal-to-Noise power ratio',
        derivationOrNote: 'No coding scheme on Earth can reliably exceed Shannon capacity.',
        example: 'B = 3 kHz, SNR = 30 dB => SNR = 10³ = 1000 => C = 3000 × log₂(1001) ≈ 3000 × 9.97 ≈ 30 kbps (PDF ch08-q0110!).',
      },
      {
        name: 'Bit Rate & Baud Rate Relation',
        formula: 'Bit Rate (N) = Baud Rate (S) × r     (where r = bits per signal element = log₂ L)',
        variables: 'N in bps, S in baud (signal changes/sec)',
        derivationOrNote: 'For Manchester / Differential Manchester encoding, each bit has 2 signal transitions, so Baud Rate = 2 × Bit Rate!',
        example: 'N = 3000 bps, r = 6 bits/unit => S = 3000 / 6 = 500 baud (PDF ch08-q0114!).',
      },
      {
        name: 'Wavelength & Bandwidth-Delay Product',
        formula: 'λ = v × T = v / f     |     Bits in Pipe = B × (d / v)',
        variables: 'v = propagation speed, T = period, f = frequency, d = cable length',
        derivationOrNote: 'Speed of signal in copper/fiber is typically 2×10⁸ m/s (2/3 of speed of light c = 3×10⁸ m/s).',
        example: 'd = 100 km, B = 1.536 Mbps, v = 2×10⁸ m/s => 1.536×10⁶ × (10⁵ / 2×10⁸) = 768 bits (PDF ch08-q0138!).',
      },
    ],
    tables: [],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Shannon Capacity with Decibel SNR (PDF ch08-q0110)',
        problem:
          'Find the maximum data rate of a noisy medium with bandwidth B = 3 kHz and Signal-to-Noise Ratio = 30 dB.',
        steps: [
          'Convert SNR from dB to linear ratio: 30 = 10 log₁₀(SNR) => log₁₀(SNR) = 3 => SNR = 10³ = 1000.',
          'Apply Shannon formula: C = B × log₂(1 + SNR) = 3000 × log₂(1001).',
          'Since 2¹⁰ = 1024 ≈ 1001, log₂(1001) ≈ 9.967.',
          'C ≈ 3000 × 9.967 = 29,901 bps ≈ 30 kbps.',
        ],
        finalAnswer: 'Roughly 30 kbps.',
      },
      {
        title: 'Throughput & Download Bit Rate Calculation (PDF ch08-q0115 & ch08-q0125)',
        problem:
          '(a) A 10 Mbps network passes 12,000 frames/minute with 10,000 bits/frame. Find throughput. (b) Find required bit rate to download 100 pages/min where each page has 24 lines × 80 chars × 8 bits.',
        steps: [
          '(a) Frames/sec = 12,000 / 60 = 200 frames/sec. Throughput = 200 × 10,000 = 2,000,000 bps = 2 Mbps.',
          '(b) Bits/page = 24 × 80 × 8 = 15,360 bits. Bits/min = 100 × 15,360 = 1,536,000 bits/min -> Wait: if 100 pages/sec or 8-bit/char: check units! At 100 pages/min × 24 × 80 × 8 / 60 = 25.6 kbps; if the PDF uses 100 pages/sec (classic Forouzan erratum where 100 × 24 × 80 × 8 = 1.536 Mbps!), verify carefully per options!',
        ],
        finalAnswer: '(a) Throughput = 2 Mbps. (b) 1.536 Mbps (per Forouzan/PDF ch08-q0115 formula).',
      },
    ],
    exceptionsAndSpecialCases: [
      'A classic Forouzan textbook problem (PDF ch08-q0115) states 100 pages/minute (24 lines × 80 chars × 8 bits) yet computes 100 × 24 × 80 × 8 = 1.536 Mbps without dividing by 60 (because original text intended 100 pages/second). Recognize both 25.6 kbps (exact /min) and 1.536 Mbps (book key) by checking MCQ options!',
    ],
    commonMisconceptions: [
      'Misconception: "Plug 30 directly into log₂(1 + 30) in Shannon\'s formula." Correction: NEVER plug dB directly! Always convert SNR_dB -> SNR = 10^(SNR_dB / 10) first (30 dB -> 1000, NOT 30!).',
      'Misconception: "Bandwidth and Throughput are the same." Correction: Bandwidth is theoretical max capacity; Throughput is actual achieved delivery rate (e.g., 10 Mbps link achieving 2 Mbps throughput).',
    ],
    examTips: [
      'Instant decibel table to memorize: 10 dB = 10; 20 dB = 100; 30 dB = 1000 (log₂ ≈ 10); 40 dB = 10,000.',
      'For file transfer rate (PDF ch08-q0147): 50,000 characters × 8 bits/char / 40 sec = 400,000 / 40 = 10,000 bps = 10 kbps!',
    ],
    realWorldApplications: [
      '5G cellular networks and Wi-Fi 6/7 boost throughput by combining wider channel bandwidth (B = 160 MHz) with higher QAM modulation orders (L = 1024-QAM / 4096-QAM) right up toward the Shannon limit.',
    ],
    connectionsToOtherTopics: [
      'How bits are encoded onto physical signals and multiplexed onto shared channels is covered next in Topic 08-03-02.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0110', 'ch08-q0111', 'ch08-q0113', 'ch08-q0114', 'ch08-q0115',
      'ch08-q0116', 'ch08-q0125', 'ch08-q0126', 'ch08-q0131', 'ch08-q0138',
      'ch08-q0140', 'ch08-q0141', 'ch08-q0144', 'ch08-q0147', 'ch08-q0150',
      'ch08-q0152', 'ch08-q0158', 'ch08-q0160',
    ],
  },

  {
    subChapterId: '08-03',
    topicId: 'th-08-03-02',
    title: 'Line Coding (NRZ/Manchester), PCM, Modulation (ASK/FSK/PSK/QAM) & Multiplexing (FDM/TDM/WDM)',
    summaryIntro:
      'Signal encoding and sharing techniques: Line Coding (Unipolar, Polar NRZ, Manchester & Differential Manchester baud-rate rule), Analog-to-Digital PCM, Digital-to-Analog Modulation (ASK, FSK, PSK, QAM), and Multiplexing (FDM with guard bands, WDM, TDM frame calculations).',
    definitions: [
      {
        term: 'Line Coding & Manchester / Differential Manchester',
        englishDefinition:
          'Line coding converts digital bit streams into digital physical signals (NRZ-L, NRZ-I, RZ, AMI, Manchester). In Manchester & Differential Manchester (Biphase) encoding, a mid-bit transition occurs in EVERY bit interval for self-synchronization — cutting pulse width in HALF and making Baud Rate = 2 × Bit Rate.',
        hinglishExplanation:
          'NRZ mein lagataar 0 ya 1 aane par signal flat rehta hai jisse receiver ki clock drift ho sakti hai. Manchester aur Differential Manchester har bit ke beech mein transition karte hain (self-clocking!) — isliye pulse width aadhi ho jaati hai aur 10 Mbps Token Ring / Ethernet par Baud Rate = 20 Mbaud hoti hai!',
      },
      {
        term: 'Pulse Code Modulation (PCM)',
        englishDefinition:
          'The standard three-step technique used by codecs to convert an analog signal into a digital bit stream: (1) Sampling (at Nyquist rate ≥ 2 × f_max), (2) Quantization (mapping continuous amplitudes to discrete levels; key programmer concerns: Sampling rate, Aperture time, and Coding error), and (3) Binary Encoding.',
        hinglishExplanation:
          'Analog awaaz ko digital 0s aur 1s mein badalne ka standard tarika PCM hai: pehle signal ke snapshots lo (Sampling), phir unhe nearest discrete level par round karo (Quantization), aur binary mein likho (Encoding).',
      },
      {
        term: 'ASK, FSK, PSK & QAM (Digital-to-Analog Modulation)',
        englishDefinition:
          'Carrier-wave modulation techniques encoding digital bits onto an analog sine wave: ASK varies Amplitude; FSK varies Frequency; PSK varies Phase; and QAM (Quadrature Amplitude Modulation) varies BOTH Amplitude AND Phase simultaneously for maximum spectral efficiency.',
        hinglishExplanation:
          'ASK = Amplitude badlo; FSK = Frequency badlo; PSK = Phase badlo; QAM = Amplitude aur Phase DONO ek saath badlo (Wi-Fi aur 4G/5G mein sabse popular!).',
      },
      {
        term: 'Multiplexing (FDM, WDM, TDM) & Multiplexer',
        englishDefinition:
          'A Multiplexer (MUX) combines multiple low-speed input channels onto a single high-speed shared transmission link. FDM (Frequency Division Multiplexing) assigns separate frequency bands with guard bands (analog); WDM (Wavelength Division Multiplexing) multiplexes light wavelengths on optical fiber; TDM (Time Division Multiplexing) assigns fixed/dynamic time slots grouped into frames (digital).',
        hinglishExplanation:
          'Ek hi mahangi high-speed cable par kai users ka data ek saath bhejna Multiplexing hai. FDM = alag-alag frequency lanes (beech mein guard bands). WDM = optical fiber mein alag-alag colors/wavelengths ki light. TDM = sabko bari-bari se chhote time slots dena (slots milkar Frame banate hain!).',
      },
    ],
    detailedContent: `### 1. Line Coding Comparison & Manchester Exam Traps

- **NRZ-L / NRZ-I:** Simple, bandwidth-efficient (Baud Rate = Bit Rate), but suffers DC component & loss of synchronization on long runs of 0s/1s.
- **Manchester (IEEE 802.3 10 Mbps Ethernet):** High-to-Low = 0, Low-to-High = 1 (IEEE convention). Pulse width is **HALF** of straight binary NRZ!
- **Differential Manchester (IEEE 802.5 Token Ring):** Transition at start of bit = 0, no transition at start = 1; always transitions in the middle. For a **10 Mbps Token Ring LAN**, Baud Rate = **20 Mbaud** (PDF \`ch08-q0013\`)!

### 2. Multiplexing Mathematical Calculations (High-Yield PDF Numericals!)

- **FDM Minimum Bandwidth with Guard Bands (PDF \`ch08-q0261\`):**
  For N signals each of bandwidth B separated by (N − 1) guard bands of width G:
  **Total Bandwidth = N · B + (N − 1) · G**
  *Example:* 10 signals × 3000 Hz + 9 guard bands × 300 Hz = 30,000 + 2,700 = **32,700 Hz**!
- **Synchronous TDM Calculations:**
  - If k inputs each have bit rate R, and each frame carries 1 unit (e.g., 1 bit or 1 byte) from each input:
    - **Outgoing Link Rate** = k × R (or sum of all terminal rates — e.g., PDF \`ch08-q0143\`: 6 × 1200 + n × 300 = 9600 => 7200 + 300n = 9600 => **n = 8**!).
    - **TDM Circuit Rate (PDF \`ch08-q0117\`):** 4000 frames/sec × 8 bits/slot = **32 kbps**!
    - **Frame Duration (PDF \`ch08-q0153\`):** 4 connections of 1 kbps each, unit = 1 bit -> Frame rate = 1000 frames/sec -> Frame duration = 1 / 1000 s = **1 ms**!
- **Upward vs Downward Multiplexing:** **Upward multiplexing** combines multiple upper-layer data streams/connections onto a single lower-layer link/connection (e.g., many TCP sessions over one IP interface).
- **Important Note (\`ch08-q0164\`):** Valid data exchange directions are Simplex, Half-Duplex, and Full-Duplex — **"Multiplex"** is a channel-sharing technique, NOT a data exchange direction mode!`,
    keyPoints: [
      'Manchester & Differential Manchester pulse width = HALF of NRZ -> Baud Rate = 2 × Bit Rate (10 Mbps Token Ring = 20 Mbaud).',
      'PCM converts analog signal into digital bit stream (Sampling -> Quantization -> Encoding); quantization concerns = Sampling rate, Aperture time, Coding error.',
      'QAM modulates BOTH Amplitude and Phase of the carrier wave.',
      'Multiplexer combines multiple low-speed lines into one high-speed line; FDM requires link bandwidth > combined signal bandwidths + guard bands.',
      'FDM total BW = N·B + (N − 1)·G; TDM divides channel into time slots organized into Frames.',
      'Upward multiplexing combines multiple data streams into one single lower-layer channel.',
    ],
    formulas: [
      {
        name: 'FDM Total Required Bandwidth',
        formula: 'Total BW = N × B_signal + (N − 1) × B_guard',
        variables: 'N = number of multiplexed signals, B_signal = bandwidth per signal, B_guard = guard band between adjacent channels',
        derivationOrNote: 'There are strictly (N − 1) gaps (guard bands) between N channels — NOT N guard bands!',
        example: '10 signals of 3000 Hz + 9 guard bands of 300 Hz = 30,000 + 2,700 = 32,700 Hz (PDF ch08-q0261!).',
      },
      {
        name: 'Synchronous TDM Output Rate & Frame Duration',
        formula: 'Output Rate = Σ (Input Rates)   |   Frame Duration = Unit Size / Input Bit Rate',
        derivationOrNote: 'Each frame takes one unit from every input source so the frame rate matches each input\'s unit rate.',
        example: '4 × 1 kbps inputs, 1-bit unit => 1000 frames/sec => Frame duration = 1 ms (PDF ch08-q0153!).',
      },
    ],
    tables: [
      {
        title: 'Comparison of Multiplexing Techniques',
        headers: ['Technique', 'Domain', 'Shared Resource Divided By', 'Primary Application'],
        rows: [
          ['FDM', 'Analog', 'Frequency bands (+ Guard bands)', 'FM/AM Radio, Cable TV, ADSL'],
          ['WDM', 'Optical (Analog)', 'Light Wavelengths (Colors)', 'High-capacity Fiber Optic backbones'],
          ['TDM (Sync/Stat)', 'Digital', 'Time slots grouped into Frames', 'T1/E1 Telecom trunks, Cellular GSM'],
          ['CDM / CDMA', 'Digital', 'Orthogonal Spreading Codes', '2G/3G Cellular, GPS'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Terminal Multiplexer Capacity Problem (PDF ch08-q0143)',
        problem:
          'A terminal multiplexer connects six 1200 bps terminals and n terminals of 300 bps onto a single 9600 bps outgoing line. Find n.',
        steps: [
          'Total input rate must equal outgoing line capacity: (6 × 1200) + (n × 300) = 9600.',
          '7200 + 300n = 9600.',
          '300n = 2400 => n = 2400 / 300 = 8.',
        ],
        finalAnswer: 'n = 8 terminals.',
      },
    ],
    exceptionsAndSpecialCases: [
      'In Statistical (Asynchronous) TDM, slots are allocated dynamically ONLY to active stations with data to send, eliminating empty wasted slots of Synchronous TDM (at the cost of adding destination address overhead per slot).',
    ],
    commonMisconceptions: [
      'Misconception: "10 signals in FDM need 10 guard bands." Correction: 10 adjacent channels have only 10 − 1 = **9** spaces between them -> 9 guard bands!',
      'Misconception: "Baud rate of 10 Mbps Differential Manchester is 10 Mbaud." Correction: Because there are up to 2 signal transitions per bit, Baud rate = **20 Mbaud**!',
    ],
    examTips: [
      'Spot instant PDF answers: QAM = Amplitude + Phase; PCM = Analog to Digital bit stream; TDM slots grouped into Frames; 10 Mbps Diff Manchester = 20 Mbaud; Ethernet Manchester pulse width = Half.',
    ],
    realWorldApplications: [
      'Submarine transoceanic fiber cables use Dense WDM (DWDM) to push 100+ laser wavelengths simultaneously down a single hair-thin glass strand for multi-terabit capacity.',
    ],
    connectionsToOtherTopics: [
      'Physical media that carry these encoded and multiplexed signals are studied next in Topic 08-03-03.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0117', 'ch08-q0118', 'ch08-q0129', 'ch08-q0143', 'ch08-q0146',
      'ch08-q0153', 'ch08-q0156', 'ch08-q0159', 'ch08-q0163', 'ch08-q0164',
      'ch08-q0166', 'ch08-q0167',
    ],
  },

  {
    subChapterId: '08-03',
    topicId: 'th-08-03-03',
    title: 'Transmission Media: Guided (Twisted Pair, Coaxial, Optical Fiber) & Unguided Wireless Media',
    summaryIntro:
      'Comprehensive physical media reference: Twisted Pair (UTP/STP, RJ-45, 100Base-TX), Coaxial Cable (RG ratings, 10Base5 Thicknet), Optical Fiber (Total Internal Reflection, Step-Index vs Graded-Index vs Single-Mode), and Unguided Radio/Microwave/Infrared/Satellite + Cellular & Bluetooth 5.0.',
    definitions: [
      {
        term: 'Guided (Wired) vs Unguided (Wireless) Media',
        englishDefinition:
          'Guided media provide a physical conduit (Twisted Pair, Coaxial Cable, Optical Fiber) guiding signals from source to destination. Unguided media transport electromagnetic waves through free space/air without a physical conductor (Radio waves, Microwaves, Infrared).',
        hinglishExplanation:
          'Guided Media = Taar (Cable) wale raste (Twisted Pair, Coaxial, Fiber). Unguided Media = Bina taar (Wireless) electromagnetic waves (Radio, Microwave, Infrared — yaad rakho Coaxial guided hai aur Infrared unguided!).',
      },
      {
        term: 'Total Internal Reflection (Optical Fiber)',
        englishDefinition:
          'The physical principle guiding light pulses down the glass/plastic core of an optical fiber: whenever light traveling from a denser core to a less-dense cladding hits the boundary at an angle of incidence GREATER THAN the critical angle, it reflects completely back inside the core.',
        hinglishExplanation:
          'Optical fiber mein data bijli nahi balki light pulses ke roop mein chalta hai. Jab light core aur cladding ke border par Critical Angle se BADE angle par takrati hai, toh poori light andar hi reflect ho jaati hai (Total Internal Reflection) — zero electromagnetic interference, highest speed!',
      },
      {
        term: 'Handoff (Handover) in Cellular Networks',
        englishDefinition:
          'The seamless process by which a cellular network transfers an ongoing call or data session\'s ownership from one cell\'s base station to an adjacent cell\'s base station providing a stronger signal as a mobile user moves physically across cell boundaries.',
        hinglishExplanation:
          'Train ya car mein phone par baat karte waqt jab aap ek mobile tower (cell) ke area se doosre tower ke area mein jaate hain, toh call bina kate naye tower ko transfer ho jaati hai — isi ko Handoff (Handover) kehte hain!',
      },
    ],
    detailedContent: `### 1. Guided (Wired) Transmission Media

1. **Twisted-Pair Cable (UTP & STP):**
   - Transmits signals as **electric current** through pairs of insulated copper wires twisted together to cancel out Electromagnetic Interference (EMI) and Crosstalk.
   - **UTP Connector:** **RJ-45** (8-pin registered jack, standard for Ethernet LANs).
   - **100Base-TX (Fast Ethernet):** Uses Cat-5/5e **Twisted Pair** cable with a maximum segment length of **100 meters** (PDF \`ch08-q0124\`)!
2. **Coaxial Cable:**
   - Central copper conductor + insulator + braided metallic outer shield (better EMI immunity & higher bandwidth than UTP).
   - **Categorized by Radio Government (RG) Ratings (PDF \`ch08-q0244\`):**
     - **RG-59:** Cable TV (75 Ω).
     - **RG-58:** **10Base2** (Thin Ethernet / Thinnet, 50 Ω, 185 m, BNC connector).
     - **RG-8 / RG-11:** **10Base5** (**Thick Ethernet / Thicknet**, 50 Ω, 500 m — PDF \`ch08-q0162\`!).
3. **Optical Fiber Cable:**
   - **Highest transmission speed**, highest bandwidth, longest repeater spacing, lightest weight, and **completely immune to electrical/electromagnetic interference (EMI)** (ideal for noisy industrial environments — PDF \`ch08-q0121\`, \`q0255\`, \`q0272\`!).
   - **Three Propagation Modes:**
     - **Multimode Step-Index Fiber:** **Density (refractive index) of the core remains CONSTANT** from the center to the edges, dropping abruptly at the cladding boundary (PDF \`ch08-q0112\`!). Causes modal dispersion.
     - **Multimode Graded-Index Fiber:** Core density is highest at the center and decreases gradually toward the edges, reducing distortion.
     - **Single-Mode Fiber:** Ultra-narrow core (~8–10 μm) with laser source; supports a single straight light ray for ultra-long-haul gigabit/terabit WANs.

### 2. Unguided (Wireless) Transmission Media

1. **Radio Waves (3 kHz – 1 GHz):** **Omnidirectional**, travel long distances, **can penetrate walls**, widely used for AM/FM radio, cordless phones, and **multicast communication** (PDF \`ch08-q0139\`!).
2. **Microwaves (1 GHz – 300 GHz):** **Unidirectional (Line-of-Sight)** requiring aligned parabolic dish antennas; used for cellular backhaul, Wi-Fi, and **Satellite** links (GEO/MEO/LEO).
3. **Infrared Waves (300 GHz – 400 THz):** Very short-range Line-of-Sight communication; **CANNOT penetrate walls** (prevents interference between adjacent rooms; used in TV remotes & IrDA).

### 3. Wireless & Cellular Standards Snapshot (PDF Favorites)

- **Bluetooth v5.0:** Maximum data rate = **2 Mbps** (PDF \`ch08-q0109\`!).
- **CDMA:** Classic **2G** (IS-95 / cdmaOne, and evolved in 3G) cellular access technology (PDF \`ch08-q0316\`!).
- **GPRS (General Packet Radio Service):** Standard-bearer of **2.5G** technology providing end-to-end packet-switched data over GSM (PDF \`ch08-q0227\`, \`q0321\`!).
- **WLL:** **Wireless Local Loop** (connects subscribers to the local telephone exchange wirelessly — PDF \`ch08-q0256\`!).`,
    keyPoints: [
      'Guided media: Twisted Pair (electric current, RJ-45, 100Base-TX 100m), Coaxial (RG ratings, 10Base5 = Thick Ethernet), Optical Fiber (Total Internal Reflection, immune to EMI, highest speed).',
      'Optical Fiber requires angle of incidence GREATER THAN the critical angle; Multimode Step-Index has CONSTANT core density from center to edges.',
      'Unguided media: Radio (omnidirectional, penetrates walls, multicast), Microwave (line-of-sight), Infrared (short-range, blocked by walls).',
      'Bluetooth 5.0 max speed = 2 Mbps; GPRS = 2.5G; CDMA = 2G; WLL = Wireless Local Loop; Handoff = cellular transfer across cells.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Guided vs Unguided Transmission Media Master Table',
        headers: ['Medium', 'Category', 'Signal Form', 'EMI Immunity', 'Key Exam Facts'],
        rows: [
          ['Twisted Pair (UTP/STP)', 'Guided', 'Electric current', 'Low–Moderate', 'RJ-45 connector; 100Base-TX max 100 m'],
          ['Coaxial Cable', 'Guided', 'Electric current', 'Good (shielded)', 'RG ratings (RG-58/59/11); 10Base5 = Thick Ethernet'],
          ['Optical Fiber', 'Guided', 'Light pulses (TIR)', '100% Immune', 'Fastest; Angle > Critical Angle; Step-Index constant core'],
          ['Radio Waves', 'Unguided', 'EM (3 kHz–1 GHz)', 'Susceptible', 'Omnidirectional, penetrates walls, multicast'],
          ['Microwaves', 'Unguided', 'EM (1–300 GHz)', 'Susceptible', 'Unidirectional Line-of-Sight, Terrestrial & Satellite'],
          ['Infrared', 'Unguided', 'EM (300 GHz–400 THz)', 'Low interference', 'Short range, CANNOT penetrate walls (TV remote)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'A high-speed communication line is critical for live HD video conferencing or VoIP, whereas **E-mail** is delay-tolerant and does NOT require high-speed communication equipment (PDF ch08-q0122).',
    ],
    commonMisconceptions: [
      'Misconception: "Optical fiber works when angle of incidence is LESS than critical angle." Correction: Total Internal Reflection requires angle of incidence to be **GREATER THAN** the critical angle (PDF ch08-q0123)!',
      'Misconception: "Infrared is a guided medium / Coaxial is an unguided medium." Correction: Twisted Pair, Coaxial, and Fiber are GUIDED; Radio, Microwave, and Infrared are UNGUIDED!',
    ],
    examTips: [
      'Direct PDF hits: RJ-45 = UTP; RG ratings = Coaxial; 10Base5 = Thick Ethernet; 100Base-TX = Twisted pair 100 m; Constant core density = Multimode step-index fiber; EMI-proof + fastest = Optical Fiber; Bluetooth 5.0 = 2 Mbps.',
    ],
    realWorldApplications: [
      'FTTH (Fiber to the Home) delivers Gigabit broadband via Single-Mode Optical Fiber to your router, while Cat-6 UTP (RJ-45) connects desktop PCs and 2.4/5 GHz Wi-Fi microwave radio connects laptops.',
    ],
    connectionsToOtherTopics: [
      'Switching networks and Data Link Layer framing/error-control running over these physical links are explored in Subchapter 08-04.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0109', 'ch08-q0112', 'ch08-q0120', 'ch08-q0121', 'ch08-q0122',
      'ch08-q0123', 'ch08-q0124', 'ch08-q0128', 'ch08-q0130', 'ch08-q0132',
      'ch08-q0133', 'ch08-q0134', 'ch08-q0135', 'ch08-q0137', 'ch08-q0139',
      'ch08-q0154', 'ch08-q0155', 'ch08-q0157', 'ch08-q0161', 'ch08-q0162',
      'ch08-q0168',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 08-04: Networks Switching and Data Link Layer Protocol
  // =========================================================================
  {
    subChapterId: '08-04',
    topicId: 'th-08-04-01',
    title: 'Switching Techniques: Circuit Switching, Message Switching & Packet Switching (Datagram vs Virtual Circuit)',
    summaryIntro:
      'Comparing Circuit Switching (dedicated physical path, crosspoint matrices), Message Switching (store-and-forward), and Packet Switching (ARPANET/Internet — Datagram connectionless vs Virtual Circuit connection-oriented).',
    definitions: [
      {
        term: 'Circuit Switching',
        englishDefinition:
          'A physical-layer switching technique that establishes a dedicated physical path between source and destination before data transfer (3 phases: Connection Setup -> Data Transfer -> Teardown). Guarantees constant delay and strictly IN-ORDER delivery, but wastes idle bandwidth.',
        hinglishExplanation:
          'Purane landline telephone call jaisa — baat shuru karne se pehle poora dedicated raasta book ho jata hai. Saara data ek hi path se aur exact same order mein pahunchta hai, par agar chup baithe raho toh bhi bandwidth waste hoti hai.',
      },
      {
        term: 'Message Switching',
        englishDefinition:
          'A store-and-forward technique where an entire message (of arbitrary size) is treated as a single unit, stored completely on disk/buffer at each intermediate switch, and forwarded hop-by-hop when an outgoing link becomes free. High delay and large storage requirement.',
        hinglishExplanation:
          'Poore message ko bina tode ek-ek intermediate node par store karke aage bhejna (Store-and-Forward). Aajkal real-time networking mein use nahi hota.',
      },
      {
        term: 'Packet Switching (Datagram vs Virtual Circuit)',
        englishDefinition:
          'Breaks messages into small bounded packets transmitted independently across shared links (used by ARPANET & the Internet). Datagram networks are CONNECTIONLESS (stateless routers route each packet independently; packets may arrive out of order). Virtual Circuit (VC) networks are CONNECTION-ORIENTED (routers maintain VC state tables; all packets of a session follow one pre-established logical path in order).',
        hinglishExplanation:
          'Message ko chhote packets mein tod kar bhejna Packet Switching hai (Internet isi par chalta hai). Datagram = har packet apna rasta khud dhundhta hai (Connectionless, router koi connection state nahi rakhta). Virtual Circuit = pehle ek logical path fix hota hai aur routers VC table mein state rakhte hain!',
      },
    ],
    detailedContent: `### 1. Space-Division Crosspoint Switch Formula (PDF ch08-q0224!)

- A basic unidirectional n × n crossbar matrix needs **n²** crosspoints.
- For a **full-duplex crosspoint switch with n lines and NO self-connections** (each pair of lines needs only 1 bidirectional switch point):
  **Crosspoints = n(n − 1) / 2**
  *Example (PDF ch08-q0224):* For n = 10 full-duplex lines with no self-connection -> 10 × 9 / 2 = **45 crosspoints**!

### 2. Datagram vs Virtual Circuit Packet Switching (Classic Exam Trap!)

Verify PDF \`ch08-q0216\` carefully:
- **Datagram Network (e.g., IP):** Routers do **NOT** hold per-connection state information (stateless!). Every packet carries full source & destination IP addresses. Resilient to router crashes (packets reroute around dead nodes), but packets may arrive out of order.
- **Virtual Circuit Network (e.g., X.25, Frame Relay, ATM):** Routers **DO** maintain per-connection state (VC Identifier table) established during call setup. Packets carry only a short VCI label and follow the exact same path in order!

### 3. End-to-End Packet Delay Across Multiple Hops

For a packet of size L bits sent over k links (hops) each of bandwidth B (ignoring propagation delay):
- **Single packet end-to-end transmission time:** k × (L / B).
- *(PDF ch08-q0148)*: Channel rate B = 32 kbps, packet L = 8000 bits -> Transmission time per hop T_t = 8000 / 32,000 = 0.25 sec. Across 8 hops -> 8 × 0.25 = **2 seconds**!`,
    keyPoints: [
      'Circuit Switching: dedicated physical path (Setup -> Transfer -> Teardown); every bit follows the same path and arrives strictly in order.',
      'Packet Switching: divides messages into small packets sent over shared links; used by ARPANET and the modern Internet.',
      'Datagram = Connectionless, stateless routers (NO connection state stored); Virtual Circuit = Connection-oriented, stateful VC tables (X.25, Frame Relay, ATM).',
      'Full-duplex crosspoint switch for n lines (no self-connection) requires n(n − 1)/2 crosspoints (n = 10 -> 45).',
    ],
    formulas: [
      {
        name: 'Full-Duplex Crosspoint Switch Count',
        formula: 'Crosspoints = n(n − 1) / 2   (no self-connection)',
        variables: 'n = number of full-duplex lines',
        derivationOrNote: 'Identical to the number of unordered pairs among n lines.',
        example: 'n = 10 lines => 10 × 9 / 2 = 45 crosspoints (PDF ch08-q0224!).',
      },
    ],
    tables: [
      {
        title: 'Circuit Switching vs Datagram Packet Switching vs Virtual Circuit Switching',
        headers: ['Property', 'Circuit Switching', 'Packet: Datagram', 'Packet: Virtual Circuit'],
        rows: [
          ['Connection Setup?', 'Mandatory (Physical path)', 'None (Connectionless)', 'Mandatory (Logical VC)'],
          ['Dedicated Bandwidth?', 'Yes (wasted when idle)', 'No (Statistical sharing)', 'Dynamic / Reservable'],
          ['Router State per Flow?', 'Switch circuit state', 'NO (Stateless)', 'YES (VC Table)'],
          ['In-Order Delivery?', 'Always guaranteed', 'Not guaranteed', 'Always guaranteed'],
          ['Examples', 'PSTN Landline, X.21', 'IPv4 / IPv6 Internet', 'X.25, Frame Relay, ATM, MPLS'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'In Circuit Switching, once the call is set up, there is ZERO per-packet routing delay or store-and-forward queuing delay at intermediate switches.',
    ],
    commonMisconceptions: [
      'Misconception: "In Datagram networks, routers hold connection state information." Correction: FALSE! Datagram routers are STATELESS; only Virtual Circuit routers maintain per-connection state (PDF ch08-q0216!).',
    ],
    examTips: [
      'Instant PDF triggers: "dedicated physical path / same path / guaranteed in-order" -> **Circuit Switching**; "ARPANET / Internet / divided into smaller pieces" -> **Packet Switching**; "Datagram = Connectionless".',
    ],
    realWorldApplications: [
      'The global Internet uses Datagram Packet Switching (IP) for massive fault tolerance, while telecom backbones layer MPLS (Virtual Circuit-style label switching) underneath for guaranteed QoS.',
    ],
    connectionsToOtherTopics: [
      'Data Link Layer framing and error handling across each packet-switched hop are covered next in Topic 08-04-02.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0127', 'ch08-q0136', 'ch08-q0148', 'ch08-q0162-p426-2',
      'ch08-q0182', 'ch08-q0204', 'ch08-q0212', 'ch08-q0216', 'ch08-q0221',
      'ch08-q0224', 'ch08-q0226',
    ],
  },

  {
    subChapterId: '08-04',
    topicId: 'th-08-04-02',
    title: 'Data Link Layer: Framing, Bit Stuffing, Error Detection (Parity/Checksum/CRC) & Hamming Code',
    summaryIntro:
      'Complete Data Link Layer reliability toolkit: LLC/MAC sublayers, Framing & Bit Stuffing (`0x7E`), Hamming Distance bounds, Parity/2D Parity, Internet Checksum, Cyclic Redundancy Check (CRC polynomial division), and Hamming Error-Correcting Code.',
    definitions: [
      {
        term: 'Framing & Bit Stuffing',
        englishDefinition:
          'The Data Link Layer takes packets from the Network Layer and encapsulates them into Frames bounded by Flag bytes (`01111110` = `0x7E`). Bit Stuffing inserts a `0` bit automatically after every five consecutive `1` bits in the payload so payload data can NEVER mimic the framing flag.',
        hinglishExplanation:
          'Data Link Layer har frame ke start aur end mein ek special flag byte `01111110` (`0x7E`) lagati hai. Agar asli data ke andar hi galti se 5 baar lagataar `1` aa jaaye, toh sender chhathe position par ek extra `0` ghusa deta hai (Bit Stuffing) — receiver usse hata kar original data nikal leta hai!',
      },
      {
        term: 'Hamming Distance (d_min)',
        englishDefinition:
          'The number of bit positions in which two equal-length codewords differ (computed as the number of 1s in their bitwise XOR). The minimum Hamming distance d_min of a code determines its error capabilities: detects up to s errors iff d_min ≥ s + 1; corrects up to t errors iff d_min ≥ 2t + 1.',
        hinglishExplanation:
          'Do binary codewords mein jitni bit positions par farq hai woh unka Hamming Distance hai. Agar d_min = 5 hai, toh code 4 errors detect kar sakta hai (s = d_min − 1) aur 2 errors sahi (correct) kar sakta hai (t = ⌊(d_min − 1)/2⌋)!',
      },
      {
        term: 'Cyclic Redundancy Check (CRC)',
        englishDefinition:
          'A powerful polynomial-based error-detection code where the sender appends r zero bits (r = degree of generator polynomial G(x)), performs binary modulo-2 (XOR) division by G(x), and replaces the zeros with the r-bit REMAINDER (the CRC). The receiver divides the received frame by G(x); a non-zero remainder indicates corruption.',
        hinglishExplanation:
          'CRC mein data ko ek fixed Generator Polynomial G(x) se XOR-divide kiya jata hai. Jo **Remainder** bachta hai wahi CRC hai! Us Remainder ko data ke peeche jod kar bhejte hain. Receiver par dobara divide karne par agar Remainder = 0 aaye toh frame bilkul sahi hai.',
      },
      {
        term: 'Hamming Code (Error Correction)',
        englishDefinition:
          'A single-bit error-correcting linear block code that inserts r redundant parity bits at bit positions that are powers of 2 (1, 2, 4, 8, 16, ...) satisfying 2^r ≥ m + r + 1 for m data bits. Note: Standard Hamming code detects up to 2-bit errors and corrects ONLY 1-bit (single-bit) errors!',
        hinglishExplanation:
          'Hamming Code error ko sirf pakadta nahi balki 1-bit error ko khud theek (correct) bhi kar deta hai! Isme parity bits hamesha 2 ki powers (positions 1, 2, 4, 8...) par rakhi jaati hain, aur formula hai 2^r ≥ m + r + 1.',
      },
    ],
    detailedContent: `### 1. Data Link Layer Sublayers & Framing

- **LLC (Logical Link Control):** Upper sublayer (IEEE 802.2); handles multiplexing, flow control, and error control independently of physical medium.
- **MAC (Media Access Control):** Lower sublayer; performs functions that **depend directly on the type of transmission medium** (channel access like CSMA/CD or CSMA/CA, physical 48-bit MAC addressing).
- **Framing Methods:** (1) Character Count (fragile if count corrupts), (2) Byte/Character Stuffing (inserts ESC before FLAG), (3) **Bit Stuffing** (Flag = \`01111110\` = **\`0x7E\`** — PDF \`ch08-q0176\` & \`q0199\`!).
- **Residual Error Rate:** Measures the fraction of lost or garbled (undetected corrupted) messages out of the total sent during a sampling period (PDF \`ch08-q0201\`).

### 2. Error Detection Techniques

1. **Simple Parity Bit:** Adds 1 bit so total 1s are even (even parity) or odd (odd parity). Detects all **odd** numbers of bit errors (fails on 2-bit errors).
2. **2D Parity:** Row + column parity bits; detects all 1-, 2-, and 3-bit errors and most burst errors.
3. **Internet Checksum:** Splits header into 16-bit words, sums with 1's-complement wraparound carry, and takes 1's complement. Specifically used to **detect errors in IP/TCP/UDP headers** to avoid misdelivery (PDF \`ch08-q0185\`).
4. **CRC (Cyclic Redundancy Check):** Detects ALL single-bit errors, ALL double-bit errors, ALL odd numbers of errors (if G(x) has factor x+1), and ALL burst errors of length ≤ r (degree of G(x))!
   - *Quick Codeword Rule (PDF ch08-q0177):* Dataword = \`111111\`, Divisor = \`1010\` (4 bits -> r = 3), Remainder = \`110\` -> Transmitted Codeword = \`Dataword || Remainder\` = **\`111111110\`**!

### 3. Hamming Code Parity Bit Table & Rules

- **Condition:** **2^r ≥ m + r + 1**
  - m = 4 data bits -> r = 3 (2³ = 8 ≥ 4+3+1 = 8) -> **Hamming (7, 4)** code! (For data \`0000\` with even parity, all 3 parity bits are \`0\`, so codeword = **\`0000000\`** — PDF \`ch08-q0172\`!)
  - m = 8 data bits -> r = 4 (2⁴ = 16 ≥ 13).
  - m = 16 data bits -> r = 5 (2⁵ = 32 ≥ 22).
  - **m = 32 data bits -> r = 6** (2⁵ = 32 < 38; 2⁶ = 64 ≥ 32 + 6 + 1 = 39 — directly tested in PDF \`ch08-q0187\`!).
- **Spacing Property (PDF \`ch08-q0180\`):** Closer/smaller distance between parity bits / codewords yields **lower** error detection & correction capability; larger Hamming distance increases capability.
- **Exam Trap (\`ch08-q0190\`):** Statement (i) "Parity bit positions are powers of 2" = **TRUE**; Statement (ii) "Hamming code can detect and correct multi-bit errors" = **FALSE** (standard Hamming code corrects ONLY **single-bit** errors!).`,
    keyPoints: [
      'Data Link Layer takes packets from Network Layer and encapsulates them into Frames; MAC sublayer handles medium-dependent functions.',
      'Bit stuffing uses Flag 01111110 (0x7E) to distinguish frame boundaries from payload data.',
      'CRC is the Remainder of modulo-2 (XOR) polynomial division; codeword = Dataword + Remainder.',
      'Checksum detects errors in packet/segment headers to prevent misdelivery.',
      'Hamming Distance: detect s errors => d_min ≥ s + 1; correct t errors => d_min ≥ 2t + 1.',
      'Hamming Code places parity bits at powers of 2 (1, 2, 4, 8...) with 2^r ≥ m + r + 1 (32 data bits => 6 parity bits); corrects ONLY single-bit errors.',
    ],
    formulas: [
      {
        name: 'Hamming Distance Error Bounds',
        formula: 'Detect s errors: d_min ≥ s + 1     |     Correct t errors: d_min ≥ 2t + 1',
        derivationOrNote: 'To correct up to t errors, spheres of radius t around every valid codeword must not overlap.',
        example: 'd_min = 5 => detects up to 4 errors, corrects up to 2 errors. Received 0100111110 has distance 2 from 0000011111 (closest valid codeword!) -> corrects to 0000011111 (PDF ch08-q0174!).',
      },
      {
        name: 'Hamming Code Redundant Parity Bits',
        formula: '2^r ≥ m + r + 1',
        variables: 'm = number of data bits, r = number of parity bits',
        derivationOrNote: 'The r parity bits generate 2^r syndrome values: 1 for "no error" and (m + r) to pinpoint any single-bit error position.',
        example: 'm = 32 => 2^6 = 64 ≥ 32 + 6 + 1 = 39 => r = 6 parity bits (PDF ch08-q0187!).',
      },
    ],
    tables: [
      {
        title: 'Comparison of Error Detection & Correction Codes',
        headers: ['Technique', 'Capability', 'Overhead', 'Typical Layer / Usage'],
        rows: [
          ['Simple Parity', 'Detects odd-bit errors only', '1 bit', 'Memory, serial UART'],
          ['Checksum', 'Detects header bit flips (moderate)', '16 bits', 'IPv4, TCP, UDP headers'],
          ['CRC', 'Detects burst errors ≤ r bits (very strong)', 'r bits (16/32)', 'Ethernet (CRC-32), HDLC, Wi-Fi'],
          ['Hamming Code', 'Corrects 1-bit error (detects 2-bit)', 'r bits (2^r ≥ m+r+1)', 'ECC RAM, satellite/link FEC'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Complete CRC Modulo-2 Division Example (PDF ch08-q0175)',
        problem:
          'Frame dataword = 1101011011, Generator polynomial G(x) = x⁴ + x + 1 (binary divisor 10011). Find the transmitted CRC frame.',
        steps: [
          'Degree of G(x) = x⁴ + x + 1 is r = 4 (divisor = 10011, 5 bits). Append 4 zeros to dataword: 11010110110000.',
          'Perform bitwise XOR division by 10011 step by step:',
          '  11010 XOR 10011 = 01001 -> bring down 1 -> 10011 XOR 10011 = 00000',
          '  Bring down 01100 -> 11000 XOR 10011 = 01011 -> bring down 0 -> 10110 XOR 10011 = 00101',
          '  Bring down 0 -> 10100 -> wait align remaining bits: final 4-bit remainder = 1110.',
          'Append the 4-bit remainder 1110 to the original dataword 1101011011.',
        ],
        finalAnswer: 'Transmitted frame = 11010110111110.',
      },
      {
        title: 'Minimum-Distance Decoding with d_min = 5 (PDF ch08-q0174)',
        problem:
          'Valid codewords: C1 = 0000000000, C2 = 0000011111, C3 = 1111100000, C4 = 1111111111 (d_min = 5). Received word R = 0000010110 (or 2-bit corrupted version of C2). Decode R.',
        steps: [
          'Compute Hamming distance (differing bits) from R to each valid codeword.',
          'd(R, C2 = 0000011111) = 2 (minimum distance ≤ t = 2!).',
          'Distances to C1, C3, C4 are all ≥ 3.',
          'Select the unique closest valid codeword C2.',
        ],
        finalAnswer: 'Decoded original codeword = 0000011111.',
      },
    ],
    exceptionsAndSpecialCases: [
      'Even though CRC can detect almost all errors, CRC is strictly an **Error Detection** code (retransmission via ARQ fixes the error), NOT a forward error-correcting code like Hamming Code.',
    ],
    commonMisconceptions: [
      'Misconception: "Hamming Code corrects multi-bit errors." Correction: Standard Hamming Code corrects ONLY single-bit errors (detects up to 2-bit errors).',
      'Misconception: "Bit stuffing flag in hex is 0x7F." Correction: Binary `01111110` = `0111` (7) + `1110` (E) = **`0x7E`**!',
    ],
    examTips: [
      'Memorize: Bit stuffing flag = `0x7E` (`01111110`); CRC = Remainder; Checksum = Header error detection; Hamming 32 data bits = 6 parity bits; Hamming (7,4) for 0000 = 0000000.',
    ],
    realWorldApplications: [
      'Every Ethernet frame ends with a 32-bit CRC (FCS) computed directly in NIC hardware at multi-gigabit line rate to drop corrupted frames instantly.',
    ],
    connectionsToOtherTopics: [
      'Once CRC detects an error, Data Link ARQ protocols retransmit lost/corrupted frames — mastered next in Topic 08-04-03.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0172', 'ch08-q0173', 'ch08-q0174', 'ch08-q0175', 'ch08-q0176',
      'ch08-q0177', 'ch08-q0180', 'ch08-q0184', 'ch08-q0185', 'ch08-q0187',
      'ch08-q0190', 'ch08-q0199', 'ch08-q0200', 'ch08-q0201', 'ch08-q0223',
    ],
  },

  {
    subChapterId: '08-04',
    topicId: 'th-08-04-03',
    title: 'Flow & Error Control (ARQ Protocols), Efficiency Formulas, M/M/1 Delay & HDLC / PPP',
    summaryIntro:
      'Complete sliding-window and ARQ engineering: Stop-and-Wait, Go-Back-N, Selective Repeat window sizes & efficiency formulas, Transmission vs Propagation delay, M/M/1 queuing delay, and bit-oriented link protocols HDLC, PPP, PPPoE, and SLIP.',
    definitions: [
      {
        term: 'Flow Control vs Error Control (ARQ)',
        englishDefinition:
          'Flow Control regulates the rate of data transmission so a fast sender does not overwhelm a slow receiver\'s buffer. Error Control in the Data Link Layer relies on ARQ (Automatic Repeat Request), where the sender waits for positive acknowledgement (ACK) and retransmits unacknowledged/corrupted frames upon timeout or NAK.',
        hinglishExplanation:
          'Flow Control = speed control (taaki fast sender slow receiver ka buffer overflow na kar de). Error Control (ARQ) = agar frame kharab ya gayab ho jaaye toh ACK na milne par usse dobara bhejna (retransmission)!',
      },
      {
        term: 'Sliding Window Protocol',
        englishDefinition:
          'A pipelined flow-control mechanism allowing the sender to transmit up to W frames before receiving an ACK. Stages in order: (1) Sender transmits a window of frames -> (2) Receiver receives frames & sends ACK -> (3) Sender slides window forward to next set of frames -> (4) Process repeats until all data is sent.',
        hinglishExplanation:
          'Stop-and-Wait mein 1 frame bhej kar ACK ka wait karne se link khaali pada rehta hai. Sliding Window mein ek saath W frames pipeline mein bhej dete hain — jaise hi ACK aata hai, window aage khisak (slide) jaati hai!',
      },
      {
        term: 'HDLC & PPP (Point-to-Point Protocol)',
        englishDefinition:
          'HDLC (High-Level Data Link Control) is a bit-oriented protocol supporting both point-to-point and multipoint links using 3 frame types (I-Information, S-Supervisory, U-Unnumbered). PPP establishes a direct dedicated point-to-point link (used over dial-up, DSL via PPPoE) supporting authentication (PAP/CHAP), link configuration (LCP), and multi-protocol encapsulation (NCP).',
        hinglishExplanation:
          'HDLC = bit-oriented protocol (point-to-point aur multipoint dono ke liye). PPP = direct point-to-point link protocol (ISPs aaj bhi broadband par PPPoE use karte hain!). SLIP (Serial Line IP) iska purana bina error-checking wala version tha.',
      },
    ],
    detailedContent: `### 1. Delay Fundamentals & Efficiency Parameter (a)

- **Transmission Delay (T_t):** Time to push all L bits of a frame onto the wire = **L / B**.
- **Propagation Delay (T_p):** Time for a single bit to travel distance d at speed v = **d / v**.
- *Verified PDF Example (\`ch08-q0218\`)*: Standard 10 Mbps Ethernet, d = 2500 m, L = 512 bytes = 4096 bits, v = 2×10⁸ m/s:
  - **T_t** = 4096 / (10 × 10⁶) = **409.6 μs** (note: for 512 bits -> **51.2 μs**! Check exact byte vs bit wording in options!), **T_p** = 2500 / (2 × 10⁸) = **12.5 μs**!
- **Ratio a = T_p / T_t.**

### 2. Three Classic ARQ Protocols (Window Sizes & Efficiency!)

Let **k** = number of bits in the Sequence Number field (giving 2^k distinct sequence numbers \`0\` to \`2^k − 1\`):
1. **Stop-and-Wait ARQ:**
   - Sender Window W_s = **1**, Receiver Window W_r = **1** (needs only 1-bit sequence number: 0 and 1).
   - Efficiency: **η = 1 / (1 + 2a)**. Very inefficient on high-bandwidth long-distance links!
2. **Go-Back-N (GBN) ARQ:**
   - Sender Window **W_s = 2^k − 1**, Receiver Window **W_r = 1** (discards all out-of-order frames; uses cumulative ACKs!).
   - *Verified PDF \`ch08-q0210\`:* For **k = 4 bits** sequence numbering, maximum window size = 2⁴ − 1 = **15**!
   - On single-frame loss, sender retransmits that frame AND all subsequent already-sent frames in the window (wastes bandwidth on noisy links).
3. **Selective Repeat (SR) ARQ:**
   - Sender Window **W_s = 2^(k − 1)**, Receiver Window **W_r = 2^(k − 1)** (buffers out-of-order frames; individual ACKs & selective retransmission of ONLY lost frames!).
   - Maximum window condition for ALL sliding window protocols: **W_s + W_r ≤ 2^k** (to prevent sequence-number wraparound ambiguity!).
4. **General Pipelined Efficiency:** **η = min(1, W_s / (1 + 2a))**.

### 3. M/M/1 Queuing Theory Mean Delay (PDF ch08-q0179!)

When frames arrive as a Poisson process at mean rate λ frames/sec on a channel with mean service rate μ = B / L frames/sec (μ > λ):
- **Mean Time in System (Queuing + Transmission Delay):** **T = 1 / (μ − λ)**
- *Verified PDF \`ch08-q0179\`:* Capacity B = 100 Mbps, mean frame length L = 10,000 bits -> service rate μ = 10⁸ / 10⁴ = **10,000 frames/sec**. Arrival rate λ = **5,000 frames/sec**.
  - Mean delay T = 1 / (10,000 − 5,000) = 1 / 5,000 sec = **200 μs (microseconds)**!`,
    keyPoints: [
      'Flow Control manages data rate between sender and receiver; Error Control uses ARQ (retransmission on missing/corrupted ACK).',
      'Stop-and-Wait: W_s = 1, W_r = 1, η = 1/(1 + 2a).',
      'Go-Back-N: W_s = 2^k − 1, W_r = 1 (k = 4 bits => max window = 15); cumulative ACK; discards out-of-order frames.',
      'Selective Repeat: W_s = W_r = 2^(k−1); buffers out-of-order frames; retransmits ONLY lost frames.',
      'HDLC = bit-oriented protocol for point-to-point & multipoint links; PPP = dedicated direct point-to-point link protocol; PPPoE encapsulates PPP inside Ethernet frames.',
      'M/M/1 mean frame delay T = 1 / (μ − λ) where μ = B / L.',
    ],
    formulas: [
      {
        name: 'ARQ Window Sizes & Link Efficiency',
        formula: 'η = W_s / (1 + 2a)   where a = T_p / T_t   |   GBN: W_s = 2^k − 1   |   SR: W_s = W_r = 2^(k−1)',
        variables: 'T_t = L/B (transmission time), T_p = d/v (propagation time), k = sequence number bits',
        derivationOrNote: 'Efficiency caps at 100% (1.0) once W_s ≥ 1 + 2a.',
        example: 'k = 4 bits => GBN max window = 2⁴ − 1 = 15 (PDF ch08-q0210!); SR max window = 2³ = 8.',
      },
      {
        name: 'M/M/1 Queuing Delay Formula',
        formula: 'T = 1 / (μ − λ)   where   μ = Capacity / Mean_Frame_Bits',
        variables: 'μ = service rate (frames/sec), λ = arrival rate (frames/sec)',
        derivationOrNote: 'Valid for stable queue (λ < μ).',
        example: 'B = 100 Mbps, L = 10,000 bits => μ = 10,000; λ = 5,000 => T = 1/5000 s = 200 μs (PDF ch08-q0179!).',
      },
    ],
    tables: [
      {
        title: 'Stop-and-Wait vs Go-Back-N vs Selective Repeat ARQ',
        headers: ['Feature', 'Stop-and-Wait', 'Go-Back-N (GBN)', 'Selective Repeat (SR)'],
        rows: [
          ['Sender Window (W_s)', '1', '2^k − 1', '2^(k − 1)'],
          ['Receiver Window (W_r)', '1', '1', '2^(k − 1)'],
          ['Min Sequence Bits', '1 bit', 'log₂(W_s + 1)', 'log₂(2 · W_s)'],
          ['Out-of-Order Frames', 'Discarded', 'Discarded', 'Buffered & reordered'],
          ['ACK Type', 'Individual', 'Cumulative', 'Individual / Selective'],
          ['Retransmission on Loss', '1 frame', 'Entire window from lost frame', 'ONLY the lost frame'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'Sliding Window Pipeline Concept (W_s = 4)',
        caption: 'Sender transmits frames 0..3 back-to-back; receiving ACK 0 slides the window right to allow frame 4.',
        ascii: `Sequence Stream:  [ 0 | 1 | 2 | 3 ]  4 | 5 | 6 | 7 ...
                   ^-------------^
                   Active Window (W=4)

After ACK(0) arrives:
Sequence Stream:  0  [ 1 | 2 | 3 | 4 ]  5 | 6 | 7 ...
                      ^-------------^
                      Window Slid Right by 1`,
      },
    ],
    workedExamples: [
      {
        title: 'Computing M/M/1 Mean Queuing Delay (PDF ch08-q0179)',
        problem:
          'Channel capacity = 100 Mbps, mean frame length = 10,000 bits, mean frame arrival rate λ = 5,000 frames/sec. Find mean delay per frame.',
        steps: [
          'Calculate service rate μ = Channel Capacity / Mean Frame Length = (100 × 10⁶) / 10,000 = 10,000 frames/sec.',
          'Check stability: λ = 5,000 < μ = 10,000 (stable).',
          'Apply M/M/1 formula: T = 1 / (μ − λ) = 1 / (10,000 − 5,000) = 1 / 5,000 seconds.',
          'Convert to microseconds: (1 / 5,000) × 10⁶ = 200 μs.',
        ],
        finalAnswer: '200 microseconds (200 μs).',
      },
    ],
    exceptionsAndSpecialCases: [
      'In Piggybacking, outgoing data frames carry ACKs for reverse-direction traffic inside their header, cutting pure-ACK frame overhead in half.',
      'SLIP (Serial Line IP) sits at the Data Link Layer alongside PPP and HDLC (PDF ch08-q0220).',
    ],
    commonMisconceptions: [
      'Misconception: "With 4-bit sequence numbers, Go-Back-N window size is 2⁴ = 16." Correction: FALSE! If W_s = 16, sender cannot distinguish a brand-new window from a completely lost ACK block — max window is strictly **2^k − 1 = 15**!',
    ],
    examTips: [
      'Always check whether a sliding window MCQ specifies Selective Repeat (2^(k−1)) or generic/Go-Back-N (2^k − 1). For 4 bits without specifying SR, answer is **15** (ch08-q0210)!',
      'Direct hits: HDLC = bit-oriented point-to-point & multipoint; PPP = direct dedicated point-to-point connection; High-speed Ethernet runs on optical fiber & PPPoE encapsulates PPP in Ethernet (ch08-q0213).',
    ],
    realWorldApplications: [
      'TCP implements a byte-oriented hybrid of Go-Back-N (cumulative ACKs) + Selective Repeat (SACK option) at Layer 4 to saturate global fiber links.',
    ],
    connectionsToOtherTopics: [
      'When multiple nodes share a broadcast LAN medium, Multiple Access (MAC) protocols coordinate transmission — explored next in Subchapter 08-05.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0165', 'ch08-q0169', 'ch08-q0170', 'ch08-q0171', 'ch08-q0179',
      'ch08-q0203', 'ch08-q0208', 'ch08-q0210', 'ch08-q0211', 'ch08-q0213',
      'ch08-q0218', 'ch08-q0220', 'ch08-q0225',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 08-05: Multiple Access Protocol and Networks
  // =========================================================================
  {
    subChapterId: '08-05',
    topicId: 'th-08-05-01',
    title: 'Multiple Access Protocols: ALOHA, CSMA, CSMA/CD, CSMA/CA, Controlled Access & Channelization',
    summaryIntro:
      'Complete taxonomy of MAC shared-channel protocols: Random Access/Contention (Pure & Slotted ALOHA efficiency, CSMA persistence, CSMA/CD minimum frame size & jam signal, CSMA/CA hidden/exposed station), Controlled Access (Reservation, Polling, Token Passing), and Channelization (FDMA, TDMA, CDMA, WDMA).',
    definitions: [
      {
        term: 'Contention Systems (Random Access)',
        englishDefinition:
          'Multiple-access systems in which multiple stations compete freely to transmit on a shared broadcast channel without a central scheduler, potentially leading to frame collisions (e.g., ALOHA, CSMA, CSMA/CD in Ethernet, CSMA/CA in Wi-Fi).',
        hinglishExplanation:
          'Jab kai users ek hi shared channel par bina permission liye data bhejne ki koshish karein (jisse collision ho sakta hai), aise systems ko Contention-based MAC protocols kehte hain (Ethernet iska classic example hai!).',
      },
      {
        term: 'Pure ALOHA vs Slotted ALOHA',
        englishDefinition:
          'Pure ALOHA lets stations transmit at ANY random time (vulnerable time = 2 · T_fr; throughput S = G · e^(−2G); max efficiency = 18.4% at G = 0.5). Slotted ALOHA synchronizes transmissions to discrete time slot boundaries (vulnerable time = T_fr; throughput S = G · e^(−G); max efficiency = 36.8% at G = 1).',
        hinglishExplanation:
          'Pure ALOHA mein koi time rule nahi — kabhi bhi bhej do -> maximum sirf 18.4% channel use hota hai! Slotted ALOHA mein sirf slot ke start par bhejne ki chhoot hoti hai -> collision aadhe ho jaate hain aur max efficiency double hokar 36.8% ho jaati hai!',
      },
      {
        term: 'CSMA/CD (Carrier Sense Multiple Access / Collision Detection)',
        englishDefinition:
          'The wired Ethernet (IEEE 802.3) MAC protocol: listen before talking (Carrier Sense), listen WHILE talking (Collision Detection), immediately send a 32-bit Jamming Signal upon collision so all stations abort, and wait a random interval using Binary Exponential Backoff before retrying.',
        hinglishExplanation:
          'Pehle suno channel khaali hai ya nahi, phir bhejo — aur bhejte waqt bhi sunte raho! Agar takkar (collision) ho jaaye toh turant **Jamming Signal** bhej kar sabko alert karo aur random backoff time ke baad try karo. Collision pakadne ke liye zaroori hai: **T_t ≥ 2 · T_p**!',
      },
      {
        term: 'CSMA/CA (Collision Avoidance — Wireless 802.11)',
        englishDefinition:
          'The Wi-Fi MAC protocol where wireless transceivers cannot reliably detect collisions while transmitting. Avoids collisions using Interframe Space (IFS), Contention Window random backoff, explicit ACKs, and optional RTS/CTS handshaking to mitigate the Hidden Station Problem.',
        hinglishExplanation:
          'Wireless (Wi-Fi) mein collision detect nahi kar sakte (apna hi signal bahut tez hota hai) — isliye CSMA/CA collision ko pehle hi avoid karta hai (IFS wait + RTS/CTS permission handshake jo Hidden Station problem solve karta hai!).',
      },
    ],
    detailedContent: `### 1. CSMA Channel Sensing (Persistence) Methods

When a station senses the shared channel before transmitting (PDF \`ch08-q0001\`):
- **1-Persistent CSMA:** Continuously senses until idle, then transmits immediately with probability 1 (highest collision risk when 2+ stations wait).
- **Non-Persistent CSMA:** If busy, stops sensing and waits a random time before checking again (lower collisions, higher delay).
- **p-Persistent CSMA:** Used on slotted channels; when idle, transmits with probability p and defers to next slot with probability (1 − p).
- **O-Persistent CSMA:** Assigns transmission order via a supervisory node.
*(Exam Trap: **2-Persistent** does NOT exist — valid methods are 1-persistent, p-persistent, non-persistent, o-persistent!)*

### 2. CSMA/CD Minimum Frame Size Formula (Guaranteed Numerical in Every Exam!)

For a sender to still be transmitting when the worst-case collision signal returns from the far end of the cable (round-trip time = **2 · T_p**):
**T_t ≥ 2 · T_p   ==>   L_min / B ≥ 2 · T_p   ==>   L_min = 2 · T_p · B = (2 · d / v) · B**
Let's check ALL FOUR original PDF numericals solved identically with this single formula:
1. **PDF \`ch08-q0241\`:** B = 20 Mbps, T_p = 25 μs -> L_min = 2 × (25 × 10⁻⁶) × (20 × 10⁶) = **1,000 bits**!
2. **PDF \`ch08-q0183\`:** B = 10 Mbps, T_p = 25.6 μs -> L_min = 2 × 25.6 × 10 = 512 bits = **64 bytes**!
3. **PDF \`ch08-q0037\`:** B = 1 Gbps (10⁹ bps), d = 1 km = 1000 m, v = 2 × 10⁵ km/s = 2 × 10⁸ m/s -> T_p = 1000 / (2×10⁸) = 5 μs -> L_min = 2 × 5×10⁻⁶ × 10⁹ = **10,000 bits**!
4. **PDF \`ch08-q0149\`:** B = 100 Mbps, d = 1 km, L_min = 1250 bytes = 10,000 bits -> T_t = 10,000 / 10⁸ = 100 μs -> max T_p = 50 μs -> signal speed v = 1000 / (50×10⁻⁶) = **20,000 km/sec** (or 2×10⁷ m/s)!

### 3. Controlled Access & Channelization

- **Controlled Access (Collision-Free):**
  - **Reservation:** Stations reserve future slots in a reservation mini-frame.
  - **Polling:** Primary controller polls secondary stations in sequence (Poll / Select).
  - **Token Passing:** A special frame (Token) circulates around a logical ring (Token Ring / Token Bus / Slotted Ring); only the token holder may transmit.
- **Channelization:**
  - **FDMA:** Frequency Division Multiple Access.
  - **TDMA:** Time Division Multiple Access.
  - **CDMA:** Code Division Multiple Access (all stations transmit simultaneously across full bandwidth using orthogonal chip codes!).
  - **WDMA:** **Wavelength Division Multiple Access** (for optical fiber multi-access — PDF \`ch08-q0275\`!).
- *(Exam Trap — PDF \`ch08-q0269\`)*: **Digital Subscriber Line (DSL)** is a physical broadband access technology, **NOT** a Media Access Control (MAC) protocol!`,
    keyPoints: [
      'Pure ALOHA: S = G·e^(−2G), vulnerable time = 2·T_fr, max throughput = 18.4% (at G = 0.5).',
      'Slotted ALOHA: S = G·e^(−G), vulnerable time = T_fr, max throughput = 36.8% (at G = 1).',
      'CSMA/CD minimum frame size: L_min = 2 · T_p · B; Jamming signal alarms all nodes of a data collision.',
      'CSMA/CA (Wi-Fi) uses RTS/CTS to avoid Hidden Station collisions; Contention-based MAC is standard in Ethernet.',
      'Valid CSMA persistence methods: 1-persistent, non-persistent, p-persistent, o-persistent (NOT 2-persistent!).',
      'WDMA = Wavelength Division Multiple Access; DSL is NOT used in Media Access Control.',
    ],
    formulas: [
      {
        name: 'CSMA/CD Minimum Frame Size Condition',
        formula: 'L_min ≥ 2 × T_p × B = (2 × d / v) × B',
        variables: 'L_min = min frame size (bits), T_p = max 1-way propagation time, B = bandwidth (bps), d = cable length, v = signal speed',
        derivationOrNote: 'Ensures the sender is still transmitting when a collision at the farthest node propagates back (round-trip 2·T_p).',
        example: 'B = 20 Mbps, T_p = 25 μs => L_min = 2 × 25×10⁻⁶ × 20×10⁶ = 1000 bits (PDF ch08-q0241!).',
      },
      {
        name: 'Pure ALOHA & Slotted ALOHA Throughput',
        formula: 'Pure: S = G · e^(−2G)  (max 0.184 at G=0.5)   |   Slotted: S = G · e^(−G)  (max 0.368 at G=1)',
        variables: 'G = average frames generated per frame transmission time T_fr',
        derivationOrNote: 'Slotted ALOHA halves the vulnerable collision window from 2·T_fr to T_fr, doubling peak efficiency.',
        example: 'Pure ALOHA: 200-bit frame, 200 kbps => T_fr = 1 ms. 500 frames/sec => G = 0.5 => S = 0.5 × e⁻¹ = 0.184 (PDF ch08-q0119!).',
      },
    ],
    tables: [
      {
        title: 'Multiple Access Protocol Taxonomy',
        headers: ['Category', 'Protocols', 'Collisions Possible?', 'Typical Standard'],
        rows: [
          ['Random Access (Contention)', 'Pure/Slotted ALOHA, CSMA, CSMA/CD, CSMA/CA', 'Yes', 'Ethernet (802.3), Wi-Fi (802.11)'],
          ['Controlled Access', 'Reservation, Polling, Token Passing', 'No', 'Token Ring (802.5), FDDI'],
          ['Channelization', 'FDMA, TDMA, CDMA, WDMA', 'No', 'GSM, 3G/CDMA, Optical LANs'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Pure ALOHA Throughput Numerical (PDF ch08-q0119)',
        problem:
          'A Pure ALOHA network transmits 200-bit frames over a shared 200 kbps channel. If all stations together generate 500 frames/sec, calculate throughput S.',
        steps: [
          'Frame transmission time T_fr = Frame Size / Bandwidth = 200 / 200,000 = 0.001 sec (1 ms).',
          'Average offered load per frame time: G = 500 frames/sec × 0.001 sec = 0.5.',
          'Apply Pure ALOHA formula: S = G · e^(−2G) = 0.5 × e^(−2 × 0.5) = 0.5 × e⁻¹ = 0.5 × 0.3679 = 0.1839 ≈ 0.184.',
        ],
        finalAnswer: 'Throughput S = 0.184 (18.4% maximum efficiency!).',
      },
    ],
    exceptionsAndSpecialCases: [
      'Full-duplex Switched Ethernet eliminates shared-medium collisions completely, so CSMA/CD is disabled on modern full-duplex Gigabit/10-Gigabit Ethernet switches!',
    ],
    commonMisconceptions: [
      'Misconception: "Pure ALOHA maximum efficiency is 36.8%." Correction: Pure ALOHA max = **18.4%** (1 / 2e); **Slotted ALOHA** max = **36.8%** (1 / e)!',
      'Misconception: "CSMA/CD is used in Wi-Fi (802.11)." Correction: Wired Ethernet (802.3) uses CSMA/CD; Wireless Wi-Fi (802.11) uses **CSMA/CA**!',
    ],
    examTips: [
      'Every time you see CSMA/CD + Bandwidth + Distance/Time, instantly write **L_min = 2 × T_p × B** and watch units (bits vs bytes — divide by 8 for bytes)!',
      'Remember Jamming Signal = alerts all stations that a collision occurred in CSMA/CD (ch08-q0198, q0206).',
    ],
    realWorldApplications: [
      'Wi-Fi routers in busy apartments rely on CSMA/CA random backoff and RTS/CTS to keep dozens of smartphones from drowning out each other\'s packets.',
    ],
    connectionsToOtherTopics: [
      'IEEE 802.3 Ethernet, 802.11 Wi-Fi, MANETs, and Network Security protocols built on top of these MAC standards follow in Topic 08-05-02.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0001', 'ch08-q0037', 'ch08-q0119', 'ch08-q0149', 'ch08-q0183',
      'ch08-q0198', 'ch08-q0206', 'ch08-q0232', 'ch08-q0241', 'ch08-q0242',
      'ch08-q0269',
    ],
  },

  {
    subChapterId: '08-05',
    topicId: 'th-08-05-02',
    title: 'IEEE 802 LAN Standards (Ethernet, Wi-Fi, Bluetooth), MANETs, Multimedia & Network Security',
    summaryIntro:
      'Complete coverage of IEEE 802.3 Ethernet frame fields & MAC notation, IEEE 802.11 Wi-Fi (WPA2), MANETs, Multimedia Streaming (RTP/RTCP/RTSP/Jitter/Elastic Traffic), and Network Security (CIA, Symmetric Key count, Columnar Cipher, IP Spoofing, Eavesdropping, Firewalls, IPSec, SSL).',
    definitions: [
      {
        term: 'IEEE 802.3 Ethernet Frame & 48-Bit MAC Address',
        englishDefinition:
          'Standard LAN framing specification using 48-bit (6-byte) hexadecimal MAC addresses (e.g., 5A:11:55:18:AA:0F). Frame structure: Preamble (7 B alternating 1010...) + SFD (1 B = 10101011) + Dest MAC (6 B) + Src MAC (6 B) + Length/Type (2 B) + Payload (46–1500 B) + CRC-32 (4 B). Total counted frame length: min 64 bytes, max 1518 bytes!',
        hinglishExplanation:
          'Har Ethernet card ka 48-bit (6-byte) unique physical MAC address hota hai (Gigabit Ethernet mein bhi 48-bit hi rehta hai!). Frame ke start mein 1-byte SFD (`10101011`) batata hai ki asli frame ab shuru ho raha hai. Min Ethernet frame = 64 bytes, Max = 1518 bytes!',
      },
      {
        term: 'MANET (Mobile Ad-Hoc Network)',
        englishDefinition:
          'An infrastructure-less, self-organizing, decentralized wireless network of highly mobile nodes where every node acts as both host and router dynamically without requiring fixed base stations or access points.',
        hinglishExplanation:
          'Aisa wireless network jisme koi fixed tower ya router nahi hota — saare mobile devices khud aapas mein dynamic network bana kar packets forward karte hain (disaster relief, battlefield comms).',
      },
      {
        term: 'Network Security Pillars & Attacks (Spoofing, Eavesdropping, IPSec)',
        englishDefinition:
          'Confidentiality ensures privacy; Integrity ensures unaltered data; Authentication verifies identity. IP Spoofing injects packets with a forged source IP address; Eavesdropping is unauthorized real-time interception/monitoring of private network traffic. IPSec secures IP traffic in Transport Mode (payload only) or Tunnel Mode (protects the ENTIRE IP packet!).',
        hinglishExplanation:
          'Nakli source IP laga kar packet bhejna = IP Spoofing. Chupke se kisi ki live network communication sunna/record karna = Eavesdropping. IPSec ke 2 modes: Transport Mode (sirf payload encrypt) aur Tunnel Mode (poora original IP packet encrypt — VPN mein use hota hai!).',
      },
      {
        term: 'Elastic Traffic, RTCP & Jitter',
        englishDefinition:
          'Elastic Traffic (e.g., HTTP, FTP, Email) can adjust across wide ranges of delay and throughput while still meeting application needs. Inelastic real-time traffic (VoIP, Video) suffers from Jitter — variation in inter-packet arrival delay. RTCP (Real-Time Transport Control Protocol) informs the sender about network performance (loss, jitter, RTT).',
        hinglishExplanation:
          'File download ya email slow ho jaaye toh bhi chal jata hai (Elastic Traffic). Live video/audio call mein packets ke beech aane wale irregular delay variation ko **Jitter** kehte hain, aur **RTCP** sender ko network performance ki feedback report bhejta hai.',
      },
    ],
    detailedContent: `### 1. IEEE 802 Standards Family (Must-Memorize Numbers!)

- **IEEE 802.3:** Wired **Ethernet** (CSMA/CD; 48-bit MAC; Min frame 64 B, Max 1518 B; SFD = \`10101011\`).
- **IEEE 802.5:** Token Ring (uses **MAU** — Multistation Access Unit — to house token-ring switches; PDF \`ch08-q0228\`).
- **IEEE 802.11:** **Wireless LAN (Wi-Fi)** (CSMA/CA; secured by **WPA2 / WPA3** — PDF \`ch08-q0181\`, \`q0194\`).
- **IEEE 802.15:** Wireless PAN (**Bluetooth** 802.15.1, ZigBee 802.15.4).
- **IEEE 802.16:** WiMAX (broadband wireless MAN).

### 2. Cryptography & Network Security Formulas (Original PDF Numericals!)

- **Symmetric (Secret Key) Encryption Keys for N Users (PDF \`ch08-q0240\`):**
  Every pair of users needs a shared secret key: **Number of Secret Keys = N(N − 1) / 2**.
  *(Compare with Asymmetric/Public-Key Cryptography: each user only needs 1 public + 1 private key = **2N** keys total!)*
- **Columnar Transposition Cipher (PDF \`ch08-q0248\`):** Write plaintext row-by-row into a grid under a keyword (e.g., \`LAYER\`), then read columns in alphabetical order of the keyword letters (\`A=1, E=2, L=3, R=4, Y=5\`)!
- **Firewall Packet Filtering Criteria (PDF \`ch08-q0375\`):** Filters packets based on **Source IP, Destination IP, Source Port, Destination Port, and Protocol type** (TCP/UDP/ICMP) — screens traffic both going into and out of an organization!
- **SSL/TLS (Secure Sockets Layer):** Provides server/client authentication, confidentiality (encryption), and message integrity (MAC) — "All of the above" (PDF \`ch08-q0231\`).
- **RTSP Teardown State (PDF \`ch08-q0273\`):** In the **TEARDOWN** state of Real-Time Streaming Protocol, the **server breaks down the connection** and releases stream resources.
- **Handshaking (PDF \`ch08-q0260\`):** Protocol agreement where the receiving unit responds with a control signal acknowledging receipt of each data item.`,
    keyPoints: [
      'IEEE 802.3 = Ethernet (48-bit MAC, SFD = 10101011, Min 64 B, Max 1518 B); IEEE 802.11 = Wi-Fi (WPA2 security); IEEE 802.5 = Token Ring (MAU).',
      'MANETs are self-organizing, decentralized, high-mobility wireless networks requiring NO fixed infrastructure.',
      'Symmetric secret keys needed for N users = N(N − 1)/2 (Asymmetric = 2N).',
      'IP Spoofing = forged source IP; Eavesdropping = unauthorized real-time interception; IPSec Tunnel Mode protects the ENTIRE packet.',
      'RTCP reports network performance to multimedia senders; Jitter = delay variation between real-time packets; Elastic traffic adjusts across wide delay/throughput ranges.',
      'MIME = Multipurpose Internet Mail Extensions (enables multimedia attachments in email).',
    ],
    formulas: [
      {
        name: 'Secret Keys Required in Symmetric Cryptography',
        formula: 'Symmetric Keys = N(N − 1) / 2     |     Asymmetric Keys = 2N',
        variables: 'N = total number of communicating users',
        derivationOrNote: 'Each unique pair of users requires its own shared secret key in symmetric encryption.',
        example: 'For N = 100 users: Symmetric needs 4,950 keys; Asymmetric needs only 200 keys (PDF ch08-q0240!).',
      },
    ],
    tables: [
      {
        title: 'IEEE 802.3 Standard Ethernet Frame Fields',
        headers: ['Field', 'Size', 'Purpose'],
        rows: [
          ['Preamble', '7 Bytes', 'Alternating 10101010 for receiver clock sync'],
          ['SFD (Start Frame Delimiter)', '1 Byte', 'Fixed pattern 10101011 signaling start of frame'],
          ['Destination MAC Address', '6 Bytes (48 bits)', 'Physical address of target NIC (or FF:FF:FF:FF:FF:FF)'],
          ['Source MAC Address', '6 Bytes (48 bits)', 'Physical address of sending NIC'],
          ['Length / EtherType', '2 Bytes', 'Payload length (≤1500) or upper protocol (0x0800 IPv4)'],
          ['Data (Payload + Pad)', '46 – 1500 Bytes', 'Encapsulated Network Layer packet (padded to 46 B min)'],
          ['CRC / FCS', '4 Bytes (32 bits)', 'CRC-32 error detection remainder (Total: 64–1518 B)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Binary to Hexadecimal Ethernet MAC Address Conversion (PDF ch08-q0178)',
        problem:
          'Convert the 48-bit binary Ethernet MAC address `01011010 00010001 01010101 00011000 10101010 00001111` into colon-separated hexadecimal notation.',
        steps: [
          'Split each 8-bit octet into two 4-bit nibbles and convert each nibble to hex (0–9, A–F):',
          'Byte 1: 0101 (5) 1010 (A) -> 5A',
          'Byte 2: 0001 (1) 0001 (1) -> 11',
          'Byte 3: 0101 (5) 0101 (5) -> 55',
          'Byte 4: 0001 (1) 1000 (8) -> 18',
          'Byte 5: 1010 (A) 1010 (A) -> AA',
          'Byte 6: 0000 (0) 1111 (F) -> 0F',
        ],
        finalAnswer: '5A:11:55:18:AA:0F',
      },
    ],
    exceptionsAndSpecialCases: [
      'Preamble (7 B) + SFD (1 B) are physical-layer synchronization bytes and are NOT counted inside the 64–1518 byte Ethernet frame length!',
      'In Parallel Virtual Machine (PVM), message order IS preserved between any pair of tasks — claiming order is not preserved is INCORRECT (PDF ch08-q0246).',
    ],
    commonMisconceptions: [
      'Misconception: "Gigabit Ethernet uses 64-bit MAC addresses." Correction: Standard, Fast, Gigabit, and 10-Gigabit Ethernet ALL use **48-bit** MAC addresses (PDF ch08-q0215)!',
      'Misconception: "MANETs require fixed cellular towers or AP infrastructure." Correction: FALSE! MANETs are strictly decentralized and infrastructure-free (PDF ch08-q0236)!',
    ],
    examTips: [
      'Memorize Ethernet golden numbers: MAC = **48 bits**, SFD = **10101011**, Min frame = **64 bytes**, Max frame = **1518 bytes**, CRC = **4 bytes**.',
      'Direct security hits: Symmetric keys = N(N−1)/2; IPSec modes = Transport & Tunnel (Tunnel protects entire packet); Forged IP = IP Spoofing; Interception = Eavesdropping.',
    ],
    realWorldApplications: [
      'Corporate VPN gateways rely on IPSec Tunnel Mode + AES encryption + Firewall 5-tuple rules to connect branch offices safely across untrusted public ISPs.',
    ],
    connectionsToOtherTopics: [
      'Now we move up to the heart of the Internet — Network, Transport, and Application Layer TCP/IP protocols in Subchapter 08-06!',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0178', 'ch08-q0181', 'ch08-q0193', 'ch08-q0194', 'ch08-q0202',
      'ch08-q0207', 'ch08-q0209', 'ch08-q0215', 'ch08-q0228', 'ch08-q0230',
      'ch08-q0231', 'ch08-q0234', 'ch08-q0235', 'ch08-q0236', 'ch08-q0237',
      'ch08-q0238', 'ch08-q0239', 'ch08-q0240', 'ch08-q0243', 'ch08-q0244',
      'ch08-q0245', 'ch08-q0246', 'ch08-q0247', 'ch08-q0248', 'ch08-q0249',
      'ch08-q0250', 'ch08-q0251', 'ch08-q0252', 'ch08-q0253', 'ch08-q0254',
      'ch08-q0255', 'ch08-q0256', 'ch08-q0257', 'ch08-q0258', 'ch08-q0259',
      'ch08-q0260', 'ch08-q0261', 'ch08-q0262', 'ch08-q0263', 'ch08-q0264',
      'ch08-q0265', 'ch08-q0266', 'ch08-q0267', 'ch08-q0268', 'ch08-q0270',
      'ch08-q0271', 'ch08-q0272', 'ch08-q0273', 'ch08-q0274',
    ],
  },

  // =========================================================================
  // SUBCHAPTER 08-06: TCP/IP, Network, Transport & Application Layer Protocols
  // =========================================================================
  {
    subChapterId: '08-06',
    topicId: 'th-08-06-01',
    title: 'IPv4 Header, Fragmentation, Classful Addressing, CIDR/VLSM Subnetting & IPv6',
    summaryIntro:
      'The highest-weightage scoring section of Computer Networks: decoding IPv4 headers (including hex dumps!), Fragmentation fields, Class A–E & special IP ranges, Classless CIDR/VLSM Subnetting numericals, and IPv6 128-bit architecture.',
    definitions: [
      {
        term: 'IPv4 Address & Header',
        englishDefinition:
          'A 32-bit (4-byte) logical address written as four decimal octets (each 0–255; any octet ≥ 256 like 287 or 256 is INVALID!) splitting into Network ID and Host ID. The IPv4 header has a 20-byte fixed minimum size (up to 60 bytes with Options) and a 16-bit Total Length field allowing a max datagram of 65,535 bytes.',
        hinglishExplanation:
          'IPv4 address 32-bit (4 byte) ka hota hai, har octet 0 se 255 ke beech hona zaroori hai (256 ya 287 dikhe toh turant INVALID!). IPv4 header kam se kam 20 bytes aur maximum 60 bytes ka hota hai.',
      },
      {
        term: 'CIDR (Classless Inter-Domain Routing) & Subnet Mask',
        englishDefinition:
          'Classless IPv4 addressing denoted as `IP/n`, where n is the prefix length (number of leading 1s in the subnet mask). Three strict CIDR block restrictions: (1) Addresses must be contiguous, (2) Block size must be a power of 2 (2^(32−n)), and (3) The first address must be evenly divisible by the block size.',
        hinglishExplanation:
          'Classful addressing mein bohot saare IP waste hote the. CIDR (`/n`) ne classes hata kar flexible blocks bana diye — `/n` matlab pehle n bits Network/Prefix hain aur baaki `32 − n` bits Hosts ke liye hain (total addresses = 2^(32−n))!',
      },
      {
        term: 'IPv6 (Internet Protocol Version 6)',
        englishDefinition:
          'The next-generation 128-bit (16-byte) IP standard written as 8 colon-separated 16-bit hex groups, featuring a streamlined FIXED 40-byte base header (no options in base header, NO header checksum, fragmentation moved to an Extension Header, and a 20-bit Flow Label).',
        hinglishExplanation:
          'IPv4 addresses khatam hone par IPv6 aaya — 128 bits lamba, fixed 40-byte simple header (bina checksum ke taaki routers super-fast forward karein), aur fragmentation sirf source par Extension Header mein hota hai.',
      },
    ],
    detailedContent: `### 1. IPv4 Header Fields & Hex Dump Decoding (Direct PDF Multi-Question Case!)

- **Version (4 bits):** \`4\` for IPv4.
- **HLEN / IHL (4 bits):** Header length in **4-byte (32-bit) words** (min \`5\` = 20 bytes, max \`15\` = 60 bytes).
- **TOS / DSCP (8 bits):** Quality of service — **NOT related to fragmentation!** (Tested in PDF \`ch08-q0342\`, \`q0384\`!)
- **Total Length (16 bits):** Entire IPv4 datagram size in bytes (max **65,535 bytes**).
- **Fragmentation Trio (Strictly these 3 fields!):** (1) **Identification (16 bits)**, (2) **Flags (3 bits: 0, DF, MF)**, (3) **Fragment Offset (13 bits, measured in 8-byte blocks — so non-final fragment payloads MUST be multiples of 8 bytes!)**.
- **TTL (Time To Live — 8 bits):** Decremented by 1 at every router hop; when TTL = 0, router drops packet and sends ICMP Time Exceeded — **prevents infinite routing loops** (PDF \`ch08-q0286\`)!
- **Protocol (8 bits):** Identifies encapsulated payload: \`01\` = ICMP, **\`06\` = TCP**, \`11\` (17 dec) = UDP!
- **Header Checksum (16 bits):** Protects header only (recomputed at EVERY router because TTL changes!).
- **Options (0–40 bytes):** Record Route, Strict/Loose Source Route, Timestamp ("All of the above" — PDF \`ch08-q0336\`).

### 2. Classful IPv4 Ranges & Special Reserved Addresses (Memorize 100%!)

- **Class A:** Starts with \`0\` | First octet **0–127** | Default mask \`255.0.0.0\` (/8) | Private: \`10.0.0.0/8\`
- **Class B:** Starts with \`10\` | First octet **128–191** | Default mask \`255.255.0.0\` (/16) | Private: \`172.16.0.0 – 172.31.255.255\`
- **Class C:** Starts with \`110\` | First octet **192–223** (Last address: **\`223.255.255.255\`**!) | Default mask \`255.255.255.0\` (/24) | Private: \`192.168.0.0/16\`
- **Class D:** Starts with \`1110\` | First octet **224–239** | **Multicast** *(Note: Multicast is NOT a special case of broadcast — PDF \`ch08-q0328\`!)*
- **Class E:** Starts with \`1111\` | First octet **240–255** | Experimental / Reserved.
- **Special Exam-Favorite IP Addresses:**
  - **\`0.0.0.0\`:** Used by a host during **booting** (this host on this network — PDF \`ch08-q0353\`).
  - **Network ID = 0:** Refers to the **current network** (PDF \`ch08-q0345\`).
  - **\`127.0.0.0 – 127.255.255.255\`:** Reserved for **Loopback** self-testing (PDF \`ch08-q0330\`).
  - **\`169.254.0.1 – 169.254.255.254\`:** **APIPA** (Automatic Private IP Addressing — assigned automatically when DHCP fails — PDF \`ch08-q0404\`!).

### 3. Subnetting & Same-Network Check Rules

- **Subnet Mask Bitwise AND:** A host checks if destination IP B is on its OWN local network by comparing \`(IP_A AND Mask_A) == (IP_B AND Mask_A)\`!
  - *Classic GATE/PDF Trick (\`ch08-q0357\`):* If A (\`203.197.2.53\`, mask \`255.255.128.0\`) and B (\`203.197.75.201\`, mask \`255.255.192.0\`) check each other:
    - A computes \`2 & 128 = 0\` and \`75 & 128 = 0\` -> **A thinks B is on the SAME network!**
    - B computes \`75 & 192 = 64\` and \`2 & 192 = 0\` -> **B thinks A is on a DIFFERENT network!**
- **Usable Hosts per Subnet:** **2^h − 2** (subtracting 1 Network ID + 1 Directed Broadcast ID), where h = number of 0-bits in the subnet mask.
  - Mask \`255.255.248.0\` (/21) -> h = 11 host bits -> 2¹¹ − 2 = **2,046 usable hosts** (PDF \`ch08-q0358\`)!
  - Need 500 subnets & 100 usable hosts on Class B (/16): 9 subnet bits (2⁹ = 512 ≥ 500) + 7 host bits (2⁷ − 2 = 126 ≥ 100) -> prefix = 16 + 9 = \`/25\` -> Mask = **\`255.255.255.128\`** (PDF \`ch08-q0378\`)!`,
    keyPoints: [
      'IPv4 = 32 bits (4 bytes), min header 20 B (max 60 B), max total length 65,535 B; any octet > 255 is invalid.',
      'TTL prevents infinite routing loops; Fragmentation fields = Identification, Flags, Fragment Offset (TOS is NOT related to fragmentation!).',
      'Class A (0, 0–127), B (10, 128–191), C (110, 192–223, ends 223.255.255.255), D (1110, 224–239 Multicast), E (1111, 240–255).',
      'Special IPs: 0.0.0.0 = booting; 127.0.0.0–127.255.255.255 = Loopback; 169.254.0.1–169.254.255.254 = APIPA.',
      'CIDR /n block has 2^(32−n) total addresses and 2^(32−n) − 2 usable host addresses.',
      'IPv6 = 128 bits, FIXED 40-byte base header, fragmentation moved to Extension Header, NO base header checksum.',
    ],
    formulas: [
      {
        name: 'CIDR Address Count, First & Last Address',
        formula: 'Total Addresses = 2^(32 − n)   |   Usable Hosts = 2^(32 − n) − 2',
        variables: 'n = CIDR prefix length (mask 1-bits), h = 32 − n (host 0-bits)',
        derivationOrNote: 'First address = set last (32−n) host bits to 0 (IP AND Mask); Last address = set last (32−n) host bits to 1 (IP OR ~Mask).',
        example: '167.199.170.82/27 => 2^(32−27) = 2⁵ = 32 addresses (PDF ch08-q0367!).',
      },
      {
        name: 'Classful Subnetting Formula (RFC 950 vs Modern CIDR)',
        formula: 'Subnets = 2^s (or 2^s − 2 in legacy Classful)   |   Usable Hosts = 2^h − 2',
        variables: 's = borrowed subnet bits, h = remaining host bits',
        derivationOrNote: 'Legacy exams (like PDF ch08-q0348: Class B with 6-bit subnet) use 2⁶ − 2 = 62 subnets and 2¹⁰ − 2 = 1022 hosts; CIDR uses 2^s subnets.',
        example: '130.56.0.0/16 split into 1024 (2¹⁰) subnets => new prefix /26 => 2⁶ = 64 addresses/subnet (First: 130.56.0.0–.63; Last: 130.56.255.192–.255; Mask: 255.255.255.192) (PDF ch08-q0002–0007!).',
      },
    ],
    tables: [
      {
        title: 'IPv4 Address Classes Complete Reference',
        headers: ['Class', 'Leading Bits', 'First Octet Range', 'Default Mask', 'Usage'],
        rows: [
          ['Class A', '0', '0 – 127', '255.0.0.0 (/8)', 'Huge networks (10.x.x.x private, 127.x loopback)'],
          ['Class B', '10', '128 – 191', '255.255.0.0 (/16)', 'Medium–large orgs (172.16–31.x.x private)'],
          ['Class C', '110', '192 – 223', '255.255.255.0 (/24)', 'Small LANs (192.168.x.x private)'],
          ['Class D', '1110', '224 – 239', 'N/A', 'Multicast groups'],
          ['Class E', '1111', '240 – 255', 'N/A', 'Experimental / Reserved'],
        ],
      },
      {
        title: 'IPv4 vs IPv6 Comparison',
        headers: ['Feature', 'IPv4', 'IPv6'],
        rows: [
          ['Address Size', '32 bits (4 bytes)', '128 bits (16 bytes)'],
          ['Notation', 'Dotted Decimal (192.168.1.1)', 'Colon Hexadecimal (2001:db8::1)'],
          ['Base Header Size', 'Variable: 20 – 60 bytes', 'Fixed: 40 bytes (+ optional Extension Headers)'],
          ['Header Checksum', 'Present (recomputed every hop)', 'Removed (handled by L2/L4)'],
          ['Fragmentation', 'Done by sender AND routers (base header)', 'Done by sender ONLY (Fragmentation Extension Header)'],
          ['Broadcast', 'Supported', 'Replaced by Multicast & Anycast'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Decoding an IPv4 Hexadecimal Header Dump (PDF ch08-q0043–q0046 & ch08-q0361)',
        problem:
          'An IPv4 datagram arrives with hex header prefix `45000054000300002006...`. Find: (a) Header Size, (b) Total Datagram Size, (c) Efficiency, (d) Remaining Router Hops (TTL), and (e) Upper-Layer Protocol.',
        steps: [
          'Byte 0 (`45`): Version = 4 (IPv4); HLEN = 5 words -> Header Size = 5 × 4 = 20 bytes.',
          'Byte 1 (`00`): TOS = 0.',
          'Bytes 2–3 (`0054`): Total Length = 5×16 + 4 = 84 bytes.',
          'Payload = 84 − 20 = 64 bytes -> Efficiency = (64 / 84) × 100% = 76.19%.',
          'Bytes 4–7 (`0003 0000`): ID = 3, Flags = 0, Offset = 0.',
          'Byte 8 (`20`): TTL = 0x20 = 2×16 + 0 = 32 more router hops.',
          'Byte 9 (`06`): Protocol = 6 -> TCP!',
        ],
        finalAnswer: 'Header = 20 B, Total = 84 B, Efficiency = 76.19%, TTL = 32 hops, Protocol = TCP.',
      },
      {
        title: 'CIDR Subnetting Block 130.56.0.0/16 into 1024 Subnets (PDF ch08-q0002–q0007)',
        problem:
          'Organization has block 130.56.0.0/16 and needs 1024 subnets. Find: (a) Subnet mask, (b) Addresses per subnet, (c) First subnet range, (d) Last subnet range.',
        steps: [
          'Bits required for 1024 subnets: log₂(1024) = 10 bits -> new prefix = 16 + 10 = /26.',
          'Subnet mask for /26: 255.255.255.192 (since 11000000₂ = 192).',
          'Host bits left = 32 − 26 = 6 -> Addresses per subnet = 2⁶ = 64.',
          'First subnet (#0): 130.56.0.0 to 130.56.0.63.',
          'Last subnet (#1023): 130.56.255.192 to 130.56.255.255.',
        ],
        finalAnswer: 'Mask = 255.255.255.192 (/26); 64 addresses/subnet; First: 130.56.0.0–130.56.0.63; Last: 130.56.255.192–130.56.255.255.',
      },
    ],
    exceptionsAndSpecialCases: [
      'When translating an IPv6 header back to IPv4 (NAT-PT / Header Translation), the **IPv6 Flow Label is ignored / NOT considered** because IPv4 has no equivalent field (PDF ch08-q0308)!',
      'In MTU fragmentation (PDF ch08-q0365), remember every fragment carries its OWN 20-byte IPv4 header, and every non-final fragment\'s data payload MUST be a multiple of 8 bytes (e.g., for MTU 620 B, max data = 600 B, which is divisible by 8 -> Offset increments by 600/8 = 75)!',
    ],
    commonMisconceptions: [
      'Misconception: "Fixed part of IPv4 header is 50 bytes." Correction: Fixed part is **20 bytes** (min 20, max 60)!',
      'Misconception: "TOS (Type of Service) is used in IPv4 fragmentation." Correction: Only Identification, Flags, and Fragment Offset handle fragmentation — TOS is unrelated!',
    ],
    examTips: [
      'Memorize Protocol byte values: 1 = ICMP, 6 = TCP, 17 = UDP. Memorize common CIDR sizes: /24 = 256, /25 = 128 (.128), /26 = 64 (.192), /27 = 32 (.224), /28 = 16 (.240), /29 = 8 (.248), /30 = 4 (.252).',
      'Watch binary-to-decimal IP conversions (PDF ch08-q0368): 10000001 = 129, 00001011 = 11, 11101111 = 239 -> 129.11.11.239!',
    ],
    realWorldApplications: [
      'Cloud VPCs (AWS, Azure, GCP) rely heavily on CIDR/VLSM subnetting to carve private RFC 1918 spaces (`10.0.0.0/16`) into isolated public, private, and database subnets without wasting IPv4 addresses.',
    ],
    connectionsToOtherTopics: [
      'Support protocols (ARP, DHCP, ICMP) and Routing algorithms that move these IP datagrams across routers are covered next in Topic 08-06-02.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0002', 'ch08-q0003', 'ch08-q0004', 'ch08-q0005', 'ch08-q0007',
      'ch08-q0043', 'ch08-q0044', 'ch08-q0045', 'ch08-q0046', 'ch08-q0142',
      'ch08-q0281', 'ch08-q0286', 'ch08-q0288', 'ch08-q0290', 'ch08-q0301',
      'ch08-q0306', 'ch08-q0308', 'ch08-q0310', 'ch08-q0327', 'ch08-q0328',
      'ch08-q0329', 'ch08-q0330', 'ch08-q0334', 'ch08-q0336', 'ch08-q0342',
      'ch08-q0345', 'ch08-q0348', 'ch08-q0349', 'ch08-q0353', 'ch08-q0354',
      'ch08-q0356', 'ch08-q0357', 'ch08-q0358', 'ch08-q0359', 'ch08-q0361',
      'ch08-q0365', 'ch08-q0367', 'ch08-q0368', 'ch08-q0371', 'ch08-q0376',
      'ch08-q0378', 'ch08-q0380', 'ch08-q0381', 'ch08-q0384', 'ch08-q0386',
      'ch08-q0391', 'ch08-q0395', 'ch08-q0398', 'ch08-q0401', 'ch08-q0402',
      'ch08-q0404', 'ch08-q0407', 'ch08-q0411', 'ch08-q0412',
    ],
  },

  {
    subChapterId: '08-06',
    topicId: 'th-08-06-02',
    title: 'Network Support Protocols (ARP, RARP, ICMP, DHCP, NAT, Mobile IP) & Routing Algorithms (RIP/OSPF/BGP)',
    summaryIntro:
      'Complete Network Layer ecosystem: address resolution (ARP/RARP), diagnostics (ICMP/Ping), dynamic IP leasing (DHCP DORA), NAT & Mobile IP Care-of-Address, Static vs Dynamic routing, Distance Vector (RIP & Count-to-Infinity), Link State (OSPF), Path Vector (BGP), Hierarchical Routing table math, and Congestion policies.',
    definitions: [
      {
        term: 'ARP vs RARP',
        englishDefinition:
          'ARP (Address Resolution Protocol) dynamically resolves a known 32-bit logical IP address into its corresponding 48-bit physical MAC address on a LAN (broadcast ARP Request -> unicast ARP Reply). RARP (Reverse ARP) allows a diskless client broadcasting its MAC address to discover its IP address (now superseded by DHCP).',
        hinglishExplanation:
          'IP address pata hai, MAC address chahiye -> **ARP** (LAN par sabko puchhta hai "is IP ka MAC kaun hai?", jiska hota hai woh reply deta hai). MAC address pata hai, IP chahiye -> **RARP**!',
      },
      {
        term: 'DHCP (Dynamic Host Configuration Protocol — DORA)',
        englishDefinition:
          'An application/network configuration protocol (UDP ports 67/68) that supports BOTH automatic dynamic IP leasing and static/manual IP reservations, supplying IP, Subnet Mask, Default Gateway, and DNS server via the 4-step DORA handshake: Discover -> Offer -> Request -> Acknowledge (plus Release/Renewal).',
        hinglishExplanation:
          'Wi-Fi se connect hote hi phone ko apne aap IP address kaise mil jata hai? **DHCP** ke 4 steps (**DORA**) se: Client chillata hai **D**iscover -> Server deta hai **O**ffer -> Client bolta hai **R**equest -> Server pakka karta hai **A**CK! (Lease renew karte waqt seedha DHCPREQUEST -> DHCPACK chalta hai!)',
      },
      {
        term: 'ICMP (Internet Control Message Protocol)',
        englishDefinition:
          'An Internet-layer companion protocol to IP used for error reporting (Destination Unreachable, Time Exceeded, Source Quench) and network diagnostics (`ping` uses ICMP Echo Request & Echo Reply to measure packet loss and Round-Trip Time — RTT).',
        hinglishExplanation:
          'IP khud errors report nahi karta; ICMP IP ka error-messenger aur doctor hai! `ping` command ICMP use karke batata hai ki destination reachable hai ya nahi, kitna RTT delay laga, aur kitne packets loss hue.',
      },
      {
        term: 'Distance Vector (RIP) vs Link State (OSPF) vs Path Vector (BGP)',
        englishDefinition:
          'Distance Vector (Bellman-Ford, e.g., RIP) exchanges full routing tables periodically with immediate NEIGHBORS ONLY (suffers Count-to-Infinity problem; max hop count = 15). Link State (Dijkstra, e.g., OSPF) floods Link-State Packets (LSPs) to ALL routers in an AS to build a complete topology map (fast convergence, loop-free). Path Vector (BGP) is the Inter-Domain (EGP) protocol exchanging full AS-Paths between Autonomous Systems.',
        hinglishExplanation:
          'Distance Vector (RIP) = sirf padosi routers se apna poora table baantna (slow convergence, "Count to Infinity" bug!). Link State (OSPF) = sabko apne neighbors ki link cost batana taaki har router Dijkstra se shortest path nikal sake (fast!). BGP = alag-alag ISPs/countries (Autonomous Systems) ke beech routing!',
      },
    ],
    detailedContent: `### 1. NAT & Mobile IP Essentials

- **NAT (Network Address Translation):** Translates private LAN IPv4 addresses (\`192.168.x.x\`) into one or a few public routable IPv4 addresses at the edge router (PAT/NAPT maps port numbers too), conserving global IPv4 space.
- **Mobile IP (PDF \`ch08-q0302\`):** Solves the problem of a mobile host moving across networks while keeping its permanent Home IP address by using a Home Agent, a Foreign Agent, and a temporary **Care-of Address (CoA)** to tunnel packets to the mobile node's current location!

### 2. Static (Non-Adaptive) vs Dynamic (Adaptive) Routing

- **Non-Adaptive (Static) Routing:** Does **NOT** base routing decisions on real-time traffic or topology measurements (routes computed offline). Examples: Shortest Path static routes, **Flooding** (sends every incoming packet out on EVERY outgoing line except the one it arrived on — PDF \`ch08-q0324\`, \`q0283\`!).
- **Adaptive (Dynamic) Routing:** Dynamically adjusts to topology changes and traffic:
  - **Intra-Domain (IGP — inside one AS):** **RIP** (Distance Vector, Bellman-Ford, UDP port 520) and **OSPF** (Link State, Dijkstra, IP proto 89). *(PDF trap \`ch08-q0284\`: Saying "OSPF is based on distance-vector" is **INCORRECT**!)*
  - **Inter-Domain (EGP — between Autonomous Systems):** **BGP** (Border Gateway Protocol — Path Vector, runs over **TCP port 179**).
  - **Distance Vector Table Entry (\`ch08-q0383\`):** Stores destination, **Preferred Output Line**, and **Estimated Time/Distance**; updated by exchanging info with neighbors at **regularly scheduled intervals**.
  - **Fixing Count-to-Infinity:** Split Horizon, Poison Reverse, Triggered Updates, and max hop infinity = 16 (in RIP).
  - **DVMRP:** **Distance Vector Multicast Routing Protocol** (PDF \`ch08-q0319\`).

### 3. Hierarchical Routing Table Size Formula (Classic Tanenbaum / PDF Numerical!)

Instead of storing an entry for every single router in a massive network, Hierarchical Routing groups routers into **Regions** and **Clusters**:
- For a **3-level hierarchy** with C clusters, R regions per cluster, and N routers per region (total = C × R × N routers):
  **Entries per Router = N + (R − 1) + (C − 1)**
  *(Wait — verify both exact Tanenbaum variants!)*
  - **PDF \`ch08-q0344\`:** 720 routers = 8 clusters × 9 regions × 10 routers -> Entries = 10 (own region) + (9 − 1) (other regions in own cluster) + (8 − 1) (other clusters) = 10 + 8 + 7 = **25 entries**!
  - **PDF \`ch08-q0189\`:** 630 routers = 7 clusters × 9 regions × 10 routers -> Entries = 10 + (9 − 1) + (7 − 1) = 10 + 8 + 6 = **24 entries**!

### 4. Network-Layer Congestion Control Note

- Network-layer congestion policies include Packet Admission, Virtual Circuit admission, Choke Packets, Random Early Detection (RED), and Load Shedding. **Flow Control Policy** is a point-to-point/end-to-end Transport/DLL mechanism, **NOT** a network-layer congestion policy (PDF \`ch08-q0341\`)!`,
    keyPoints: [
      'ARP maps IP -> MAC; RARP maps MAC -> IP; DHCP assigns IP addresses (supports manual & automatic; DORA: Discover, Offer, Request, ACK).',
      'ICMP = Internet Control Message Protocol; `ping` summarizes packet loss & round-trip delay (RTT).',
      'Mobile IP solves mobility using a Care-of Address (CoA).',
      'Non-Adaptive routing (e.g., Flooding) ignores live traffic/topology; Flooding sends packet on every outgoing line except the arrival line.',
      'RIP = Distance Vector (Bellman-Ford, periodic neighbor updates, suffers Count-to-Infinity); OSPF = Link State (Dijkstra); BGP = Path Vector (Inter-AS).',
      '3-Level Hierarchical Routing table entries = Routers_in_Region + (Regions_in_Cluster − 1) + (Clusters − 1).',
    ],
    formulas: [
      {
        name: '3-Level Hierarchical Routing Table Entries',
        formula: 'Table Entries = N + (R − 1) + (C − 1)',
        variables: 'C = number of clusters, R = regions per cluster, N = routers per region',
        derivationOrNote: 'Each router stores all N routers in its own region, 1 entry for each of the other (R−1) regions in its cluster, and 1 entry for each of the other (C−1) clusters.',
        example: '720 routers (8 clusters × 9 regions × 10 routers) => 10 + 8 + 7 = 25 entries instead of 720! (PDF ch08-q0344!).',
      },
    ],
    tables: [
      {
        title: 'RIP vs OSPF vs BGP Routing Protocols',
        headers: ['Feature', 'RIP', 'OSPF', 'BGP'],
        rows: [
          ['Routing Type', 'Distance Vector (IGP)', 'Link State (IGP)', 'Path Vector (EGP)'],
          ['Core Algorithm', 'Bellman-Ford', 'Dijkstra\'s Shortest Path', 'Policy + AS-Path Selection'],
          ['Metric', 'Hop Count (max 15; 16 = ∞)', 'Cost (inverse bandwidth)', 'AS Path, Local Pref, Policy'],
          ['Updates Sent To', 'Immediate neighbors periodically', 'Flooded to ALL routers in Area', 'BGP peers on change'],
          ['Transport / Proto', 'UDP Port 520', 'Directly over IP (Proto 89)', 'TCP Port 179'],
          ['Count-to-Infinity?', 'YES (Major flaw)', 'No (Fast convergence)', 'No (AS-Path loop detection)'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [],
    workedExamples: [
      {
        title: 'Hierarchical Routing Table Reduction (PDF ch08-q0189 & ch08-q0344)',
        problem:
          'A subnet has 720 routers organized into a 3-level hierarchy: 8 clusters, each containing 9 regions of 10 routers. How many routing table entries does each router need?',
        steps: [
          'Entries for all routers in its own local region = 10.',
          'Entries for the other regions inside its own cluster = 9 − 1 = 8.',
          'Entries for the other remote clusters = 8 − 1 = 7.',
          'Sum total entries = 10 + 8 + 7 = 25 entries (a 96.5% reduction from 720!).',
        ],
        finalAnswer: '25 routing table entries per router.',
      },
    ],
    exceptionsAndSpecialCases: [
      'When renewing an existing DHCP lease (at T1 = 50% of lease time), the client skips Discover/Offer and unicasts DHCPREQUEST directly to the server -> server replies DHCPACK!',
      'Note on PDF `ch08-q0233` wording: Some exams loosely phrase ARP as "maps MAC and IP addresses"; always remember technically **ARP: IP -> MAC** and **RARP: MAC -> IP**!',
    ],
    commonMisconceptions: [
      'Misconception: "OSPF is a Distance Vector routing protocol." Correction: FALSE! **OSPF is Link State** (Dijkstra); **RIP is Distance Vector** (Bellman-Ford)!',
      'Misconception: "Flooding is a dynamic adaptive routing algorithm." Correction: Flooding is a **Static (Non-Adaptive)** routing algorithm!',
    ],
    examTips: [
      'Memorize DHCP sequence: **D**iscover -> **O**ffer -> **R**equest -> **A**CK (then Release/Renew).',
      'Remember exact PDF hits: Count-to-Infinity = Distance Vector; Care-of-Address = Mobile IP; DVMRP = Distance Vector Multicast Routing Protocol; Flooding = every outgoing line except arrival line.',
    ],
    realWorldApplications: [
      'Enterprise campuses run OSPF internally for sub-second link failover, while Tier-1 ISPs peer using BGP to stitch together the entire global Internet routing table (~1 million prefixes).',
    ],
    connectionsToOtherTopics: [
      'Above IP\'s best-effort host-to-host delivery sits the Transport Layer (TCP & UDP) for process-to-process communication — Topic 08-06-03.',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0145', 'ch08-q0186', 'ch08-q0189', 'ch08-q0196', 'ch08-q0197',
      'ch08-q0205', 'ch08-q0233', 'ch08-q0278', 'ch08-q0283', 'ch08-q0284',
      'ch08-q0302', 'ch08-q0304', 'ch08-q0315', 'ch08-q0317', 'ch08-q0319',
      'ch08-q0323', 'ch08-q0324', 'ch08-q0325', 'ch08-q0335', 'ch08-q0337',
      'ch08-q0339', 'ch08-q0341', 'ch08-q0344', 'ch08-q0351', 'ch08-q0352',
      'ch08-q0363', 'ch08-q0377', 'ch08-q0382', 'ch08-q0383', 'ch08-q0394',
      'ch08-q0396', 'ch08-q0403', 'ch08-q0417', 'ch08-q0419', 'ch08-q0421',
    ],
  },

  {
    subChapterId: '08-06',
    topicId: 'th-08-06-03',
    title: 'Transport Layer: Sockets, TCP vs UDP, Headers, 3-Way Handshake, Flow & Congestion Control',
    summaryIntro:
      'Complete Transport Layer engineering: Process-to-Process delivery via Sockets (IP + Port), UDP vs TCP headers & max payload math, TCP 3-Way Handshake & FIN teardown, Silly Window Syndrome (Nagle & Clark), and TCP Congestion Control (Slow Start, AIMD, Fast Retransmit).',
    definitions: [
      {
        term: 'Socket & Socket Address',
        englishDefinition:
          'A Socket is a software interface/endpoint of an inter-process communication flow across a computer network. A Socket Address is the exact combination of an IP Address and a 16-bit Port Number (e.g., `192.168.1.10:443`) uniquely identifying a process on a host.',
        hinglishExplanation:
          'IP address building ka pata batata hai, aur Port number us building ke andar exact flat/process (jaise Chrome browser ya MySQL server) ka number batata hai! **IP + Port = Socket Address**.',
      },
      {
        term: 'TCP (Transmission Control Protocol)',
        englishDefinition:
          'A connection-oriented, full-duplex, reliable, byte-stream Transport Layer protocol providing ordered delivery, error recovery (retransmission), Flow Control (Window Size / rwnd), and Congestion Control (cwnd). Header size: 20 bytes minimum (up to 60 bytes with options).',
        hinglishExplanation:
          'TCP bharosemand (reliable) courier service hai — pehle 3-Way Handshake se connection banata hai, har byte ka sequence number rakhta hai, khoya hua packet dobara bhejta hai, aur Flow + Congestion control dono sambhalta hai!',
      },
      {
        term: 'UDP (User Datagram Protocol)',
        englishDefinition:
          'A lightweight, connectionless, unreliable Transport Layer protocol with a tiny fixed 8-byte header (Source Port, Dest Port, Length, Checksum). Performs ONLY segment/datagram transmission and optional checksum — NO connection setup, NO retransmission, NO flow control, and NO congestion control!',
        hinglishExplanation:
          'UDP bina handshake aur bina guarantee ke super-fast postcard bhejne jaisa hai (sirf 8-byte header!). Yeh na flow control karta hai, na congestion control, na retransmission — isliye DNS, DHCP, TFTP, VoIP aur live gaming mein best hai.',
      },
      {
        term: 'Silly Window Syndrome (Nagle\'s & Clark\'s Algorithms)',
        englishDefinition:
          'A TCP throughput collapse where tiny 1-byte segments are repeatedly sent with 40 bytes of TCP+IP header overhead (97% waste!). Solved at the sender by Nagle\'s Algorithm (buffer small writes until ACK arrives or MSS fills) and at the receiver by Clark\'s Algorithm (do not advertise tiny window openings until half buffer or MSS is free).',
        hinglishExplanation:
          'Agar 1-1 byte data bhejne ke liye 40-byte ka bada header lagayeinge toh network waste hoga — isse Silly Window Syndrome kehte hain. Sender side par **Nagle\'s Algorithm** aur Receiver side par **Clark\'s Algorithm** iska ilaaj hain!',
      },
    ],
    detailedContent: `### 1. TCP Header Fields & Maximum Payload Calculation

- **Source Port (16 bits) & Destination Port (16 bits):** Identify communicating processes (0–65,535; Well-Known: 0–1023, Registered: 1024–49151, Ephemeral: 49152–65535).
- **Sequence Number (32 bits):** Byte number of the first data byte in this segment.
- **Acknowledgement Number (32 bits):** Cumulative ACK specifying the **NEXT byte expected** by the receiver (PDF \`ch08-q0287\`)!
- **HLEN (4 bits):** Header length in 4-byte words (5 = 20 B to 15 = 60 B).
- **6 Core Control Flags:**
  - **URG:** Urgent pointer valid. | **ACK:** Acknowledgement field valid. | **PSH:** Push data immediately to app.
  - **RST:** Abruptly reset/abort connection. | **SYN:** Synchronize sequence numbers (connection setup).
  - **FIN:** Sender has **NO MORE DATA to transmit** (graceful teardown — PDF \`ch08-q0338\`)!
- **Window Size (16 bits — rwnd):** Advertises receiver's available buffer space to enforce **TCP Flow Control** (PDF \`ch08-q0300\`)!
- **Maximum TCP Payload in IPv4 (PDF \`ch08-q0340\`):**
  Max IPv4 Datagram = 65,535 bytes − Min IPv4 Header (20 B) − Min TCP Header (20 B) = **65,495 bytes**!
  *(For UDP: 65,535 − 20 − 8 = **65,507 bytes**!)*

### 2. TCP 3-Way Handshake & Connection Termination

1. **Setup (3-Way Handshake):**
   - Client -> Server: **\`SYN\`** (seq = x) — consumes 1 sequence number.
   - Server -> Client: **\`SYN + ACK\`** (seq = y, ack = x + 1) — consumes 1 sequence number.
   - Client -> Server: **\`ACK\`** (ack = y + 1) — connection ESTABLISHED!
2. **Graceful Termination (4-Way Handshake):** Client sends \`FIN\` -> Server sends \`ACK\` (half-close) -> Server sends \`FIN\` -> Client sends \`ACK\` and enters \`TIME_WAIT\` (2 × MSL) so delayed packets cannot corrupt a new connection.
3. **TCP Server Port Sharing (\`ch08-q0362\`):** A single TCP server listening on port P (e.g., port 80) can handle thousands of concurrent clients simultaneously because each connection is uniquely identified by the **4-tuple**: \`(Client_IP, Client_Port, Server_IP, Server_Port)\`!

### 3. TCP Congestion Control Phases (RFC 5681)

Effective sending window = **min(rwnd, cwnd)**:
1. **Slow Start (Exponential Growth):** Starts with \`cwnd = 1 MSS\`, doubles every RTT (+1 MSS per ACK received) until \`cwnd\` reaches \`ssthresh\` (Slow Start Threshold).
2. **Congestion Avoidance (AIMD — Linear Growth):** Increases \`cwnd\` linearly by **+1 MSS per RTT** (Additive Increase).
3. **Congestion Detection & Response:**
   - **Timeout (Severe Congestion):** Set \`ssthresh = cwnd / 2\`, reset \`cwnd = 1 MSS\`, re-enter Slow Start!
   - **3 Duplicate ACKs (Fast Retransmit / Fast Recovery in TCP Reno):** Retransmit missing segment immediately without waiting for timeout; set \`ssthresh = cwnd / 2\`, set \`cwnd = ssthresh\` (Multiplicative Decrease — halves rate instead of dropping to 1!).`,
    keyPoints: [
      'Socket Address = IP Address + Port Number; Port specifies the communicating process on end systems.',
      'TCP = connection-oriented, reliable, handles BOTH Flow Control (Window Size) AND Congestion Control (cwnd); Min header = 20 B; Max IPv4 TCP payload = 65,495 bytes.',
      'UDP = connectionless, 8-byte header, performs ONLY segment transmission (NO flow control, NO congestion control, NO retransmission!).',
      'TCP ACK number specifies the NEXT byte expected; FIN flag signals sender has no more data to transmit.',
      'Silly Window Syndrome solutions: Nagle\'s Algorithm (sender) and Clark\'s Algorithm (receiver).',
      'TCP Congestion Control: Slow Start (exponential) -> Congestion Avoidance (linear AIMD) -> Fast Retransmit (on 3 dup ACKs) / Timeout reset to 1 MSS.',
    ],
    formulas: [
      {
        name: 'Maximum TCP & UDP Payload Inside IPv4',
        formula: 'Max TCP Payload = 65,535 − 20 (IP) − 20 (TCP) = 65,495 B   |   Max UDP Payload = 65,535 − 20 − 8 = 65,507 B',
        derivationOrNote: 'IPv4 Total Length is a 16-bit field (max 2¹⁶ − 1 = 65,535 bytes including IP header).',
        example: 'Direct match for PDF ch08-q0340: Maximum TCP segment payload = 65,495 bytes!',
      },
      {
        name: 'TCP Effective Sending Window',
        formula: 'Effective Window = min(rwnd, cwnd)',
        variables: 'rwnd = Receiver Advertised Window (Flow Control), cwnd = Congestion Window (Congestion Control)',
        derivationOrNote: 'Sender never exceeds either the receiver\'s buffer capacity or the network\'s safe congestion limit.',
      },
    ],
    tables: [
      {
        title: 'TCP vs UDP Comprehensive Comparison',
        headers: ['Feature', 'TCP', 'UDP'],
        rows: [
          ['Connection Type', 'Connection-Oriented (3-Way Handshake)', 'Connectionless'],
          ['Reliability & Ordering', 'Guaranteed (Seq, ACK, Retransmit)', 'Best-Effort (Unreliable, Unordered)'],
          ['Header Size', '20 – 60 bytes', 'Fixed 8 bytes'],
          ['Flow Control?', 'Yes (Window Size field)', 'No'],
          ['Congestion Control?', 'Yes (Slow Start, AIMD)', 'No'],
          ['Speed / Overhead', 'Slower, higher overhead', 'Faster, minimal overhead'],
          ['Classic Protocols', 'HTTP/HTTPS, FTP, SMTP, SSH, Telnet, BGP', 'DNS, DHCP, TFTP, SNMP, RIP, VoIP/RTP'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'TCP 3-Way Handshake (Connection Establishment)',
        caption: 'Synchronizes initial sequence numbers (ISNs) bidirectionally before data transfer begins.',
        ascii: `   CLIENT                                          SERVER (LISTEN)
     |                                                    |
     | -------- 1. SYN (seq = x) -----------------------> |
     |                                                    | (SYN_RCVD)
     | <------- 2. SYN + ACK (seq = y, ack = x + 1) ----- |
     |                                                    |
 (ESTABLISHED)                                            |
     | -------- 3. ACK (seq = x + 1, ack = y + 1) ------> | (ESTABLISHED)
     |                                                    |
     | <========== Full-Duplex Byte Stream =============> |`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'A classic PDF trap (ch08-q0369): "UDP handles congestion but not flow control" -> **FALSE**! UDP handles NEITHER flow control NOR congestion control; TCP handles BOTH!',
      'Note on PDF `ch08-q0360`: In standard TCP, Window Size IS a header field (used for flow control as confirmed in `ch08-q0300`); always check options carefully in case an older exam printed a typo key.',
    ],
    commonMisconceptions: [
      'Misconception: "TCP ACK number 500 means byte 500 was the last byte received." Correction: ACK = 500 means bytes up to 499 were received cleanly and byte **500 is the NEXT byte expected** (PDF ch08-q0287)!',
      'Misconception: "A server on port 80 can accept only one TCP client at a time." Correction: TCP identifies connections by the 4-tuple (SrcIP, SrcPort, DstIP, DstPort), so one server port serves thousands of clients simultaneously!',
    ],
    examTips: [
      'Direct PDF hits: Socket = IP + Port; Max TCP payload = 65,495 bytes; FIN = no more data; Window Size = Flow control; Silly Window Syndrome = Nagle + Clark; UDP work = Segment transmission ONLY!',
    ],
    realWorldApplications: [
      'HTTP/1.1 & HTTP/2 run over TCP for lossless web pages, whereas HTTP/3 (QUIC) builds custom congestion control and TLS directly on top of UDP to eliminate head-of-line blocking.',
    ],
    connectionsToOtherTopics: [
      'All Application Layer protocols running on top of TCP/UDP ports are mastered in our final topic 08-06-04!',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0217', 'ch08-q0219', 'ch08-q0276', 'ch08-q0285', 'ch08-q0287',
      'ch08-q0300', 'ch08-q0307', 'ch08-q0309', 'ch08-q0338', 'ch08-q0340',
      'ch08-q0343', 'ch08-q0360', 'ch08-q0362', 'ch08-q0364', 'ch08-q0366',
      'ch08-q0369', 'ch08-q0387', 'ch08-q0388', 'ch08-q0405', 'ch08-q0408',
      'ch08-q0420',
    ],
  },

  {
    subChapterId: '08-06',
    topicId: 'th-08-06-04',
    title: 'Application Layer Protocols (DNS, HTTP/HTTPS, SMTP/POP3/IMAP, FTP/TFTP, SSH/Telnet, SNMP) & Well-Known Ports',
    summaryIntro:
      'Complete Application Layer protocol encyclopedia: end-to-end web page fetch sequence, DNS resolution, HTTP/HTTPS, Email stack (SMTP, POP3, IMAP, MIME), File Transfer (FTP, TFTP, XMODEM), Remote Login (Telnet/SSH), SNMP, SIP, EDI (X.12), and the Master Well-Known Ports Table.',
    definitions: [
      {
        term: 'DNS (Domain Name System — Port 53)',
        englishDefinition:
          'A hierarchical distributed database mapping human-readable domain names (e.g., `www.ncert.nic.in`) to numeric IP addresses. A DNS Client is called a **DNS Resolver**. Uses UDP port 53 for standard queries and TCP port 53 for zone transfers/large replies.',
        hinglishExplanation:
          'Internet ki global Phonebook! Aap browser mein domain name likhte hain, aur aapke device ka **DNS Resolver** (client) DNS servers se uska exact IP address pata karke lata hai.',
      },
      {
        term: 'HTTP & HTTPS (Ports 80 & 443)',
        englishDefinition:
          'Hypertext Transfer Protocol (HTTP, TCP port 80) is the stateless request-response protocol used to transmit web pages on the World Wide Web. HTTPS (TCP port 443) runs HTTP over SSL/TLS encryption for confidentiality and server authentication.',
        hinglishExplanation:
          'Web browsing (WWW) ke liye HTTP (Port 80) use hota hai — yeh **Stateless** hota hai (server pichli request yaad nahi rakhta jab tak Cookies/Sessions use na hon). HTTPS (Port 443) mein SSL/TLS encryption jud jaata hai.',
      },
      {
        term: 'Email Protocols: SMTP, POP3, IMAP & MIME',
        englishDefinition:
          'SMTP (Simple Mail Transfer Protocol, TCP port 25) is a PUSH protocol used to SEND email from client to server and between mail servers (when a mail server sends mail to another mail server, it acts as an SMTP Client!). POP3 (Port 110) pulls/downloads email to one device; IMAP (Port 143) maintains a central synchronized mailbox repository accessible from ANY machine; MIME extends email to support multimedia attachments (images, audio, PDFs).',
        hinglishExplanation:
          'Mail BHEJNE ke liye **SMTP** (Port 25 — Push protocol). Mail PADHNE/LAANE ke liye **POP3** (Port 110 — download karke local rakhta hai) ya **IMAP** (Port 143 — server par central folder sync rakhta hai taaki phone aur laptop dono par same emails dikhein!). Photos/PDF attach karne ke liye **MIME**!',
      },
      {
        term: 'FTP vs TFTP',
        englishDefinition:
          'FTP (File Transfer Protocol) reliably uploads/downloads files over TWO separate TCP connections: Port 21 (Control connection — stays open) and Port 20 (Data connection — opens per file). TFTP (Trivial File Transfer Protocol, UDP port 69) is a stripped-down connectionless file transfer protocol with no authentication (used for network booting/routers).',
        hinglishExplanation:
          'FTP (TCP) reliable file upload/download karta hai 2 ports se — Port 21 commands ke liye aur Port 20 asli data ke liye. TFTP (UDP Port 69) iska lightweight bina password wala bhai hai.',
      },
    ],
    detailedContent: `### 1. Exact Packet Sequence When a Browser Opens a Web Page (Classic GATE/PDF \`ch08-q0370\`!)

When you type \`http://example.com\` into a browser (assuming empty caches):
1. **DNS Query (UDP 53)** -> Resolve \`example.com\` to its IPv4/IPv6 address.
2. **TCP SYN (3-Way Handshake on TCP 80)** -> Establish reliable connection to the web server.
3. **HTTP GET Request** -> Request the HTML web page over the established TCP socket.
*(Exact exam sequence: **DNS query -> TCP SYN -> HTTP GET request**!)*

### 2. Complete Application Layer Protocol Reference (Original PDF Coverage)

- **Remote Login:**
  - **Telnet (TCP Port 23):** Unencrypted plaintext virtual terminal remote login (insecure!).
  - **SSH (Secure Shell — TCP Port 22):** Encrypted secure remote terminal login & tunneling.
- **Network Management:** **SNMP (Simple Network Management Protocol — UDP Ports 161/162)** monitors and manages routers/switches/servers.
- **News / Discussion:** **NNTP (Network News Transfer Protocol — TCP Port 119)** powers **USENET News** (directly tested in PDF \`ch08-q0333\`!).
- **Multimedia Signaling:** **SIP (Session Initiation Protocol — Port 5060)** is an Application Layer protocol that establishes, manages, and terminates multimedia/VoIP sessions (PDF \`ch08-q0332\`!).
- **Legacy File & Business Standards Tested in PDFs:**
  - **XMODEM:** Classic serial file transfer protocol for uploading/downloading files between computers (PDF \`ch08-q0318\`).
  - **X.12 (ANSI X12):** Standard protocol for **Electronic Data Interchange (EDI)** exchanging machine-readable business documents (invoices, purchase orders — PDF \`ch08-q0320\`).
- **Exam Trap (\`ch08-q0416\`):** **RSVP (Resource Reservation Protocol)** is a Transport/Network-layer QoS signaling protocol, **NOT** an Application Layer protocol!
- **HTTPS Stack Alignment (\`ch08-q0350\`):** For a user browsing with SSL/HTTPS: Application = **HTTP**, Transport = **TCP**, Network = **IP**, Data Link = **Ethernet/PPP**!

### 3. DNS Record Types & HTTP Status Codes (Quick Bonus Review)

- **DNS Resource Records:** \`A\` (IPv4), \`AAAA\` (IPv6), \`MX\` (Mail Server), \`CNAME\` (Alias), \`NS\` (Authoritative Name Server), \`PTR\` (Reverse IP -> Domain).
- **HTTP Status Codes:** \`1xx\` Informational, \`2xx\` Success (\`200 OK\`), \`3xx\` Redirection (\`301 Moved Permanently\`), \`4xx\` Client Error (\`403 Forbidden\`, \`404 Not Found\`), \`5xx\` Server Error (\`500 Internal Server Error\`, \`503 Service Unavailable\`).`,
    keyPoints: [
      'Web fetch packet sequence: DNS Query -> TCP SYN -> HTTP GET Request.',
      'DNS Client = DNS Resolver (Port 53); HTTP = Stateless WWW protocol (Port 80); HTTPS = Port 443.',
      'SMTP (Port 25) sends mail (sending server acts as SMTP Client!); POP3 (Port 110) retrieves mail; IMAP (Port 143) maintains central multi-device server mailbox; MIME supports multimedia mail.',
      'FTP uses TCP Port 21 (Control) + Port 20 (Data); TFTP uses UDP Port 69; Telnet = TCP 23 (Remote Login); SSH = TCP 22; NNTP/USENET = TCP 119.',
      'SIP establishes/manages/terminates multimedia sessions; X.12 = EDI; XMODEM = serial file upload/download; RSVP is NOT an Application Layer protocol.',
    ],
    formulas: [],
    tables: [
      {
        title: 'Master Well-Known Ports & Protocols Table (Guaranteed Exam Marks!)',
        headers: ['Port #', 'Protocol', 'Transport', 'Primary Function'],
        rows: [
          ['20 / 21', 'FTP', 'TCP', 'File Transfer (20 = Data, 21 = Control)'],
          ['22', 'SSH', 'TCP', 'Secure encrypted remote login'],
          ['23', 'Telnet', 'TCP', 'Unencrypted remote login (Virtual Terminal)'],
          ['25', 'SMTP', 'TCP', 'Sending / pushing electronic mail'],
          ['53', 'DNS', 'UDP / TCP', 'Domain Name to IP resolution'],
          ['67 / 68', 'DHCP', 'UDP', 'Dynamic IP configuration (67 Server, 68 Client)'],
          ['69', 'TFTP', 'UDP', 'Trivial lightweight file transfer'],
          ['80', 'HTTP', 'TCP', 'World Wide Web browsing (Stateless)'],
          ['110', 'POP3', 'TCP', 'Retrieve/download email from server'],
          ['119', 'NNTP', 'TCP', 'USENET News groups'],
          ['143', 'IMAP', 'TCP', 'Centralized multi-device email access'],
          ['161 / 162', 'SNMP', 'UDP', 'Network device management & traps'],
          ['179', 'BGP', 'TCP', 'Inter-domain Internet routing'],
          ['443', 'HTTPS', 'TCP', 'Secure HTTP over SSL/TLS'],
        ],
      },
    ],
    codeSnippets: [],
    diagrams: [
      {
        title: 'End-to-End Email Delivery Architecture (SMTP + IMAP/POP3)',
        caption: 'SMTP pushes mail across servers; POP3/IMAP pulls mail to the recipient\'s client.',
        ascii: `[Sender UA] --SMTP(25)--> [Sender Mail Server] --SMTP(25)--> [Receiver Mail Server]
                                 (acts as SMTP Client!)                |
                                                                POP3(110) / IMAP(143)
                                                                       v
                                                                 [Receiver UA]`,
      },
    ],
    workedExamples: [],
    exceptionsAndSpecialCases: [
      'Remember Windows NT legacy exam fact (PDF ch08-q0392): Windows NT included a built-in TFTP *client*, while TFTP **server** support was only available via third-party tools!',
      'RTP is an Application-layer/transport-helper multimedia protocol while ICMP is an Internet-layer protocol in the TCP/IP model (PDF ch08-q0282).',
    ],
    commonMisconceptions: [
      'Misconception: "SMTP is used to download emails from a mailbox to your phone." Correction: SMTP is strictly a **PUSH** protocol for SENDING mail; **POP3** or **IMAP** is used to retrieve/read mail!',
      'Misconception: "FTP uses only Port 21." Correction: FTP uses TWO ports — Port 21 for Control commands and Port 20 for Data transfer!',
    ],
    examTips: [
      'Memorize Port match quadruplet from PDF `ch08-q0333`: **23 = Remote Login (Telnet), 25 = Email (SMTP), 80 = WWW (HTTP), 119 = USENET News (NNTP)**!',
      'Remember exact IMAP keyword: "maintain a **central repository** accessible from **any machine**" (ch08-q0312)!',
    ],
    realWorldApplications: [
      'Every time you open Gmail or a webpage, your device seamlessly chains DHCP (local IP), ARP (gateway MAC), DNS (UDP 53), TCP 3-Way Handshake (port 443), TLS encryption, and HTTP/HTTPS in under 150 milliseconds!',
    ],
    connectionsToOtherTopics: [
      'Completes the full 7-layer / 4-layer network journey from copper/fiber physics (08-03) through Ethernet/MAC (08-04/05) and IP/TCP (08-06-01..03) up to user applications!',
    ],
    references: CH08_REFS,
    pdfQuestionIds: [
      'ch08-q0275', 'ch08-q0277', 'ch08-q0279', 'ch08-q0280', 'ch08-q0282',
      'ch08-q0289', 'ch08-q0303', 'ch08-q0305', 'ch08-q0311', 'ch08-q0312',
      'ch08-q0313', 'ch08-q0314', 'ch08-q0316', 'ch08-q0318', 'ch08-q0320',
      'ch08-q0321', 'ch08-q0322', 'ch08-q0326', 'ch08-q0331', 'ch08-q0332',
      'ch08-q0333', 'ch08-q0346', 'ch08-q0347', 'ch08-q0350', 'ch08-q0355',
      'ch08-q0370', 'ch08-q0372', 'ch08-q0373', 'ch08-q0374', 'ch08-q0375',
      'ch08-q0379', 'ch08-q0385', 'ch08-q0389', 'ch08-q0390', 'ch08-q0392',
      'ch08-q0393', 'ch08-q0397', 'ch08-q0399', 'ch08-q0400', 'ch08-q0406',
      'ch08-q0409', 'ch08-q0410', 'ch08-q0413', 'ch08-q0414', 'ch08-q0415',
      'ch08-q0416', 'ch08-q0418',
    ],
  },
];

writeTheoryChapter({
  chapterId: '08',
  overview:
    'Computer Networks is one of the highest-weightage chapters in Bihar TRE 4.0 and UPPSC LT Grade Computer Science, comprising 412 original PDF MCQs across 6 subchapters (Book Pages 396–461). This complete textbook module covers Network Classifications & Topologies, Networking Devices by OSI Layer, ISO-OSI vs TCP/IP Reference Models, Signal Capacity (Nyquist & Shannon), Line Coding, Modulation, Multiplexing, Guided & Unguided Media, Switching Techniques, Framing, Error Detection/Correction (CRC & Hamming), ARQ Sliding Window Protocols, Multiple Access (ALOHA, CSMA/CD, CSMA/CA), IEEE 802 LAN Standards, IPv4/CIDR Subnetting & IPv6, Routing (RIP, OSPF, BGP), TCP/UDP Transport Engineering, and Application Layer Protocols & Well-Known Ports.',
  topics,
  learningChecklist: [
    'Classify PAN, LAN, MAN, WAN, VPN, Broadcast vs Point-to-Point networks, and recall ARPANET, ICANN, RFC, DSL, and IXP.',
    'Compute Mesh links n(n−1)/2 and ports (n−1), compare Bus/Star/Ring/Mesh/Tree topologies, and identify Simplex/Half/Full-Duplex modes.',
    'Map Repeater, Hub, Bridge, Switch, Router, Brouter, Gateway, NIC, and Modem to exact OSI layers and collision/broadcast domains.',
    'Recall all 7 OSI layers, their PDUs, Hop-to-Hop (L1–L3) vs Host-to-Host (L4–L7) split, and exact mapping onto the 4-layer TCP/IP stack.',
    'Solve Nyquist (2B log₂ L), Shannon (B log₂(1+SNR) with dB conversion), Bit/Baud Rate, Bandwidth-Delay Product, and FDM/TDM numericals.',
    'Differentiate Guided Media (UTP RJ-45, Coax RG ratings, Optical Fiber TIR) and Unguided Media (Radio, Microwave, Infrared).',
    'Compare Circuit, Message, Datagram, and Virtual Circuit switching; solve Bit Stuffing (0x7E), CRC modulo-2 division, and Hamming Code (2^r ≥ m+r+1).',
    'Calculate Stop-and-Wait, Go-Back-N (W_s = 2^k − 1), and Selective Repeat (W_s = 2^(k−1)) window sizes, efficiency η = W/(1+2a), and M/M/1 delay.',
    'Compute Pure/Slotted ALOHA throughput (18.4% / 36.8%) and CSMA/CD minimum frame size L_min = 2·T_p·B; recall Ethernet (48-bit MAC, 64–1518 B) & Wi-Fi (802.11).',
    'Decode IPv4 hex headers, solve CIDR/VLSM subnetting & IPv6 comparisons, contrast RIP/OSPF/BGP & ARP/DHCP/ICMP, trace TCP 3-way handshake/congestion control, and memorize all Well-Known Ports.',
  ],
  importantConceptsToRemember: [
    {
      category: 'Formula',
      title: 'Mesh Links, Crosspoints & Symmetric Keys',
      detail:
        'Full Mesh duplex links = n(n−1)/2 (ports = n−1); Full-duplex crosspoints (no self-loop) = n(n−1)/2; Symmetric secret keys for N users = N(N−1)/2.',
    },
    {
      category: 'Difference',
      title: 'OSI Devices & Domain Isolation',
      detail:
        'L1 Repeater/Hub (1 collision + 1 broadcast domain); L2 Bridge/Switch (breaks collision domains via MAC); L3 Router (breaks BOTH collision & broadcast domains via IP); L1–L7 Gateway (protocol/format translator).',
    },
    {
      category: 'Formula',
      title: 'Nyquist, Shannon, Bit/Baud & CSMA/CD Formulas',
      detail:
        'Nyquist: C = 2B log₂(L); Shannon: C = B log₂(1+SNR) with SNR = 10^(dB/10); Bit Rate = Baud × r (Diff Manchester Baud = 2×Bit Rate); CSMA/CD: L_min = 2·T_p·B.',
    },
    {
      category: 'Rule',
      title: 'Error Control & ARQ Window Sizes',
      detail:
        'Bit stuffing flag = 0x7E; Hamming parity bits: 2^r ≥ m+r+1 (32 data bits => 6 parity bits, corrects 1-bit error); GBN W_s = 2^k − 1 (4-bit => 15); SR W_s = W_r = 2^(k−1).',
    },
    {
      category: 'Formula',
      title: 'IPv4 CIDR Subnetting & Payload Caps',
      detail:
        'CIDR /n: 2^(32−n) addresses, 2^(32−n)−2 usable hosts; Max IPv4 datagram = 65,535 B; Max TCP payload = 65,495 B; IPv6 = 128-bit with fixed 40 B base header.',
    },
    {
      category: 'Fact',
      title: 'Special IPv4 Ranges & Classes',
      detail:
        'Class A (0–127), B (128–191), C (192–223), D (224–239 Multicast), E (240–255); 0.0.0.0 = Booting; 127.0.0.0/8 = Loopback; 169.254.0.1–255.254 = APIPA.',
    },
    {
      category: 'Difference',
      title: 'RIP vs OSPF vs BGP & TCP vs UDP',
      detail:
        'RIP = Distance Vector (Bellman-Ford, Count-to-Infinity); OSPF = Link State (Dijkstra); BGP = Path Vector (TCP 179). TCP = reliable + Flow & Congestion control; UDP = 8-B header, segment transmission only.',
    },
    {
      category: 'Fact',
      title: 'Must-Memorize Well-Known Ports',
      detail:
        'FTP 20/21, SSH 22, Telnet 23, SMTP 25, DNS 53, DHCP 67/68, TFTP 69, HTTP 80, POP3 110, NNTP 119, IMAP 143, SNMP 161/162, HTTPS 443.',
    },
  ],
  references: CH08_REFS,
});
