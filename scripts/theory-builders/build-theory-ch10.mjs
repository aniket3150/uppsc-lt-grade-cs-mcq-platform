// Builder for Chapter 10: Internet Technology, Web Design and Web Technology (Pages 501–525, 175 Original PDF MCQs)
// Grounded strictly in public/data/chapters/ch-10.json + standard CS textbooks & W3C/MDN standards.

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH10_REFERENCES = [
  'Robert W. Sebesta — Programming the World Wide Web (8th Edition, Pearson)',
  'Paul Deitel & Harvey Deitel — Internet & World Wide Web: How to Program (5th Edition, Pearson)',
  'Thomas A. Powell — HTML & CSS: The Complete Reference (5th Edition, McGraw-Hill)',
  'Marijn Haverbeke — Eloquent JavaScript (4th Edition, No Starch Press)',
  'MDN Web Docs (Mozilla Developer Network) — HTML5, CSS3, DOM, HTTP & JavaScript Specifications',
  'W3C (World Wide Web Consortium) — HTML5, CSS, XML 1.0, DTD & DOM Standards',
  'NCERT Class XII Computer Science & Informatics Practices — Computer Networks & Web Technologies',
];

const topics = [
  // =========================================================================
  // 10-01: Internet Technology, Protocol, Connectivity, Email & Current Trends (32 PDF Qs)
  // Topic 1 of 2: Internet, Packet Switching, ISPs, URL/URI/DNS, Protocols & Email
  // =========================================================================
  {
    subChapterId: '10-01',
    topicId: 'th-10-01-01',
    title: 'Internet Foundations, ARPANET, Packet Switching, ISPs, URL/URI/DNS, Core Protocols (HTTP/HTTPS/SSL/FTP/VoIP) & Email (SMTP/POP3/IMAP/MIME)',
    summaryIntro:
      'The Internet is a global "network of networks" born from military research (ARPANET) and powered by Packet Switching and TCP/IP protocols. This topic builds complete clarity over Internet connectivity (ISP gateways, DSL/Fiber/Wi-Fi), URL/URI/URN anatomy, DNS, HTTP/HTTPS/SSL, FTP/Telnet/SSH, VoIP & Video Conferencing, and the complete Email protocol stack (SMTP, POP3, IMAP, MIME).',
    definitions: [
      {
        term: 'Internet',
        englishDefinition:
          'A worldwide decentralized "network of networks" interconnecting billions of private, public, academic, business, and government networks using the TCP/IP protocol suite and Packet Switching.',
        hinglishExplanation:
          'Internet duniya bhar ke networks ka sabse bada network ("Network of Networks") hai. Iski shuruat 1969 mein US military/DoD ke ARPANET project (military intelligence & research communication) se hui thi, aur yeh **Packet Switching** par kaam karta hai.',
      },
      {
        term: 'Protocol',
        englishDefinition:
          'A formal set of rules, syntax, semantics, and timing conventions that governs how two or more computer systems communicate and exchange data over a network.',
        hinglishExplanation:
          'Protocol niyamon ka ek set (set of rules) hai jo batata hai ki do computers aapas mein data kaise bhejenge, samjhenge aur errors handle karenge — jaise HTTP, FTP, SMTP, TCP/IP.',
      },
      {
        term: 'ISP (Internet Service Provider)',
        englishDefinition:
          'An organization that acts as a gateway connecting individual users and enterprises to the global Internet backbone via broadband (DSL, Cable, Fiber FTTH), dial-up modems, cellular 4G/5G, or Wi-Fi.',
        hinglishExplanation:
          'ISP (jaise Jio, Airtel, BSNL) Internet tak pahunchne ka **gateway** hota hai — bina ISP ke aapka device global Internet se connect nahi ho sakta.',
      },
      {
        term: 'URL (Uniform Resource Locator) vs URI vs URN',
        englishDefinition:
          'A URI (Uniform Resource Identifier) uniquely identifies a resource. A URL (Uniform Resource Locator) is a URI that specifies both the resource\'s exact location on the Internet and the protocol to retrieve it (`scheme://domain:port/directory/filename?query#fragment`). A URN (Uniform Resource Name) names a resource persistently without giving a location (e.g., `urn:isbn:0451450523`).',
        hinglishExplanation:
          '**URL** ka full form hai **Uniform Resource Locator** — yeh Internet par kisi bhi resource (webpage, image, file) ka exact address batata hai. Ismein Protocol (`https`), Domain/Host (`example.com`), aur Directory & Filename (`/docs/notes.html`) teeno hote hain!',
      },
      {
        term: 'SSL / TLS (Secure Sockets Layer / Transport Layer Security)',
        englishDefinition:
          'Cryptographic protocols providing end-to-end encryption, server/client authentication (via digital certificates), and data integrity over TCP/IP — turning plain HTTP (port 80) into secure HTTPS (port 443).',
        hinglishExplanation:
          'SSL ka full form hai **Secure Sockets Layer** (iska modern upgraded roop TLS hai). Jab browser aur server ke beech data encrypted hokar jaata hai (`https://` aur padlock icon), woh SSL/TLS ki wajah se hota hai.',
      },
      {
        term: 'MIME (Multipurpose Internet Mail Extensions)',
        englishDefinition:
          'An Internet standard that extends the original 7-bit ASCII email format (SMTP) to support non-ASCII international character sets, images, audio, video, PDFs, and arbitrary binary attachments via Content-Type headers and Base64 encoding.',
        hinglishExplanation:
          'Purana SMTP sirf plain English (7-bit ASCII) text bhej sakta tha. **MIME (Multipurpose Internet Mail Extensions)** email ko photos, PDF attachments, audio, video aur Hindi/Unicode text bhejne ke layak banata hai!',
      },
    ],
    detailedContent: `### 1. Evolution of the Internet & Packet Switching
- **Origin (\`ch10-q0013\`)**: Initiated in 1969 by the U.S. Department of Defense's ARPA as **ARPANET** for resilient **military research / intelligence** communication capable of surviving partial network outages.
- **Switching Paradigm (\`ch10-q0025\`)**: The Internet operates on **Packet Switching** (not Circuit Switching like legacy landline phones!). Data is sliced into discrete packets that travel independently across routers and reassemble at the destination.
- **Connectivity Technologies**:
  - **Modem** (Modulator-Demodulator): Converts digital bits ↔ analog phone/cable signals.
  - **DSL / ADSL**: High-speed broadband over existing copper telephone lines.
  - **Fiber Optic (FTTH)**: Pulses of light over glass fibers offering Gbps speeds and ultra-low latency.
  - **Wi-Fi (IEEE 802.11)** & **4G/5G Mobile Broadband**: Wireless last-mile access through ISP gateways (\`ch10-q0012\`).

### 2. URL Anatomy, Special Schemes & Domain Name System (DNS)
Every complete **URL** contains three fundamental components (\`ch10-q0002\`, \`ch10-q0017\`):
1. **Protocol / Scheme**: e.g., \`http://\`, \`https://\`, \`ftp://\`, or **\`mailto:\`** (used specifically to trigger sending an electronic mail, e.g., \`mailto:info@college.edu\`, \`ch10-q0010\`!).
2. **Host / Domain Name** (plus optional \`:port\`): e.g., \`www.w3.org\`, \`cs.bihar.gov.in\`. Valid domain names use letters (\`a-z\`), digits (\`0-9\`), and hyphens (\`-\`, never at start/end of a label), separated by dots ending in a Top-Level Domain (\`.com\`, \`.org\`, \`.edu\`, \`.gov\`, \`.in\`, \`ch10-q0021\`).
3. **Directory Path & Filename** (plus optional \`?query=val\` and \`#fragment\`): e.g., \`/2026/syllabus/notes.html#unit1\`.

**DNS (Domain Name System, Port 53)** acts as the Internet's distributed phonebook, resolving human-friendly domain names (like \`www.google.com\`) into numeric IPv4/IPv6 addresses through recursive resolvers, Root servers, TLD servers, and Authoritative nameservers.

### 3. Essential Internet, Communication & Email Protocols
- **HTTP (Port 80)** & **HTTPS (Port 443)**: Stateless request-response application protocols used for accessing the **World Wide Web (WWW)** (\`ch10-q0019\`).
- **FTP (Ports 20 Data / 21 Control)**: Transfers files between client and server (SFTP runs encrypted over SSH port 22).
- **Telnet (Port 23)** vs **SSH (Port 22)**: Both provide remote terminal login; Telnet transmits credentials in **plaintext** (insecure), whereas **SSH** encrypts the entire session.
- **VoIP (Voice over Internet Protocol)**: Transmits real-time voice and interactive audio sessions over IP networks instead of traditional PSTN lines — ideal for conducting regular low-cost **interactive online training sessions** across distributed branches (\`ch10-q0016\`)!
- **Video Conferencing**: Enables geographically dispersed groups worldwide to see, talk, and collaborate interactively in real time (\`ch10-q0004\`).
- **Email Protocol Stack (\`ch10-q0118\`)**:
  - **SMTP (Simple Mail Transfer Protocol, Port 25 / 587)**: **Push** protocol used to **send** emails from client to server and relay between mail servers.
  - **POP3 (Post Office Protocol v3, Port 110 / 995 SSL)**: **Pull** protocol that downloads messages to a single device (typically deleting them from server).
  - **IMAP (Internet Message Access Protocol, Port 143 / 993 SSL)**: **Pull** protocol that synchronizes folders and keeps emails stored on the server across multiple devices (phone + laptop).
  - **MIME**: Enables multimedia attachments and non-ASCII text (\`ch10-q0022\`).
  - **Junk Mail / Spam**: Unsolicited, unclassified bulk email (\`ch10-q0117\`).`,
    keyPoints: [
      'Internet = global "network of networks", originally built for military intelligence/research (ARPANET), operating on Packet Switching.',
      'ISP (Internet Service Provider) acts as a gateway to the Internet.',
      'URL = Uniform Resource Locator: contains Protocol/Scheme + Domain/Host + Directory & Filename.',
      'mailto: URL scheme opens the default email client to compose/send email.',
      'HTTP (port 80) accesses WWW; SSL = Secure Sockets Layer (TLS modern) secures HTTP into HTTPS (port 443).',
      'Email stack: SMTP (send, port 25), POP3 (download/receive, port 110), IMAP (sync/receive, port 143), MIME = Multipurpose Internet Mail Extensions.',
      'VoIP carries real-time voice/interactive training over IP; Video Conferencing enables global group audio-video interaction.',
    ],
    tables: [
      {
        title: 'Core Internet & Email Protocols Summary',
        headers: ['Protocol', 'Full Form', 'Default Port(s)', 'Primary Role'],
        rows: [
          ['HTTP', 'HyperText Transfer Protocol', '80 (TCP)', 'Transfers web pages & REST APIs on WWW (plaintext)'],
          ['HTTPS', 'HTTP over SSL/TLS', '443 (TCP)', 'Encrypted, authenticated web communication'],
          ['DNS', 'Domain Name System', '53 (UDP/TCP)', 'Resolves domain names into IP addresses'],
          ['FTP', 'File Transfer Protocol', '20 (Data), 21 (Ctrl)', 'Uploads & downloads files between host & server'],
          ['Telnet', 'Teletype Network', '23 (TCP)', 'Unencrypted remote terminal login (legacy)'],
          ['SSH', 'Secure Shell', '22 (TCP)', 'Encrypted remote shell & secure file transfer (SFTP)'],
          ['SMTP', 'Simple Mail Transfer Protocol', '25 / 587 (TCP)', 'Sends/relays outgoing email messages (Push)'],
          ['POP3', 'Post Office Protocol v3', '110 / 995 (TCP)', 'Downloads incoming email to local client (Pull)'],
          ['IMAP', 'Internet Message Access Protocol', '143 / 993 (TCP)', 'Syncs & manages incoming email on server across devices'],
          ['MIME', 'Multipurpose Internet Mail Extensions', 'N/A (Format)', 'Encodes multimedia attachments & non-ASCII text in email'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'URL Anatomy & End-to-End Email Flow (SMTP + POP3/IMAP)',
        caption: 'URL breaks down into Scheme, Host, Port, Path, Query, and Fragment; Email pushes via SMTP and pulls via POP3/IMAP.',
        ascii: `=== ANATOMY OF A URL ===
  https://  www.example.edu  :443  /cs/notes.html  ?ch=10  #urls
  [Scheme]  [Domain / Host]  [Port] [Dir/Filename] [Query] [Fragment]

=== EMAIL PROTOCOL FLOW ===
  [Sender MUA] --SMTP(25/587)--> [Sender MTA] --SMTP--> [Receiver MTA]
                                                             |
                                                   POP3(110) / IMAP(143)
                                                             v
                                                       [Receiver MUA]`,
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking the Internet uses Circuit Switching because it runs over telephone/fiber lines. FALSE! The Internet strictly uses **Packet Switching** (ch10-q0025).',
      'Trap: Thinking SMTP is used to download/receive mail into your inbox. FALSE! SMTP only SENDS/relays mail; POP3 and IMAP retrieve mail.',
      'Trap: Confusing URI and URL. Every URL is a URI, but a URN is a URI that is NOT a URL (it gives a name, not a locator).',
    ],
    examTips: [
      'Direct acronyms tested verbatim: URL = Uniform Resource Locator (ch10-q0023); SSL = Secure Sockets Layer (ch10-q0018); MIME = Multipurpose Internet Mail Extensions (ch10-q0022).',
      'Internet switching = Packet Switching (ch10-q0025); Gateway to Internet = ISP (ch10-q0012); Initial use = Military intelligence (ch10-q0013).',
      'Email link URL scheme = `mailto:` (ch10-q0010); Unclassified/unsolicited email = Junk mail (ch10-q0117).',
    ],
    realWorldApplications: [
      'Enterprise Gmail/Outlook clients transmit via TLS-encrypted SMTP (port 587) with MIME Base64 attachments and sync across phones/laptops using IMAPS (port 993).',
    ],
    connectionsToOtherTopics: [
      'Connects directly to Web Browsers, Search Engines, Cookies, Wireframing & Cloud Computing in th-10-01-02.',
    ],
    pdfQuestionIds: [
      'ch10-q0001', 'ch10-q0002', 'ch10-q0004', 'ch10-q0007', 'ch10-q0008', 'ch10-q0010',
      'ch10-q0012', 'ch10-q0013', 'ch10-q0016', 'ch10-q0017', 'ch10-q0018', 'ch10-q0019',
      'ch10-q0021', 'ch10-q0022', 'ch10-q0023', 'ch10-q0025', 'ch10-q0031',
    ],
  },

  // =========================================================================
  // 10-01 Topic 2 of 2: Browsers, Search Engines, Cookies, Geolocation, Wireframes, Web 1/2/3 & Cloud
  // =========================================================================
  {
    subChapterId: '10-01',
    topicId: 'th-10-01-02',
    title: 'Web Browsers, Search Engines (Crawlers & WWWW), Cookies, Geolocation, Wireframes, Web 1.0/2.0/3.0 & Cloud Computing',
    summaryIntro:
      'While the Internet is the underlying global network infrastructure, the World Wide Web (WWW) is the hyperlinked information space running on top of it. This topic clarifies the crisp difference between Web Browsers and Search Engines, explains Cookies, Geolocation, Wireframing, Social APIs, online storage drives, Web 1.0 → 2.0 → 3.0 evolution, and Cloud Computing service models (IaaS, PaaS, SaaS).',
    definitions: [
      {
        term: 'Web Browser',
        englishDefinition:
          'A client software application (e.g., Chrome, Firefox, Safari, Edge, Opera, Internet Explorer) that fetches HTML/CSS/JS resources over HTTP/HTTPS and renders them into visual interactive web pages via its rendering engine.',
        hinglishExplanation:
          'Web Browser woh client software hai jo webpages ko kholkar screen par dikhata hai (Chrome, Firefox, Edge, IE). Dhyan do: **MINIX** ek Operating System hai aur **Acrobat Reader** ek PDF viewer hai — yeh web browsers NAHI hain!',
      },
      {
        term: 'Search Engine & Web Crawler',
        englishDefinition:
          'A specialized web program (e.g., Google, Bing, Yahoo, DuckDuckGo) that helps users locate information across the Web by continuously crawling pages (Web Crawler / Spider), building an inverted index, and ranking query matches.',
        hinglishExplanation:
          'Search Engine woh special program hai jo Web par documents/information dhoondhne mein madad karta hai. **Internet Explorer** ek Web Browser hai, Search Engine NAHI!',
      },
      {
        term: 'Cookie (HTTP Cookie)',
        englishDefinition:
          'A small piece of text data (typically ≤ 4 KB) sent by a web server and stored in the user\'s web browser to maintain state over stateless HTTP — identifying returning users, storing login session IDs, shopping carts, and preferences.',
        hinglishExplanation:
          'HTTP stateless hota hai (har request ke baad server user ko bhool jata hai). **Cookies** browser mein save hone wali chhoti text files hain jo returning user ki pehchan aur login session info yaad rakhti hain!',
      },
      {
        term: 'Wireframe',
        englishDefinition:
          'A low-fidelity visual blueprint or rough structural outline of a website created early in web design to show what content will appear on each page and how navigation flows between pages.',
        hinglishExplanation:
          'Website ka code likhne se pehle uska rough outline/skeleton sketch banana **Wireframing** kehlata hai — yeh dikhata hai ki har page par kaun sa content kahan hoga aur pages ke beech navigation kaise hoga.',
      },
      {
        term: 'Geolocation',
        englishDefinition:
          'A browser/web technology (HTML5 Geolocation API) that allows users to share their geographic location (latitude/longitude via GPS, Wi-Fi, or IP) with websites they explicitly trust.',
        hinglishExplanation:
          'Geolocation user ki permission se uski real-time location (jaise maps, food delivery, weather apps) trusted websites ke saath share karne ki suvidha deta hai.',
      },
    ],
    detailedContent: `### 1. Web Browser vs Search Engine (Classic Exam Trap!)
Students frequently mix up Browsers and Search Engines:
- **Web Browsers**: Google Chrome (Blink engine), Mozilla Firefox (Gecko), Apple Safari (WebKit), Microsoft Edge, Internet Explorer (Trident), Lynx (text-only), Mosaic (first popular graphical browser).
  - **NOT Browsers**: **MINIX** (Unix-like Operating System by Andrew Tanenbaum, \`ch10-q0005\`), **Acrobat Reader** (PDF viewer, \`ch10-q0026\`), Google/Bing (Search Engines).
- **Search Engines**: Google, Bing, Yahoo, Baidu, DuckDuckGo, and historically **WWWW — World Wide Web Worm** (one of the earliest 1994 web search engines, \`ch10-q0029\`!).
  - **NOT a Search Engine**: **Internet Explorer** (\`ch10-q0011\`) — it is a Web Browser!
- **How a Search Engine Works (3 Stages)**: (1) **Crawling** (bots/spiders follow hyperlinks), (2) **Indexing** (storing words in a giant inverted index), (3) **Ranking & Querying** (scoring relevance via algorithms like PageRank).

### 2. Web Trends, Social APIs, Online Drives & File Systems Tested in 10-01
- **Web 1.0 vs Web 2.0 vs Web 3.0**:
  - **Web 1.0 (1990s — Read-Only Web)**: Static HTML brochure sites, one-way publishing, dial-up portals.
  - **Web 2.0 (2000s — Read-Write Social Web)**: Dynamic AJAX apps, user-generated content (blogs, wikis, YouTube, Facebook), REST APIs, Cloud SaaS.
  - **Web 3.0 (Semantic / Intelligent / Decentralized Web)**: Machine-readable Semantic Web (RDF/OWL), AI personalization, and decentralized blockchain/Web3 architectures.
- **Social Network APIs (\`ch10-q0027\`)**: Analysts and third-party apps programmatically access structured social graph data via **Facebook APIs** (Graph API), X/Twitter APIs, etc.
- **Online Cloud Storage Drives (\`ch10-q0030\`)**: Services like **iDesk** (tested directly in \`ch10-q0030\`), Google Drive, Dropbox, and OneDrive act as browsable online storage drives from which files can be shared anywhere.
- **Cloud Computing Service Models (NIST)**:
  - **IaaS (Infrastructure as a Service)**: Rents virtualized hardware — VMs, storage, networks (e.g., AWS EC2, Google Compute Engine, Azure VMs).
  - **PaaS (Platform as a Service)**: Rents managed runtime + deployment platform so developers only deploy code (e.g., Heroku, Google App Engine, Vercel).
  - **SaaS (Software as a Service)**: Ready-to-use complete applications over the browser (e.g., Gmail, Microsoft 365, Salesforce, Google Docs).
- **File System Acronym Cross-Check (\`ch10-q0032\`)**: **NTFS** stands for **New Technology File System** (Microsoft Windows' journaling file system supporting permissions, encryption, and large files).`,
    keyPoints: [
      'Web Browsers render HTML pages (Chrome, Firefox, Edge, IE) — MINIX (OS) and Acrobat Reader (PDF viewer) are NOT browsers.',
      'Search Engines locate documents on the Web (Google, Bing, WWWW = World Wide Web Worm) — Internet Explorer is a browser, NOT a search engine.',
      'Cookies are small text files stored in the browser to identify returning users and keep login/session state.',
      'Geolocation lets users share their physical location with trusted websites.',
      'Wireframes produce a rough outline showing page content layout and navigation between pages.',
      'Cloud Computing models: IaaS (infrastructure/VMs), PaaS (app platform), SaaS (ready software apps).',
      'Web 1.0 = Static Read-Only; Web 2.0 = Dynamic Social Read-Write; Web 3.0 = Semantic/Intelligent/Decentralized.',
    ],
    tables: [
      {
        title: 'Evolution of the Web: Web 1.0 vs Web 2.0 vs Web 3.0',
        headers: ['Feature', 'Web 1.0 (Read-Only)', 'Web 2.0 (Social / Dynamic)', 'Web 3.0 (Semantic / Decentralized)'],
        rows: [
          ['Interaction', 'Static, one-way publishing', 'Interactive, user-generated content', 'Personalized, semantic & peer-to-peer'],
          ['Core Tech', 'Static HTML, CGI, GIFs', 'AJAX, JavaScript, REST APIs, Cloud', 'RDF/OWL, AI/LLMs, Blockchain/dApps'],
          ['Examples', 'Early Yahoo Directory, GeoCities', 'Wikipedia, YouTube, Facebook, Gmail', 'Knowledge Graphs, IPFS, Decentralized apps'],
        ],
      },
      {
        title: 'Cloud Computing Service Models: IaaS vs PaaS vs SaaS',
        headers: ['Model', 'You Manage', 'Cloud Provider Manages', 'Examples'],
        rows: [
          ['IaaS (Infrastructure)', 'OS, runtime, middleware, app, data', 'Physical servers, virtualization, storage, networking', 'AWS EC2, Azure VMs, GCE'],
          ['PaaS (Platform)', 'Application code & data only', 'OS, runtime, scaling, servers, networking', 'Google App Engine, Heroku, Render'],
          ['SaaS (Software)', 'User configuration & usage only', 'Entire software stack end-to-end', 'Gmail, Google Workspace, Salesforce'],
        ],
      },
    ],
    commonMisconceptions: [
      'Trap: Calling Internet Explorer or Chrome a "Search Engine". FALSE! They are Web Browsers; Google and Bing are Search Engines (ch10-q0011).',
      'Trap: Thinking Cookies are executable viruses/programs. FALSE! Cookies are plain small text key-value files stored by the browser (ch10-q0028).',
    ],
    examTips: [
      'Direct hits: NOT a browser = MINIX (ch10-q0005), Acrobat Reader (ch10-q0026); NOT a search engine = Internet Explorer (ch10-q0011).',
      'WWWW = World Wide Web Worm (ch10-q0029); Online browsable shared drive = iDesk (ch10-q0030); NTFS = New Technology File System (ch10-q0032).',
      'Wireframes show BOTH what content appears on pages AND navigation between pages (ch10-q0014, ch10-q0015).',
    ],
    realWorldApplications: [
      'Product design teams build wireframes in Figma/Balsamiq before frontend engineering, then deploy apps onto PaaS/Cloud platforms with cookie-based authentication.',
    ],
    connectionsToOtherTopics: [
      'Leads directly into HTML5, Tables, Forms, and CSS in Subchapter 10-02.',
    ],
    pdfQuestionIds: [
      'ch10-q0003', 'ch10-q0005', 'ch10-q0006', 'ch10-q0009', 'ch10-q0011', 'ch10-q0014',
      'ch10-q0015', 'ch10-q0020', 'ch10-q0024', 'ch10-q0026', 'ch10-q0027', 'ch10-q0028',
      'ch10-q0029', 'ch10-q0030', 'ch10-q0032',
    ],
  },

  // =========================================================================
  // 10-02: Web Publishing and Browsing, HTML, Programming Basics, Interactivity Tools (87 PDF Qs)
  // Topic 1 of 3: HTML Foundations, HTML5 Semantic Tags, Text Formatting, Links, Images & Maps
  // =========================================================================
  {
    subChapterId: '10-02',
    topicId: 'th-10-02-01',
    title: 'HTML & HTML5 Foundations: Document Structure, Semantic Elements, Text Formatting, Hyperlinks, Images & Image Maps',
    summaryIntro:
      'HTML (HyperText Markup Language), invented by Tim Berners-Lee and derived from SGML, defines the semantic structure of every webpage on the World Wide Web. Mastering HTML5 document anatomy (`<!DOCTYPE html>`, `<html>`, `<head>`, `<title>`, `<body>`), empty/void tags, semantic tags (`<nav>`, `<figure>`, `<meter>`, `<cite>`, `<abbr>`, `<bdo>`), hyperlinks (`href`, `#anchor`, `mailto:`), and Image Maps covers the single largest cluster of questions in Chapter 10.',
    definitions: [
      {
        term: 'HTML (HyperText Markup Language)',
        englishDefinition:
          'The standard declarative markup language (created by Tim Berners-Lee in 1991, derived from SGML) used to define the structure and semantic meaning of web pages using paired and void tags enclosed in angle brackets `< >`.',
        hinglishExplanation:
          'HTML (HyperText Markup Language) web pages ka skeleton/structure define karti hai. Sabse zaroori exam rule: **HTML ek Markup Language hai, Programming Language NAHI!** (Ismein loops ya conditional logic nahi hota).',
      },
      {
        term: 'Empty (Void / Singular) vs Container Elements',
        englishDefinition:
          'Container elements have an opening tag, inner content, and a closing tag (e.g., `<p>Hello</p>`, `<h1>Title</h1>`). Empty (void) elements have NO closing tag and cannot hold child content (e.g., `<br>`, `<hr>`, `<img>`, `<input>`, `<meta>`, `<link>`).',
        hinglishExplanation:
          'Jin tags ka closing tag hota hai woh **Container tags** hain (`<b>...</b>`), aur jinka koi closing tag nahi hota woh **Empty / Void tags** hain — jaise line break `<br>`, horizontal line `<hr>`, aur `<img>`!',
      },
      {
        term: 'Hyperlink & Internal Anchors',
        englishDefinition:
          'A clickable navigation link created using the anchor tag `<a href="destination">Text</a>` that jumps to another document (absolute/relative URL), an email client (`mailto:`), or a named bookmark within the same page (`href="#TOP"` linked to `id="TOP"` or legacy `name="TOP"`).',
        hinglishExplanation:
          'Hyperlink (`<a href="...">`) click karne par doosre webpage ya usi page ke kisi section par le jaata hai. Same page ke andar jump karne ko **Internal Linking** kehte hain — jisme `#` sign (jaise `href="#TOP"`) use hota hai!',
      },
      {
        term: 'Image Map (`<map>` & `<area>`)',
        englishDefinition:
          'A special HTML image linked via `usemap="#name"` to a `<map>` element containing `<area>` hotspots so that clicking different geometric regions (rect, circle, poly) of a single image navigates to different URLs.',
        hinglishExplanation:
          'Image Map ek aisi khas image hoti hai jiske alag-alag hisson (jaise Bharat ke map mein alag states) par click karne par alag-alag webpages khulte hain — iske liye `<map>` aur `<area>` tags use hote hain.',
      },
    ],
    detailedContent: `### 1. HTML Document Skeleton & Core Rules
- **Author & Origin**: Created by **Tim Berners-Lee** (\`ch10-q0036\`), derived from **SGML** (*Standard Generalized Markup Language*, \`ch10-q0121\`).
- **HTML5 Declaration (\`ch10-q0047\`)**: Every HTML5 document starts with \`<!DOCTYPE html>\` so the browser renders in Standards Mode rather than legacy Quirks Mode.
- **Root Element (\`ch10-q0035\`)**: \`<html> ... </html>\` wraps the entire page.
- **\`<head>\` Container (\`ch10-q0086\`)**: Holds metadata about the page (\`<title>\`, \`<meta>\`, \`<link>\`, \`<style>\`, \`<script>\`).
  - **\`<title>\` Tag (\`ch10-q0067\`)**: ALWAYS goes **inside** \`<head>\` (NEVER outside!). It sets the browser tab/window title, default bookmark name, and search-engine headline.
- **\`<body>\` Tag & Legacy Link Color Attributes**:
  - \`link\` = unvisited link color; \`alink\` = active link color (while pressed); **\`vlink\`** = **visited link color (after the mouse has clicked on it)** (\`ch10-q0088\`).
- **Attribute Rule (\`ch10-q0077\`)**: Attributes are **ALWAYS specified in the START (opening) tag** as \`name="value"\` — NEVER in the end tag!
- **HTML Comments (\`ch10-q0085\`)**: \`<!-- This is an HTML comment -->\`.

### 2. Headings, Text Formatting & HTML5 Semantic Tags (Direct Exam Checklist!)
- **Headings**: HTML supports exactly **6 levels**: \`<h1>\` (largest / most important title, \`ch10-q0039\`, \`ch10-q0114\`) down to \`<h6>\` (smallest) (\`ch10-q0061\`).
- **Line Break & Horizontal Rule**:
  - \`<br>\`: Empty/void tag that inserts a **line break** (\`ch10-q0050\`, \`ch10-q0052\`, \`ch10-q0083\`).
  - \`<hr>\`: Empty tag creating a **horizontal line / thematic section break** (\`ch10-q0102\`). Legacy HTML4 attributes were \`align\`, \`size\`, \`width\`, and \`noshade\` — **\`SHADE\` is NOT a valid \`<hr>\` attribute** (\`ch10-q0087\`)!
- **Text Formatting Tags Tested Directly in PDF**:
  - \`<b>\` (bold face, \`ch10-q0040\`) and \`<strong>\` (semantic strong importance)
  - \`<sup>\` (**superscript**, e.g., $x^2$, \`ch10-q0044\`) and \`<sub>\` (**subscript**, e.g., $H_2O$, \`ch10-q0048\`)
  - \`<del>\` (deleted text rendered with strikethrough) and \`<ins>\` (inserted text rendered underlined, \`ch10-q0049\`: \`<p>This is <del>WEB</del> <ins>HTML</ins> Page</p>\`)
  - \`<abbr title="Border Security Force">BSF</abbr>\`: Displays an abbreviation with a **hover tooltip** showing its full expansion (\`ch10-q0051\`)!
  - \`<cite>\`: Marks up **titles of creative works** (books, movies, paintings, songs, \`ch10-q0045\`).
  - \`<bdo dir="rtl">\`: **Bi-Directional Override** — explicitly changes the current text directionality (LTR ↔ RTL, \`ch10-q0053\`).
  - \`<address>\`: Surrounds contact/signature information of the document's author/owner (\`ch10-q0092\`).
- **HTML5 Structural & Media Semantic Tags**:
  - \`<header>\`, \`<footer>\`, \`<main>\`, \`<section>\`, \`<article>\`, \`<aside>\`
  - **\`<nav>\`**: Encapsulates a major group of navigation links (\`ch10-q0054\`).
  - **\`<figure>\`** (with \`<figcaption>\`): Encapsulates self-contained images, diagrams, graphs, and compound objects with captions (\`ch10-q0055\`).
  - **\`<meter value="0.8">80% Completed</meter>\`**: Renders a **scalar measurement gauge** within a known range (attributes: \`value\`, \`min\`, \`max\`, \`low\`, \`high\`, \`optimum\`, \`ch10-q0046\`). Fallback inner text shows only in legacy non-supporting browsers!
  - \`<audio>\`, \`<video>\`, \`<canvas>\`, \`<svg>\`, and \`<embed>\` (note: **\`<embed>\` does NOT have a \`name\` attribute** in HTML5, \`ch10-q0103\`!).

### 3. Hyperlinks, Images (\`alt\`) & Web Publishing Tools
- **All 4 Valid \`<a href>\` Usages (\`ch10-q0113\`)**:
  1. Absolute URL: \`<a href="https://w3c.org/test.html">Test</a>\`
  2. Root-relative / Relative path: \`<a href="/HTML/test.html">Test</a>\`
  3. Email link (\`ch10-q0042\`): \`<a href="mailto:pqr@example.com">Write email</a>\`
  4. Internal fragment link (\`ch10-q0089\`, \`ch10-q0104\`, \`ch10-q0109\`): \`<a href="#TOP">Back to Top</a>\` jumping to \`<a name="TOP">\` (HTML4) or \`id="TOP"\` (HTML5).
- **Images**: \`<img src="logo.png" alt="College Logo">\` (\`ch10-q0037\`).
  - Why **\`alt\`** is mandatory (\`ch10-q0105\`, \`ch10-q0110\`, \`ch10-q0124\`): (1) Displays fallback text if the image fails to load or user disables images, (2) Read aloud by screen readers for visually impaired users (Web Accessibility), and (3) Indexed by Search Engines (SEO)!
- **Web Publishing Tools**: WYSIWYG editors like **Adobe GoLive** (\`ch10-q0057\`), Adobe Dreamweaver, Microsoft FrontPage, and modern editors like VS Code.`,
    keyPoints: [
      'HTML = HyperText Markup Language (by Tim Berners-Lee, derived from SGML) — it is a Markup Language, NOT a programming language!',
      'Root tag = <html>; HTML5 declaration = <!DOCTYPE html>; <head> holds metadata; <title> MUST be inside <head>.',
      'HTML attributes are ALWAYS written in the START tag, NEVER the end tag.',
      '6 heading levels: <h1> (largest) to <h6> (smallest). Empty/void tags: <br>, <hr>, <img>, <input>, <meta>.',
      'HTML5 exam tags: <nav> (links), <figure> (images/graphs), <meter> (scalar gauge), <cite> (work titles), <abbr title="..."> (tooltip), <bdo> (text direction), <address> (author signature), <del>/<ins>, <sup>/<sub>.',
      '<img src="..." alt="...">: alt provides fallback text when image cannot load, accessibility for screen readers, and SEO.',
      'Internal linking uses href="#ID" (or href + name in HTML4); Email link uses href="mailto:...".',
      '<map> defines clickable hotspots on an Image Map; Adobe GoLive is a Web Publishing Tool.',
    ],
    tables: [
      {
        title: 'High-Yield HTML & HTML5 Elements Reference',
        headers: ['Tag', 'Type', 'Primary Purpose', 'Key Attributes / Exam Note'],
        rows: [
          ['<!DOCTYPE html>', 'Declaration', 'Triggers HTML5 Standards Mode', 'Must be very first line of HTML5 file'],
          ['<h1> ... <h6>', 'Container', '6 levels of section headings', '<h1> is largest; <h6> is smallest'],
          ['<br> / <hr>', 'Empty (Void)', 'Line break / Horizontal section break', 'No closing tag; SHADE is NOT valid on <hr>'],
          ['<a href="...">', 'Container', 'Hyperlink (external, internal #, mailto:)', 'Legacy <body> vlink sets visited link color'],
          ['<img src="" alt="">', 'Empty (Void)', 'Embeds raster/vector image', 'alt = fallback text + accessibility + SEO'],
          ['<map> + <area>', 'Container/Void', 'Defines clickable Image Map regions', 'Linked to <img> via usemap="#mapname"'],
          ['<sup> / <sub>', 'Container', 'Superscript (x^2) / Subscript (H_2O)', 'Inline text positioning'],
          ['<del> / <ins>', 'Container', 'Deleted (strikethrough) / Inserted (underline)', 'Shows document revision edits'],
          ['<abbr title="...">', 'Container', 'Abbreviation with hover tooltip', 'title attribute displays full expansion'],
          ['<cite> / <address>', 'Container', 'Title of creative work / Author contact', 'Semantic HTML5 metadata'],
          ['<bdo dir="rtl">', 'Container', 'Overrides current text directionality', 'Bi-Directional Override (ltr / rtl)'],
          ['<nav> / <figure>', 'Container', 'Navigation link group / Image+caption unit', 'Core HTML5 semantic layout tags'],
          ['<meter value="0.8">', 'Container', 'Scalar gauge within known min..max range', 'Attributes: value, min, max, low, high, optimum'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Complete Semantic HTML5 Document Demonstrating Key Exam Tags',
        language: 'html',
        code: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>HTML5 Semantic Showcase</title>
</head>
<body id="TOP">
  <!-- Navigation Links -->
  <nav>
    <a href="#summary">Summary</a> |
    <a href="mailto:prof@csacademy.edu">Email Professor</a>
  </nav>

  <h1>Web Design Fundamentals</h1>
  <p>Water is H<sub>2</sub>O and E = mc<sup>2</sup>.</p>
  <p>We love <abbr title="Border Security Force">BSF</abbr> and read <cite>The Art of Computer Programming</cite>.</p>
  <p>This is <del>WEB</del> <ins>HTML5</ins> Page. <bdo dir="rtl">HELLO</bdo></p>

  <figure id="summary">
    <img src="architecture.png" alt="Three-Tier Web Architecture Diagram">
    <figcaption>Fig 1: Standard Web Architecture</figcaption>
  </figure>

  <p>Task Completion Status: <meter value="0.8" min="0" max="1">80% Completed</meter></p>
  <hr>
  <address>Authored by Dept. of Computer Science | <a href="#TOP">Back to Top</a></address>
</body>
</html>`,
        output: `Renders heading "Web Design Fundamentals", H₂O & mc², tooltip "Border Security Force" on hovering BSF, strikethrough WEB + underlined HTML5, reversed text "OLLEH", figure with alt-protected image, 80% progress meter gauge, horizontal rule, and author address with Back-to-Top internal anchor.`,
        explanation:
          'Covers over 20 distinct original PDF MCQs in one verified HTML5 file: <!DOCTYPE html>, <title> inside <head>, <!-- comment -->, <nav>, mailto:, <sub>/<sup>, <abbr title>, <cite>, <del>/<ins>, <bdo>, <figure>, <img alt>, <meter>, <hr>, <address>, and internal #TOP anchor.',
      },
    ],
    commonMisconceptions: [
      'Trap: "HTML is a programming language." FALSE! HTML is a **Markup Language** for structuring documents; JavaScript is the browser programming language (ch10-q0056).',
      'Trap: "Attributes can be placed inside the closing tag like `</p align="center">`." FALSE! Attributes ALWAYS go inside the opening/start tag (ch10-q0077).',
      'Trap: "The `<title>` tag goes outside `<head>`." FALSE! `<title>` MUST be nested inside `<head>` (ch10-q0067).',
    ],
    examTips: [
      'Watch `<abbr title="...">` for tooltips (ch10-q0051), `<bdo>` for text directionality (ch10-q0053), `<cite>` for work titles (ch10-q0045), `<nav>` for link groups (ch10-q0054), `<figure>` for images/graphs (ch10-q0055), and `<meter>` for scalar completion gauge (ch10-q0046).',
      'Visited link color attribute on `<body>` = `VLINK` (ch10-q0088); Non-attribute of `<hr>` = `SHADE` (ch10-q0087); Tag without `name` attribute = `<embed>` (ch10-q0103).',
      'HTML author = Tim Berners-Lee (ch10-q0036); Root tag = `<html>` (ch10-q0035); Largest heading = `<h1>` (ch10-q0039, ch10-q0114); Total heading levels = 6 (ch10-q0061).',
    ],
    realWorldApplications: [
      'Accessible government portals (WCAG 2.1) mandate semantic `<nav>`, `<main>`, `<figure>`, and descriptive `<img alt>` attributes so assistive screen readers navigate effortlessly.',
    ],
    connectionsToOtherTopics: [
      'HTML Lists, Tables, Forms, Frames, DHTML, and the DOM Tree follow immediately in th-10-02-02.',
    ],
    pdfQuestionIds: [
      'ch10-q0033', 'ch10-q0034', 'ch10-q0035', 'ch10-q0036', 'ch10-q0037', 'ch10-q0039',
      'ch10-q0040', 'ch10-q0042', 'ch10-q0043', 'ch10-q0044', 'ch10-q0045', 'ch10-q0046',
      'ch10-q0047', 'ch10-q0048', 'ch10-q0049', 'ch10-q0050', 'ch10-q0051', 'ch10-q0052',
      'ch10-q0053', 'ch10-q0054', 'ch10-q0055', 'ch10-q0056', 'ch10-q0057', 'ch10-q0058',
      'ch10-q0059', 'ch10-q0061', 'ch10-q0067', 'ch10-q0069', 'ch10-q0072', 'ch10-q0077',
      'ch10-q0083', 'ch10-q0085', 'ch10-q0086', 'ch10-q0087', 'ch10-q0088', 'ch10-q0089',
      'ch10-q0092', 'ch10-q0097', 'ch10-q0099', 'ch10-q0100', 'ch10-q0102', 'ch10-q0103',
      'ch10-q0104', 'ch10-q0105', 'ch10-q0109', 'ch10-q0110', 'ch10-q0113', 'ch10-q0114',
      'ch10-q0115', 'ch10-q0116', 'ch10-q0117', 'ch10-q0118',
    ],
  },

  // =========================================================================
  // 10-02 Topic 2 of 3: HTML Lists, Tables, Forms (GET vs POST), Frames, DHTML & DOM Tree
  // =========================================================================
  {
    subChapterId: '10-02',
    topicId: 'th-10-02-02',
    title: 'HTML Lists, Tables (rowspan/colspan, cellpadding/cellspacing), Forms (GET vs POST), Frames, DHTML & DOM Tree',
    summaryIntro:
      'Structured data presentation and user input are driven by HTML Lists (`<ul>`, `<ol>`, `<dl>`), Tables (`<table>`, `<tr>`, `<td>`, `rowspan`, `colspan`, `cellpadding`), Forms (`<form>`, `<input>` with GET vs POST), Frames/Iframes, DHTML (HTML + CSS + JS + DOM), and the parent-child DOM Tree hierarchy.',
    definitions: [
      {
        term: 'Cellpadding vs Cellspacing (HTML Tables)',
        englishDefinition:
          '`cellpadding` specifies the internal space (in pixels) between a table cell\'s border/edge and its content. `cellspacing` specifies the external gap between adjacent table cells.',
        hinglishExplanation:
          'Bahut baar poochha jaane wala difference: **`cellpadding`** = cell ke border aur uske andar likhe text/data ke beech ki jagah (andar ki padding); **`cellspacing`** = do alag-alag cells ke beech ki doori!',
      },
      {
        term: 'DHTML (Dynamic HTML)',
        englishDefinition:
          'An umbrella term (NOT a separate programming language!) combining static HTML, CSS, client-side scripting (JavaScript), and the DOM to create dynamic, animated, interactive web pages without server reloads.',
        hinglishExplanation:
          'DHTML mein "D" ka matlab **Dynamic** hai. Yaad rakho: **DHTML koi alag programming language NAHI hai** — yeh HTML + CSS + JavaScript + DOM ka combination hai!',
      },
      {
        term: 'DOM (Document Object Model) Tree',
        englishDefinition:
          'A language-independent tree representation of an HTML or XML document built by the browser parser, modeling every element, attribute, and text node in a strict Parent-Child hierarchical relationship.',
        hinglishExplanation:
          'Browser HTML code ko padhkar RAM mein ek ulte ped (tree) jaisa structure banata hai jise **DOM Tree** kehte hain — ismein har nested tag apne outer tag se **Parent-Child relationship** mein juda hota hai!',
      },
    ],
    detailedContent: `### 1. HTML Lists (3 Standard Types)
1. **Unordered List (\`<ul>\` + \`<li>\`)**: Bulleted items (\`ch10-q0041\`, \`ch10-q0112\`). Bullet styles: **\`disc\`** (closed/filled circle — default), **\`circle\`** (open circle), and **\`square\`**.
2. **Ordered List (\`<ol>\` + \`<li>\`)**: Numbered/sequenced items (\`ch10-q0078\`). Uses the **\`type\` attribute** to change numbering sequence (\`ch10-q0101\`): \`1\` (default numbers), \`A\` (uppercase letters A, B, C), \`a\` (lowercase), \`I\` (uppercase Roman), \`i\` (lowercase Roman), plus \`start="5"\`.
   - *Note*: Unordered (\`<ul>\`) and Ordered (\`<ol>\`) lists share identical \`<li>\` child elements (\`ch10-q0095\`).
3. **Description / Definition List (\`<dl>\`, \`<dt>\`, \`<dd>\`)**: Pairs each term (\`<dt>\`) with its description (\`<dd>\`).

### 2. HTML Tables — Structure, Spanning, Padding & Alignment
- Core elements: \`<table>\`, \`<tr>\` (table row), \`<th>\` (header cell — bold & centered), **\`<td>\`** (table data cell, \`ch10-q0074\`), \`<caption>\`, \`<thead>\`, \`<tbody>\`, \`<tfoot>\`.
- **Column Groups (\`ch10-q0060\`)**: The **\`span\`** attribute on \`<colgroup>\` / \`<col>\` defines how many columns a column group spans.
- **Merging Cells**:
  - \`colspan="N"\`: Merges $N$ cells horizontally across columns.
  - \`rowspan="N"\`: Merges $N$ cells vertically across rows.
- **Spacing**:
  - **\`cellpadding\`**: Distance between cell border/edge and its content (\`ch10-q0038\`, \`ch10-q0106\`, \`ch10-q0111\`).
  - **\`cellspacing\`**: Distance between neighboring cells.
- **Alignment**:
  - Legacy HTML4 vertical alignment: \`valign="top|middle|bottom"\` (note older MCQ \`ch10-q0093\` uses \`valign\`; modern HTML5 deprecates \`valign\`!).
  - **Modern HTML5/CSS Alignment (\`ch10-q0096\`)**: \`<td style="text-align: center; vertical-align: middle;">BASH</td>\` controls BOTH horizontal (\`text-align\`) and vertical (\`vertical-align\`) alignment cleanly!

### 3. HTML Forms, Input Controls & GET vs POST
- **Form Limit (\`ch10-q0070\`)**: A single webpage can contain **NO LIMIT (unlimited)** \`<form>\` elements (though forms must not be nested inside one another!).
- **Key Form Elements**: \`<form action="/submit" method="POST">\`, \`<input type="text|password|email|number|radio|checkbox|date|file|submit|reset|hidden">\`, \`<select>/<option>\`, \`<textarea>\`, \`<label for="...">\`, \`<button>\`.
- **GET vs POST**:
  - **GET**: Appends form data to the URL query string (\`?user=ram&age=20\`), visible in browser history/bookmarks, limited length (~2 KB), idempotent (safe for searches/reads), **NEVER use for passwords!**
  - **POST**: Sends form data inside the HTTP request body, invisible in URL bar, no strict size limit, supports file uploads (\`multipart/form-data\`), required for login, payments, and state-changing writes!

### 4. Frames (Legacy HTML4) vs \`<iframe>\` (HTML5) & \`<script>\` Embedding
- Legacy HTML4 used \`<frameset rows/cols>\` and \`<frame src="..." frameborder="0|1">\` (where **\`frameborder\`** specifies whether a frame's border is visible or hidden, \`ch10-q0107\`). HTML5 removed \`<frameset>\`/\`<frame>\` in favor of inline frames \`<iframe>\` and CSS Flexbox/Grid!
- JavaScript is embedded inside HTML using the **\`<script> ... </script>\`** tag pair (\`ch10-q0062\`, \`ch10-q0082\`, \`ch10-q0090\`).`,
    keyPoints: [
      'Unordered list (<ul>) bullets: disc (closed circle), circle (open circle), square; Ordered list (<ol>) uses type="1|A|a|I|i".',
      '<td> defines table data cell; <tr> defines table row; span attribute defines columns in a column group.',
      'cellpadding = space between cell edge/border and its content; cellspacing = space between adjacent cells.',
      'HTML5 table cell centering uses CSS: style="text-align: center; vertical-align: middle;".',
      'There is NO maximum limit on the number of <form> elements on a webpage.',
      'GET exposes parameters in URL (for reads/search); POST sends payload in HTTP body (for sensitive data/writes/uploads).',
      'DHTML = Dynamic HTML (HTML + CSS + JS + DOM) — NOT a programming language!',
      'DOM Tree reflects HTML element hierarchy strictly as a Parent-Child relationship.',
    ],
    tables: [
      {
        title: 'HTTP Form Submission: GET vs POST',
        headers: ['Feature', 'GET Method', 'POST Method'],
        rows: [
          ['Where Data Goes', 'Appended to URL query string (`?a=1&b=2`)', 'Inside HTTP Request Body'],
          ['Visibility & Security', 'Visible in URL bar, browser history & server logs', 'Hidden from URL bar (use HTTPS for encryption)'],
          ['Data Size & Type', 'Limited (~2,048 chars); ASCII text only', 'Large payload supported; binary/file uploads allowed'],
          ['Bookmarkable / Cacheable', 'Yes (idempotent read requests)', 'No (modifies server state)'],
          ['Ideal Use Cases', 'Search queries, pagination, filters', 'Login forms, registrations, checkout, file upload'],
        ],
      },
      {
        title: 'HTML Lists & Table Spacing Quick Comparison',
        headers: ['Feature', 'Tag / Attribute', 'Exact Behavior'],
        rows: [
          ['Bulleted List', '<ul> + <li>', 'Options: disc (solid circle), circle (hollow), square'],
          ['Numbered / Lettered List', '<ol type="A"> + <li>', 'Uppercase letters A, B, C (also 1, a, I, i)'],
          ['Definition List', '<dl> + <dt> + <dd>', 'Term (<dt>) paired with its Definition (<dd>)'],
          ['Cell Padding', 'cellpadding (CSS: padding)', 'Space between cell border and cell text/content'],
          ['Cell Spacing', 'cellspacing (CSS: border-spacing)', 'Space between two neighboring table cells'],
        ],
      },
    ],
    diagrams: [
      {
        title: 'HTML DOM Parent-Child Tree & Table Padding vs Spacing',
        caption: 'DOM maps nested HTML tags into a parent-child hierarchy; Padding is inside cell border, Spacing is outside.',
        ascii: `=== DOM TREE (Parent-Child Hierarchy) ===      === TABLE CELL GEOMETRY ===
             [document]                        +---cellspacing---+
                 |                             | +-------------+ | +-------------+
              <html>                           | |  padding    | | |  padding    |
             /      \\                          | |  +-------+  | | |  +-------+  |
         <head>     <body>                     | |  | Data1 |  | | |  | Data2 |  |
           |        /    \\                     | |  +-------+  | | |  +-------+  |
        <title>  <h1>    <ol>                  | +-------------+ | +-------------+
                          |
                         <li>`,
      },
    ],
    codeSnippets: [
      {
        title: 'HTML5 Table (rowspan, colspan, CSS alignment), Lists & POST Form',
        language: 'html',
        code: `<ol type="A">
  <li>Coffee</li>
  <li>Tea</li>
</ol>

<table border="1" cellpadding="8" cellspacing="4">
  <tr>
    <th colspan="2">Student Report</th>
  </tr>
  <tr>
    <td rowspan="2" style="text-align: center; vertical-align: middle;">Aarav</td>
    <td>CS: 95</td>
  </tr>
  <tr>
    <td>Web: 98</td>
  </tr>
</table>

<form action="/register" method="POST">
  <label for="email">Email:</label>
  <input id="email" type="email" name="email" required>
  <button type="submit">Register</button>
</form>`,
        output: `Renders A. Coffee, B. Tea; a 2-column table with a merged top header ("Student Report"), vertically centered "Aarav" spanning 2 rows, and an email registration form submitting via HTTP POST.`,
        explanation:
          'Combines ordered list `type="A"`, `colspan`/`rowspan`, `cellpadding`/`cellspacing`, HTML5 inline CSS centering (`text-align: center; vertical-align: middle`), and a semantic POST `<form>`.',
      },
    ],
    commonMisconceptions: [
      'Trap: Swapping `cellpadding` and `cellspacing`. Memory trick: **P**adding is inside the **P**ocket (between border and content); **S**pacing **S**eparates two cells!',
      'Trap: Thinking DHTML is a standalone programming language (ch10-q0079 asks to spot the false/trick statement: DHTML is a *combination* of HTML+CSS+JS+DOM, NOT a standalone language!).',
      'Trap: Believing a page can only have 1 form. A webpage can have **unlimited** `<form>` tags (ch10-q0070).',
    ],
    examTips: [
      '`cellpadding` appears THREE times in Ch 10 PDF (ch10-q0038, ch10-q0106, ch10-q0111) — memorize "space between edge/border of cell and its contents"!',
      'Ordered list uppercase letters -> Tag `<OL>`, Attribute `TYPE` (ch10-q0101); Bulleted list styles -> Disc, square, circle (ch10-q0112).',
      'HTML5 horizontal + vertical cell alignment -> `<td style="text-align: center; vertical-align: middle;">` (ch10-q0096).',
      '`frameborder` controls whether frame border is visible (ch10-q0107); DOM tree = Parent-child relationship (ch10-q0120).',
    ],
    realWorldApplications: [
      'Data dashboards, e-commerce checkout flows, and ERP portals rely on accessible HTML tables and POST forms validated before hitting REST backends.',
    ],
    connectionsToOtherTopics: [
      'Styling these elements with CSS Selectors, Box Model, Flexbox/Grid, and RGB/CMY/HSL Color Models is covered next in th-10-02-03.',
    ],
    pdfQuestionIds: [
      'ch10-q0038', 'ch10-q0041', 'ch10-q0060', 'ch10-q0062', 'ch10-q0070', 'ch10-q0073',
      'ch10-q0074', 'ch10-q0078', 'ch10-q0079', 'ch10-q0082', 'ch10-q0090', 'ch10-q0093',
      'ch10-q0094', 'ch10-q0095', 'ch10-q0096', 'ch10-q0098', 'ch10-q0101', 'ch10-q0106',
      'ch10-q0107', 'ch10-q0111', 'ch10-q0112', 'ch10-q0120',
    ],
  },

  // =========================================================================
  // 10-02 Topic 3 of 3: CSS (Inline/Internal/External, Selectors, Specificity, Box Model, Flexbox/Grid) & Color Models (RGB, CMY, HSL)
  // =========================================================================
  {
    subChapterId: '10-02',
    topicId: 'th-10-02-03',
    title: 'CSS (Cascading Style Sheets): Selectors, Specificity, Box Model, Flexbox/Grid & Web Color Models (RGB, CMY, HSL, Hex)',
    summaryIntro:
      'CSS (Cascading Style Sheets) separates visual presentation from HTML structure, enabling one external `.css` stylesheet to restyle an entire website instantly. This topic covers Inline/Internal/External CSS, Selectors & Specificity math, core properties (`font-weight`, `list-style`), the CSS Box Model, Flexbox/Grid layouts, and Web Color Spaces (RGB, Hex, CMY subtraction, and HSL Hue wheel).',
    definitions: [
      {
        term: 'CSS (Cascading Style Sheets)',
        englishDefinition:
          'A W3C style sheet language that describes the visual presentation (colors, typography, spacing, responsive layout) of HTML and XML documents, saved externally with the `.css` file extension.',
        hinglishExplanation:
          'Agar HTML ghar ki eent-deewar (structure) hai, toh **CSS (Cascading Style Sheets)** uska paint, lighting aur interior decoration hai. External `.css` file mein ek change karke poori website ka look badla ja sakta hai!',
      },
      {
        term: 'CSS Specificity',
        englishDefinition:
          'The deterministic weight calculation browsers use to resolve conflicting CSS rules targeting the same element, ranked as a 4-part tuple: `(Inline style, ID selectors #, Class/Attribute/Pseudo-class ., Element/Pseudo-element)`.',
        hinglishExplanation:
          'Jab ek hi HTML element par kai CSS rules apply ho rahe hon, toh kaun sa rule jeetega yeh **Specificity** tay karti hai: `Inline (1,0,0,0) > #id (0,1,0,0) > .class (0,0,1,0) > tag (0,0,0,1)`.',
      },
      {
        term: 'CSS Box Model',
        englishDefinition:
          'The rectangular layout model wrapping every HTML element in four concentric layers from inside out: Content → Padding → Border → Margin.',
        hinglishExplanation:
          'CSS har HTML element ko ek dabbe (box) ki tarah dekhta hai jisme andar se bahar 4 parat hoti hain: **Content** (text/img) → **Padding** (andar ki khali jagah) → **Border** (kinara) → **Margin** (doosre elements se bahari doori).',
      },
      {
        term: 'RGB (Additive) vs CMY (Subtractive) & HSL Color Models',
        englishDefinition:
          'RGB represents screen colors by mixing Red, Green, and Blue light (`rgb(0,0,0)` = Black, `rgb(255,255,255)` = White). CMY represents print pigments as complements of normalized RGB (`C = 1-R, M = 1-G, Y = 1-B`). HSL specifies color via Hue (`0°–360°` wheel), Saturation (`0%–100%`), and Lightness (`0%–100%`).',
        hinglishExplanation:
          'Screens light emit karti hain isliye **RGB** additive model use hota hai (`RGB(0,0,0)` = Black!). Printing mein **CMY** subtractive model use hota hai jahan $C=1-R, M=1-G, Y=1-B$. Aur **HSL** mein Hue 0° se 360° ka color wheel hota hai: **0° = Red, 120° = Green, 240° = Blue**!',
      },
    ],
    detailedContent: `### 1. Three Ways to Insert CSS (Priority Order: Inline > Internal/External by Cascade)
1. **Inline CSS**: Inside an HTML start tag via \`style="color: blue;"\` — highest normal specificity, poor maintainability.
2. **Internal (Embedded) CSS (\`ch10-q0076\`)**: Defined inside a **\`<style>\`** element placed in the **\`<head>\`** section of an HTML page — applies to that single document.
3. **External CSS (\`ch10-q0080\`, \`ch10-q0108\`)**: Saved in a separate **\`.css\`** file and linked via \`<link rel="stylesheet" href="styles.css">\` — best practice because editing **one file changes the look of an entire website**!

### 2. Core CSS Selectors, Cascade & Frequently Tested Properties
- **Selectors**: Universal (\`*\`), Type/Element (\`p\`, \`h1\`), Class (\`.card\`), ID (\`#header\`), Attribute (\`input[type="text"]\`), Descendant (\`div p\`), Child (\`div > p\`), Pseudo-class (\`a:hover\`, \`li:first-child\`), Pseudo-element (\`p::first-line\`).
- **Key Properties Tested Directly in PDF**:
  - **\`font-weight\`** (\`ch10-q0064\`): Controls the **degree to which text is emboldened** (\`normal\` = 400, \`bold\` = 700, numeric \`100\`–\`900\`).
  - **\`list-style\`** (\`ch10-q0065\`): Shorthand property that sets **multiple list properties at once** (\`list-style-type\`, \`list-style-position\`, \`list-style-image\`).
- **Box Sizing (\`box-sizing\`)**:
  - Default \`content-box\`: \`Total Width = width + padding-left + padding-right + border-left + border-right\`.
  - Modern \`border-box\`: declared \`width\` already *includes* padding and border (much easier responsive layouts!).
- **Modern Layouts — Flexbox & CSS Grid**:
  - **Flexbox (\`display: flex\`)**: One-dimensional layout (either row OR column) for navbars, centering, and fluid card spacing (\`justify-content\`, \`align-items\`).
  - **CSS Grid (\`display: grid\`)**: Two-dimensional layout controlling rows AND columns simultaneously (\`grid-template-columns\`, \`gap\`).

### 3. Web Color Spaces — Exact Exam Math!
1. **RGB (\`rgb(R, G, B)\` with 0–255 or normalized 0.0–1.0)**:
   - \`rgb(0, 0, 0)\` = **Black** (\`ch10-q0075\`); \`rgb(255, 255, 255)\` = **White**; \`rgb(255, 0, 0)\` = Pure Red.
   - Hexadecimal shorthand: \`#000000\` = Black, \`#FFFFFF\` = White, \`#FF0000\` = Red.
2. **RGB to CMY Conversion (\`ch10-q0063\`)**:
   $$C = 1 - R, \\quad M = 1 - G, \\quad Y = 1 - B$$
   Given RGB $= (0.2, 1.0, 0.5)$: $C = 1 - 0.2 = 0.8$, $M = 1 - 1.0 = 0$, $Y = 1 - 0.5 = 0.5 \\implies \\mathbf{(0.8, 0, 0.5)}$!
3. **HSL (\`hsl(H, S%, L%)\`, \`ch10-q0068\`, \`ch10-q0081\`)**:
   - **H (Hue)**: Angle from $0^\\circ$ to $360^\\circ$ on the color wheel — **$0^\\circ$ (or $360^\\circ$) = Red, $120^\\circ$ = Green, $240^\\circ$ = Blue**!
   - **S (Saturation)**: $0\\%$ = grayscale, $100\\%$ = full vivid color.
   - **L (Lightness)**: $0\\%$ = black, $50\\%$ = pure color, $100\\%$ = white.

### 4. Quick Notes Cross-Tagged in 10-02 PDF
- **Static Website (\`ch10-q0066\`)**: Pre-built fixed HTML pages whose content does **NOT change at runtime** (unlike Dynamic Websites).
- **XML Element Naming Rule (\`ch10-q0084\`)**: XML tag names MUST NOT start with the letters \`xml\` (in any case: \`xml\`, \`XML\`, \`Xml\`), a digit, or punctuation — covered in full depth in \`th-10-04-01\`.
- **JavaScript vs Java (\`ch10-q0091\`)**: Their names are similar ONLY because **JavaScript's syntax is loosely inspired by Java's syntax** (it is NOT a stripped-down Java!).`,
    keyPoints: [
      'CSS = Cascading Style Sheets; external style files use the `.css` extension and restyle an entire website from one file.',
      'Internal CSS is placed inside `<style>` within `<head>`; Inline CSS uses the `style=""` attribute.',
      '`font-weight` controls text boldness; `list-style` sets multiple list properties in one shorthand.',
      'CSS Box Model layers (inside out): Content -> Padding -> Border -> Margin.',
      'Specificity order: Inline (1,0,0,0) > ID (0,1,0,0) > Class/Attr/Pseudo-class (0,0,1,0) > Element (0,0,0,1).',
      'RGB(0, 0, 0) displays Black; CMY complement: C = 1-R, M = 1-G, Y = 1-B.',
      'HSL uses Hue (0–360°), Saturation (%), Lightness (%): 0° = Red, 120° = Green, 240° = Blue.',
    ],
    formulas: [
      {
        name: 'RGB to CMY Color Space Conversion',
        formula: 'C = 1 - R;   M = 1 - G;   Y = 1 - B',
        variables: 'R, G, B ∈ [0, 1] normalized additive coordinates; C, M, Y ∈ [0, 1] subtractive coordinates',
        derivationOrNote: 'Cyan absorbs Red, Magenta absorbs Green, Yellow absorbs Blue.',
        example: 'RGB = (0.2, 1, 0.5) => CMY = (1 - 0.2, 1 - 1, 1 - 0.5) = (0.8, 0, 0.5).',
      },
      {
        name: 'CSS Box Model Total Rendered Width (`content-box`)',
        formula: 'Total Width = width + padding-left + padding-right + border-left + border-right',
        variables: 'Margin adds external spacing outside the border box; with `box-sizing: border-box`, Total Width = width.',
        derivationOrNote: 'Margins collapse vertically between adjacent block siblings, whereas padding never collapses.',
        example: 'width=200px, padding=15px (all sides), border=2px => Total border-box width = 200 + 30 + 4 = 234px.',
      },
    ],
    diagrams: [
      {
        title: 'The CSS Box Model (Concentric Layers)',
        caption: 'Margin separates neighboring boxes; Border frames Padding + Content.',
        ascii: `+-------------------------------------------+  <-- Margin (transparent outside)
|  +-------------------------------------+  |  <-- Border (visible stroke)
|  |  +-------------------------------+  |  |  <-- Padding (inner cushion)
|  |  |                               |  |  |
|  |  |        CONTENT AREA           |  |  |  <-- Text / Image (width x height)
|  |  |                               |  |  |
|  |  +-------------------------------+  |  |
|  +-------------------------------------+  |
+-------------------------------------------+`,
      },
    ],
    codeSnippets: [
      {
        title: 'External CSS (`styles.css`): Box Model, Flexbox, Specificity & HSL/RGB Colors',
        language: 'css',
        code: `/* Element selector: specificity (0,0,0,1) */
p { color: rgb(0, 0, 0); font-weight: 400; }

/* Class selector: specificity (0,0,1,0) */
.card {
  box-sizing: border-box;
  width: 300px;
  padding: 16px;
  border: 2px solid hsl(240, 100%, 50%); /* Pure Blue (Hue = 240 deg) */
  margin: 12px;
}

/* ID + Class selector: specificity (0,1,1,0) -> WINS over .card & p! */
#hero .title {
  font-weight: 700;
  color: hsl(120, 100%, 30%); /* Dark Green (Hue = 120 deg) */
}

ul.menu {
  display: flex;
  gap: 12px;
  list-style: square inside; /* Shorthand for type + position */
}`,
        output: `Renders black body text, a 300px border-box blue-bordered card, bold dark-green hero title (winning specificity 0,1,1,0), and a horizontal flexbox list with inside square bullets.`,
        explanation:
          'Demonstrates specificity ranking, `box-sizing: border-box`, `font-weight`, `list-style` shorthand, Flexbox, RGB black, and HSL Hue degrees (120° Green, 240° Blue).',
      },
    ],
    workedExamples: [
      {
        title: 'RGB-to-CMY Conversion & CSS Specificity Tie-Breaking',
        problem:
          '(a) Find the CMY coordinates for RGB color (0.2, 1, 0.5). (b) If an element `<p id="intro" class="lead highlight">` matches three rules: (R1) `p.lead.highlight { color: red; }`, (R2) `#intro { color: blue; }`, and (R3) `body p { color: green; }`, which color wins?',
        steps: [
          'Step 1 (RGB -> CMY): C = 1 - 0.2 = 0.8; M = 1 - 1 = 0; Y = 1 - 0.5 = 0.5 => CMY = (0.8, 0, 0.5).',
          'Step 2 (Specificity of R1 `p.lead.highlight`): 0 Inline, 0 ID, 2 Classes, 1 Element = (0, 0, 2, 1).',
          'Step 3 (Specificity of R2 `#intro`): 0 Inline, 1 ID, 0 Classes, 0 Elements = (0, 1, 0, 0).',
          'Step 4 (Specificity of R3 `body p`): 0 Inline, 0 ID, 0 Classes, 2 Elements = (0, 0, 0, 2).',
          'Step 5 (Compare lexicographically): (0, 1, 0, 0) > (0, 0, 2, 1) > (0, 0, 0, 2). Even 100 classes cannot beat 1 ID selector!',
        ],
        finalAnswer: '(a) CMY = (0.8, 0, 0.5) (matches ch10-q0063); (b) Blue (`#intro` wins with specificity 0,1,0,0).',
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking `rgb(255, 255, 255)` is Black. FALSE! RGB is additive light — `(0, 0, 0)` is Black and `(255, 255, 255)` is White (ch10-q0075)!',
      'Trap: Thinking 11 class selectors outweigh 1 ID selector. FALSE! Specificity tuples compare column-by-column, NOT base-10 addition — 1 ID ALWAYS beats any number of classes!',
    ],
    examTips: [
      'RGB (0.2, 1, 0.5) -> CMY (0.8, 0, 0.5) (ch10-q0063); HSL wheel = 0° Red, 120° Green, 240° Blue (ch10-q0081); Black = RGB(0,0,0) (ch10-q0075).',
      'CSS properties: boldness = `font-weight` (ch10-q0064); all list props at once = `list-style` (ch10-q0065).',
      'Internal CSS = `<style>` in `<head>` (ch10-q0076); External CSS = `.css` file changing entire site (ch10-q0080, ch10-q0108).',
    ],
    realWorldApplications: [
      'Design systems (Tailwind CSS, Material UI, Bootstrap) compile reusable external `.css` stylesheets leveraging Flexbox, Grid, and HSL custom variables for light/dark themes.',
    ],
    connectionsToOtherTopics: [
      'Moves from client presentation to full Web Architecture, AJAX, REST, State Management, and Web Project Teams in 10-03.',
    ],
    pdfQuestionIds: [
      'ch10-q0063', 'ch10-q0064', 'ch10-q0065', 'ch10-q0066', 'ch10-q0068', 'ch10-q0075',
      'ch10-q0076', 'ch10-q0080', 'ch10-q0081', 'ch10-q0084', 'ch10-q0091', 'ch10-q0108',
      'ch10-q0119',
    ],
  },

  // =========================================================================
  // 10-03: Web Technology: Protocols, Development Strategies, Applications, Web Project and Team (10 PDF Qs)
  // =========================================================================
  {
    subChapterId: '10-03',
    topicId: 'th-10-03-01',
    title: 'Web Architecture, Static vs Dynamic Sites, HTTP Status Codes, AJAX/REST/SOAP/WebSockets, Cookies vs Sessions vs LocalStorage & Web Project Teams',
    summaryIntro:
      'Modern web applications combine multi-tier Client-Server / MVC architectures with asynchronous data exchange (AJAX, REST/JSON, WebSockets), stateful session management (Cookies, Server Sessions, Web Storage), multi-threaded browser performance, SEO/Accessibility, and structured Web Project Teams led by a Webmaster.',
    definitions: [
      {
        term: 'AJAX (Asynchronous JavaScript and XML)',
        englishDefinition:
          'A set of client-side web development techniques (using `XMLHttpRequest` or the modern `fetch()` API) that lets web pages send and receive data from a server asynchronously in the background and update parts of the DOM without reloading the entire page.',
        hinglishExplanation:
          'AJAX (**Asynchronous JavaScript and XML**) ki wajah se jab aap Instagram par "Like" dabate hain ya Google search mein type karte hain, toh poora webpage reload hue bina sirf wahi chhota hissa turant update ho jata hai! (Aajkal XML ke bajaye JSON zyada use hota hai, par naam AJAX hi hai.)',
      },
      {
        term: 'Static vs Dynamic Websites',
        englishDefinition:
          'Static websites serve pre-written fixed HTML/CSS/JS files identically to every visitor without runtime generation. Dynamic websites generate tailored HTML/JSON on the fly at runtime via server-side code (PHP, Node.js, ASP.NET, Django) and databases.',
        hinglishExplanation:
          'Static website mein sabhi users ko wahi fixed page dikhta hai — content runtime par change NAHI hota. Dynamic website mein database aur server code har user ke hisab se live page banata hai (jaise Flipkart cart ya IRCTC PNR status).',
      },
      {
        term: 'Web Session & Default Session Timeout',
        englishDefinition:
          'A server-side state mechanism associating a series of HTTP requests from one user via a unique Session ID (typically stored in an HTTP-only cookie). In standard web platforms (such as ASP.NET/IIS), an idle page session automatically expires after **20 minutes** by default.',
        hinglishExplanation:
          'Session user ka data server par surakshit rakhta hai. Agar user bina page refresh ya request kiye chhod de, toh standard web servers (jaise ASP.NET) mein session default **20 minutes** baad automatically end ho jata hai!',
      },
      {
        term: 'SGML & XHTML DTD',
        englishDefinition:
          'SGML (Standard Generalized Markup Language, ISO 8879) is the parent meta-language from which both HTML and XML were derived. XHTML reformulates HTML as strict XML validated against a DTD (Document Type Definition).',
        hinglishExplanation:
          'HTML aur XML dono ka parent **SGML** hai! Aur XHTML document ka structure define karne ke liye **DTD (Document Type Definition)** use hota hai.',
      },
    ],
    detailedContent: `### 1. Multi-Tier Web Architecture & MVC
- **2-Tier Architecture**: Browser (Client) talks directly to a combined Web/Database server (limited scalability).
- **3-Tier Architecture**:
  1. **Presentation Tier (Client)**: Browser rendering HTML/CSS/JS.
  2. **Application / Logic Tier (Web & App Server)**: Apache/Nginx + PHP/Node.js/ASP.NET/Java executing business logic & **MVC** (*Model-View-Controller*, \`ch10-q0129\`).
  3. **Data Tier (Database Server)**: MySQL, PostgreSQL, MongoDB, Redis.
- **Home Page (\`ch10-q0130\`)**: The front / main entry landing page of a website (commonly \`index.html\` or \`index.php\`).

### 2. HTTP Request-Response Cycle & Status Code Classes
HTTP is a **stateless, text-based Application Layer protocol**. Every HTTP response returns a 3-digit status code grouped into **5 classes**:
- **1xx (Informational)**: \`100 Continue\`, \`101 Switching Protocols\` (used when upgrading HTTP to WebSockets!).
- **2xx (Success)**: \`200 OK\`, \`201 Created\`, \`204 No Content\`.
- **3xx (Redirection)**: \`301 Moved Permanently\`, \`302 Found\`, \`304 Not Modified\` (browser cache hit).
- **4xx (Client Error)**: \`400 Bad Request\`, \`401 Unauthorized\`, \`403 Forbidden\`, \`404 Not Found\`.
- **5xx (Server Error)**: \`500 Internal Server Error\`, \`502 Bad Gateway\`, \`503 Service Unavailable\`.

### 3. Modern Web Communication: REST, SOAP, JSON, AJAX & WebSockets
- **REST (Representational State Transfer)**: Lightweight architectural style using standard HTTP verbs (\`GET\`, \`POST\`, \`PUT\`, \`PATCH\`, \`DELETE\`), stateless requests, and primarily **JSON** payloads.
- **SOAP (Simple Object Access Protocol)**: Strict XML-only messaging protocol with WSDL contracts and WS-Security (enterprise/banking legacy).
- **WebSockets (\`ws://\` / \`wss://\`)**: Upgrades an HTTP connection into a persistent, **full-duplex bidirectional** TCP channel for live chat, stock tickers, and multiplayer games.

### 4. Client & Server State: Cookies vs Sessions vs \`localStorage\` vs \`sessionStorage\`
- **Cookies**: Small (~4 KB), stored in browser, **sent automatically on every HTTP request** to the matching domain; can persist across restarts until \`Expires\`/\`Max-Age\`.
- **Server Sessions**: Stored securely on the **server** (only a small Session ID cookie travels over the wire); default idle timeout = **20 minutes** (\`ch10-q0125\`).
- **HTML5 \`localStorage\`**: Client-side key-value store (~5–10 MB), persists even after closing the browser, **NEVER sent automatically with HTTP requests**.
- **HTML5 \`sessionStorage\`**: Same as \`localStorage\` (~5 MB), except cleared automatically as soon as the **browser tab** closes.

### 5. Performance, Accessibility, SEO, Hosting & Web Project Team
- **Speeding Up Multi-Image Pages (\`ch10-q0127\`)**: When a webpage contains many small images, a browser accelerates loading by **using multiple threads / parallel connections** (plus HTTP/2 multiplexing, image sprites, CDNs, and lazy loading).
- **Accessibility & SEO (\`ch10-q0124\`)**: Always include \`alt\` on \`<img>\` so (A) users with text-only/image-disabled browsers see meaning, (B) screen readers assist visually impaired users, and (C) search engines index visual content for **SEO** (Search Engine Optimization).
- **Web Hosting & Domain**: Hosting rents server disk/compute (Shared, VPS, Dedicated, Cloud/Serverless) mapped to your registered Domain via DNS A/CNAME records.
- **Web Project Development Strategies & Team Roles (\`ch10-q0126\`)**: Planning, Wireframing, Content Strategy, Responsive Design, Testing, Deployment, and Maintenance executed by:
  - **Webmaster (\`ch10-q0133\`)**: The person who **runs, administers, and maintains the web servers** and site operations.
  - **UI/UX Designer**, **Frontend Developer**, **Backend Developer**, **QA Tester**, and **SEO/Content Strategist**.`,
    keyPoints: [
      'HTML is derived from SGML (Standard Generalized Markup Language); XHTML uses DTD (Document Type Definition).',
      'AJAX = Asynchronous JavaScript and XML — enables partial page updates without full reload.',
      'Default web/ASP.NET idle page session timeout is 20 minutes (ch10-q0125).',
      'A webpage with many small images loads faster in a browser using multiple threads (parallel downloads).',
      'MVC = Model-View-Controller; Home Page = front/main page of a website; Webmaster = person who runs web servers.',
      'HTTP Status Codes: 2xx Success, 3xx Redirect, 4xx Client Error (404 Not Found), 5xx Server Error (500).',
      'Cookies (~4 KB, sent every request) vs Server Sessions (server-side, 20 min default) vs localStorage (~5 MB, client-only persistent).',
    ],
    tables: [
      {
        title: 'Cookies vs Server Sessions vs HTML5 LocalStorage / SessionStorage',
        headers: ['Feature', 'HTTP Cookies', 'Server Sessions', 'localStorage', 'sessionStorage'],
        rows: [
          ['Storage Location', 'Client Browser', 'Web Server (ID in cookie)', 'Client Browser', 'Client Browser'],
          ['Capacity Limit', '~4 KB per cookie', 'Server RAM / Redis (large)', '~5–10 MB per origin', '~5 MB per origin'],
          ['Sent on Every HTTP Request?', 'YES (adds bandwidth)', 'Only small Session ID', 'NO (JS-only)', 'NO (JS-only)'],
          ['Lifetime / Expiry', 'Until Expires/Max-Age or browser close', 'Default 20 min idle timeout / logout', 'Permanent until cleared', 'Cleared when browser tab closes'],
          ['Security Sensitivity', 'Use HttpOnly + Secure + SameSite', 'High (data stays on server)', 'Vulnerable to XSS (never store secrets)', 'Vulnerable to XSS'],
        ],
      },
      {
        title: 'REST vs SOAP Web Services',
        headers: ['Aspect', 'REST', 'SOAP'],
        rows: [
          ['Nature', 'Architectural style over HTTP', 'Strict XML messaging protocol'],
          ['Data Formats', 'JSON (primary), XML, HTML, plain text', 'XML strictly required'],
          ['Performance', 'Lightweight, fast, cacheable via HTTP', 'Heavy XML envelope overhead'],
          ['Standards', 'HTTP verbs (GET/POST/PUT/DELETE) + OpenAPI', 'WSDL, UDDI, WS-Security'],
        ],
      },
    ],
    diagrams: [
      {
        title: '3-Tier Client-Server HTTP & AJAX Web Architecture',
        caption: 'Browser exchanges full HTML loads or lightweight async AJAX/JSON calls with the Application Server, which queries the Database.',
        ascii: `+------------------+  HTTP Request / AJAX (JSON)   +---------------------+   SQL/Query   +--------------+
|   CLIENT TIER    | ----------------------------> |  APPLICATION TIER   | ------------> |  DATA TIER   |
|  (Web Browser:   |                               | (Web Server + MVC:  |               |  (MySQL /    |
|  HTML/CSS/JS/DOM)| <---------------------------- | PHP/ASP.NET/Node)   | <------------ |  PostgreSQL) |
+------------------+  HTTP 200 OK (HTML or JSON)   +---------------------+   Result Set  +--------------+`,
      },
    ],
    commonMisconceptions: [
      'Trap: Assuming `localStorage` is sent to the server automatically like Cookies. FALSE! `localStorage` is purely browser-side JavaScript storage.',
      'Trap: Confusing 401 Unauthorized (not authenticated / missing login) with 403 Forbidden (authenticated, but lacking permission).',
    ],
    examTips: [
      'Direct Ch 10-03 hits: HTML derived from = SGML (ch10-q0121); Style rules set = Style Sheet (ch10-q0122); AJAX = Asynchronous JavaScript and XML (ch10-q0123); Default session timeout = 20 minutes (ch10-q0125).',
      'Speed up many small images = Having multiple threads (ch10-q0127); DTD = Document Type Definition (ch10-q0128); MVC = Model View Controller (ch10-q0129); Front page = Home Page (ch10-q0130).',
    ],
    realWorldApplications: [
      'Single-Page Applications (React, Vue, Angular) use AJAX (`fetch()`) + JSON REST APIs + HTTP-only Session/JWT cookies for snappy desktop-like UX.',
    ],
    connectionsToOtherTopics: [
      'Deep dives into XML/DTD, Client-Side JavaScript, and Server-Side PHP/ASP.NET follow in Subchapter 10-04.',
    ],
    pdfQuestionIds: [
      'ch10-q0121', 'ch10-q0122', 'ch10-q0123', 'ch10-q0124', 'ch10-q0125',
      'ch10-q0126', 'ch10-q0127', 'ch10-q0128', 'ch10-q0129', 'ch10-q0130',
    ],
  },

  // =========================================================================
  // 10-04: Web Page Designing, Scripting, Server Side Programming (46 PDF Qs)
  // Topic 1 of 3: XML, Well-Formed vs Valid, DTD, XSD, Namespaces, XSL & XML Parser/DOM
  // =========================================================================
  {
    subChapterId: '10-04',
    topicId: 'th-10-04-01',
    title: 'XML (Extensible Markup Language): Custom Tags, Well-Formed vs Valid, DTD, XML Schema (XSD), Namespaces, XSL & XML Parser',
    summaryIntro:
      'Unlike HTML (which displays data using predefined tags), XML (Extensible Markup Language) is designed to **Store and Transport data** using strict, case-sensitive, custom user-defined tags. Mastering XML Prolog, Root element, Comments, Naming rules, Well-Formed vs Valid XML, DTD (`+`, `*`, `?`), XML Namespaces, XSL/CSS styling, and the XML Parser covers nearly half of Subchapter 10-04!',
    definitions: [
      {
        term: 'XML (Extensible Markup Language)',
        englishDefinition:
          'A W3C-standardized, platform-independent, text-based markup language derived from SGML and designed specifically to **store and transport** structured data using custom, self-descriptive, case-sensitive tags.',
        hinglishExplanation:
          'HTML ka kaam hai data ko **display** karna, jabki XML ka kaam hai data ko **Store aur Transport** karna! XML mein fixed tags nahi hote — aap apni marzi ke **Custom tags** (`<student>`, `<book>`) bana sakte hain, par yaad rakho XML strictly **case-sensitive** hota hai!',
      },
      {
        term: 'Well-Formed XML vs Valid XML',
        englishDefinition:
          'A **Well-Formed** XML document obeys all W3C XML syntax rules (single root element, properly nested closing tags, case-matched names, quoted attributes). A **Valid** XML document is Well-Formed AND strictly conforms to the structural rules defined in a DTD or XML Schema (XSD).',
        hinglishExplanation:
          'Agar XML ke syntax rules 100% sahi hain toh woh **Well-Formed** hai. Agar woh Well-Formed hone ke saath-saath apni **DTD ya XSD schema** ke saare niyamon ko bhi follow kare, tab woh **Valid XML** kehlata hai! (Har Valid XML hamesha Well-Formed hota hai, par har Well-Formed XML Valid ho yeh zaroori nahi!)',
      },
      {
        term: 'DTD (Document Type Definition) & XSD (XML Schema)',
        englishDefinition:
          'A DTD (referenced via `<!DOCTYPE ...>`) defines the legal building blocks, element nesting structure, attributes, and element frequencies (`+`, `*`, `?`) of an XML document. XSD (XML Schema Definition) is a richer, XML-based successor supporting strict data types (integer, date, decimal).',
        hinglishExplanation:
          'DTD XML document ka grammar/rulebook hota hai jo batata hai ki kaun se tags allowed hain aur kis order mein aayenge. `<!DOCTYPE>` declaration DTD file ko link karta hai.',
      },
      {
        term: 'XML Namespace (`xmlns`)',
        englishDefinition:
          'A W3C mechanism (`xmlns:prefix="URI"`) that qualifies XML element and attribute names with globally unique URIs so organizations can combine vocabularies without tag-name collisions (e.g., `html:table` vs `furniture:table`).',
        hinglishExplanation:
          'Agar do alag companies ke XML mein `<table>` tag ho (ek HTML table ke liye, doosra lakdi ki table ke liye), toh conflict rokne ke liye **XML Namespace** globally unique tag names dene ka tareeka hai!',
      },
      {
        term: 'XML Parser',
        englishDefinition:
          'A software component built into browsers and languages that reads an XML document, checks its well-formedness/validity, and converts XML text content into an in-memory **XML DOM** tree object for programmatic traversal.',
        hinglishExplanation:
          'XML Parser ka main kaam hai raw XML text ko padhkar usey **XML DOM** (Document Object Model) structure mein convert karna taaki JavaScript ya backend code usey aasani se access kar sake.',
      },
    ],
    detailedContent: `### 1. Strict XML Syntax Rules (Well-Formedness Checklist)
An XML document fails parsing immediately (unlike forgiving HTML!) if ANY of these rules is violated:
1. **XML Prolog / Declaration (\`ch10-q0161\`, \`ch10-q0169\`)**: Optional first line declaring XML version and encoding: \`<?xml version="1.0" encoding="UTF-8"?>\`.
2. **Single Root Element (\`ch10-q0157\`)**: There MUST be exactly **one** top-level **Root Element** enclosing all nested child elements.
3. **Strict Case Sensitivity (\`ch10-q0142\`)**: \`<Book>\` and \`<book>\` are completely different tags! Saying "XML tags are case-insensitive" is **FALSE**!
4. **Mandatory Closing Tags & Proper Nesting**: Every opening tag must close (\`<p>...</p>\` or self-closing \`<br/>\`), and tags cannot overlap (\`<a><b></a></b>\` is illegal).
5. **Quoted Attributes & Unique \`id\`**: Every attribute value must be quoted; the **\`id\`** attribute uniquely identifies an element (\`ch10-q0176\`).
6. **Element Naming Rules (\`ch10-q0084\`)**: Names may contain letters, digits, hyphens, underscores, and periods, MUST start with a letter or underscore, MUST NOT contain spaces, and **MUST NOT start with the letters \`xml\`** (or \`XML\`, \`Xml\`).
7. **XML Comments (\`ch10-q0165\`)**: \`<!-- comment text -->\` (identical to HTML!).

### 2. DTD Element Frequency Operators & Styling XML
- **DTD Occurrence / Frequency Symbols (\`ch10-q0139\`)**:
  - **\`+\`**: Element must appear **1 or more** times (mandatory, repeatable).
  - **\`*\`**: Element may appear **0 or more** times (optional, repeatable).
  - **\`?\`**: Element may appear **0 or 1** time (optional, at most once).
  - *(No symbol)*: Element must appear **exactly once**.
- **Describing vs Styling XML (\`ch10-q0141\`, \`ch10-q0142\`)**:
  - **DTD** and **XML Schema (XSD)** describe XML data structure.
  - **XSL / XSLT** (*Extensible Stylesheet Language*) transforms/styles XML into HTML/PDF — and **CSS CAN ALSO be applied directly to XML documents** (so saying "CSS cannot be used with XML" is **FALSE**!).
- **Dynamic Behavior (\`ch10-q0138\`)**: Just like HTML DOM, the interactive behavior of XML DOM elements can be defined by **registering appropriate event handlers**.`,
    keyPoints: [
      'XML is designed to Store and Transport data using Custom Tags (NOT to display/format UI like HTML).',
      'XML tags are strictly CASE-SENSITIVE; element names MUST NOT start with the letters `xml`.',
      'Every XML document has an optional Prolog (`<?xml version="1.0"?>`) and exactly ONE Root Element.',
      'Well-Formed = valid W3C syntax; Valid XML = Well-Formed + conforms to DTD/XSD (all Valid XML is Well-Formed, NOT vice versa!).',
      'DTD (`<!DOCTYPE ...>`) defines structure & frequency using `+` (1+), `*` (0+), `?` (0 or 1).',
      'XML Namespace (`xmlns`) ensures globally unique element names across organizations.',
      'XML Parser converts XML content into XML DOM; CSS CAN be used with XML; `id` uniquely identifies an element.',
    ],
    tables: [
      {
        title: 'HTML vs XML Comparison',
        headers: ['Feature', 'HTML', 'XML'],
        rows: [
          ['Primary Purpose', 'Display & present web pages visually', 'Store & transport structured data'],
          ['Tag Set', 'Predefined fixed tags (`<h1>`, `<p>`, `<table>`)', 'Custom user-defined extensible tags (`<book>`, `<price>`)'],
          ['Case Sensitivity', 'Case-insensitive (`<BR>` == `<br>`)', 'Strictly Case-Sensitive (`<Tag>` != `<tag>`)'],
          ['Error Handling', 'Forgiving (browser guesses missing tags)', 'Strict (any syntax error halts parsing)'],
          ['Validation', 'HTML5 specification', 'Well-Formedness + DTD / XML Schema (XSD)'],
        ],
      },
      {
        title: 'DTD Element Frequency / Occurrence Symbols',
        headers: ['Symbol', 'Meaning', 'DTD Example', 'Valid Counts'],
        rows: [
          ['(none)', 'Exactly once', '<!ELEMENT book (title)>', '1'],
          ['?', 'Zero or one (optional)', '<!ELEMENT book (subtitle?)>', '0 or 1'],
          ['+', 'One or more (mandatory repeatable)', '<!ELEMENT book (author+)>', '1, 2, 3, ...'],
          ['*', 'Zero or more (optional repeatable)', '<!ELEMENT book (note*)>', '0, 1, 2, ...'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Well-Formed & Valid XML Document with Prolog, DTD, Namespace, ID & Comment',
        language: 'xml',
        code: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE catalog [
  <!ELEMENT catalog (book+)>
  <!ELEMENT book (title, author+, note*)>
  <!ATTLIST book id ID #REQUIRED>
  <!ELEMENT title (#PCDATA)>
  <!ELEMENT author (#PCDATA)>
  <!ELEMENT note (#PCDATA)>
]>
<!-- Valid XML with Single Root Element and Namespace -->
<catalog xmlns="http://csacademy.edu/books">
  <book id="B101">
    <title>Software Engineering</title>
    <author>Roger Pressman</author>
    <author>Bruce Maxim</author>
  </book>
</catalog>`,
        output: `Parses cleanly as BOTH Well-Formed and Valid XML into an XML DOM tree with root <catalog> and unique id="B101".`,
        explanation:
          'Demonstrates XML prolog (`<?xml version="1.0"?>`), internal `<!DOCTYPE>` DTD with `+` (1+) and `*` (0+) quantifiers, `<!-- comment -->`, `xmlns` Namespace, unique `id`, and single root element `<catalog>`.',
      },
    ],
    commonMisconceptions: [
      'Trap: "XML tags are case-insensitive like HTML." FALSE! XML tags are strictly **case-sensitive** (ch10-q0142).',
      'Trap: "All well-formed XML documents are automatically valid." FALSE! Valid = Well-Formed + DTD/XSD compliant. Valid => Well-Formed, NEVER the reverse (ch10-q0142, ch10-q0148, ch10-q0158)!',
      'Trap: "CSS cannot be used to style XML." FALSE! Both CSS and XSL/XSLT can style XML documents (ch10-q0142).',
    ],
    examTips: [
      'XML purpose pair = **Store, Transport** (ch10-q0153); Custom tags (ch10-q0159); Single top-level element = **Root element** (ch10-q0157); Unique identifier attribute = **`id`** (ch10-q0176).',
      'DTD frequency symbols = **`+ * ?`** (ch10-q0139); Globally unique names = **Namespace** (ch10-q0143); Parser role = **Convert XML into XML DOM** (ch10-q0162).',
      'XML declaration = `<?xml version="1.0"?>` (ch10-q0161, ch10-q0169); Comment = `<!-- -->` (ch10-q0165); Naming forbidden prefix = `xml` (ch10-q0084).',
    ],
    realWorldApplications: [
      'Android UI layouts (`activity_main.xml`), Maven (`pom.xml`), SVG graphics, RSS feeds, and banking SOAP/ISO-20022 payloads rely daily on valid XML + XSD schemas.',
    ],
    connectionsToOtherTopics: [
      'Client-Side JavaScript (BOM, DOM, Events, Closures & jQuery) follows in th-10-04-02.',
    ],
    pdfQuestionIds: [
      'ch10-q0138', 'ch10-q0139', 'ch10-q0140', 'ch10-q0141', 'ch10-q0142', 'ch10-q0143',
      'ch10-q0144', 'ch10-q0145', 'ch10-q0148', 'ch10-q0153', 'ch10-q0157', 'ch10-q0158',
      'ch10-q0159', 'ch10-q0161', 'ch10-q0162', 'ch10-q0165', 'ch10-q0169', 'ch10-q0172',
      'ch10-q0176',
    ],
  },

  // =========================================================================
  // 10-04 Topic 2 of 3: Client-Side JavaScript, BOM (`window`), DOM (`document`), Events & jQuery
  // =========================================================================
  {
    subChapterId: '10-04',
    topicId: 'th-10-04-02',
    title: 'Client-Side Scripting: JavaScript (`var`/`let`/`const`, Dynamic Typing, Hoisting, Closures, Callbacks), BOM (`window`), DOM, Events & jQuery',
    summaryIntro:
      'JavaScript is the universal client-side programming language of the Web — dynamically typed, case-sensitive, event-driven, and executed inside every browser. This topic masters JavaScript core mechanics (`var`/`let`/`const`, hoisting, closures, type coercion, callbacks), the Browser Object Model (`window` dialogs & `location.reload()`), DOM selectors (`document`), mouse/form events (`onmouseover`/`onmouseout`), and jQuery.',
    definitions: [
      {
        term: 'Scripting Language & JavaScript Dynamic Typing',
        englishDefinition:
          'Scripting languages are lighter, higher-level interpreted/JIT languages designed to automate and add interactivity to host environments. JavaScript is dynamically typed ("untyped variables"): data types are associated with runtime **values**, NOT fixed variable declarations.',
        hinglishExplanation:
          'JavaScript mein `let x = 10; x = "hello";` bilkul valid hai — kyunki yahan data type **value** ka hota hai, **variable** ka nahi (`ch10-q0147`, `ch10-q0166`)! Aur haan, JavaScript ke identifier names **case-sensitive** hote hain (`count` aur `Count` alag hain).',
      },
      {
        term: 'Callback Function',
        englishDefinition:
          'A function passed into another function as an argument (parameter), to be invoked ("called back") at a later point — foundational to JavaScript event listeners, timers, array methods (`map`/`filter`), and asynchronous I/O.',
        hinglishExplanation:
          'Jab ek function ko doosre function mein **parameter (argument)** ki tarah pass kiya jaye taaki woh baad mein call ho sake, usey **Callback Function** kehte hain (`ch10-q0132`).',
      },
      {
        term: 'Closure',
        englishDefinition:
          'A function bundled together with references to its surrounding lexical environment, allowing an inner function to remember and access variables from its outer function even after the outer function has finished returning.',
        hinglishExplanation:
          'Closure ka matlab hai ki inner function apne outer function ke local variables ko "yaad" rakhta hai, bhale hi outer function execute hokar khatam ho chuka ho!',
      },
      {
        term: 'BOM (`window` Object) vs DOM (`document` Object)',
        englishDefinition:
          'In browser JavaScript, the `window` object (BOM) is the global master container representing the browser tab/viewport (`alert()`, `confirm()`, `prompt()`, `location.reload()`). The `document` object (DOM) resides inside `window` and holds the actual HTML content tree of the webpage.',
        hinglishExplanation:
          '**`window`** browser ka **master container** hai (dialogs, URL, timers, history sab iske andar hain), aur **`document`** object webpage ka **asli HTML content** hold karta hai!',
      },
      {
        term: 'jQuery',
        englishDefinition:
          'A lightweight, cross-browser JavaScript library ("Write Less, Do More") designed to simplify HTML DOM tree traversal, manipulation, event handling, CSS animations, and AJAX requests.',
        hinglishExplanation:
          '**jQuery** ek famous JavaScript library hai jo lambe DOM code ko chhota aur aasan bana deti hai (jaise `$("#btn").click(...)`).',
      },
    ],
    detailedContent: `### 1. Embedding JS, Variable Rules & \`var\` vs \`let\` vs \`const\`
- **Embedding (\`ch10-q0131\`, \`ch10-q0146\`)**: JavaScript code is enclosed inside \`<script> ... </script>\` tags (inline or via \`<script src="app.js" defer></script>\`).
- **Identifier Naming Rules (\`ch10-q0156\`)**:
  - Must begin with a **letter (\`a-z\`, \`A-Z\`), underscore (\`_\`), or dollar sign (\`$\`)**.
  - **CANNOT start with a digit!** Hence **\`10Number\`** is an **INVALID** JavaScript variable name!
  - Strictly **case-sensitive** (\`ch10-q0142\`).
- **\`var\` vs \`let\` vs \`const\` (ES6+)**:
  - **\`var\`**: Function-scoped (or global), can be redeclared & reassigned, **hoisted and initialized to \`undefined\`**.
  - **\`let\`**: Block-scoped (\`{ ... }\`), cannot be redeclared in same scope, can be reassigned, hoisted into the **Temporal Dead Zone (TDZ)** (accessing before declaration throws \`ReferenceError\`).
  - **\`const\`**: Block-scoped, cannot be redeclared OR reassigned (must be initialized at declaration; object/array *properties* inside a \`const\` reference can still mutate!).
- **Type Coercion (\`==\` vs \`===\`)**:
  - \`==\` (loose equality) performs implicit type coercion: \`"5" == 5\` is \`true\`, \`0 == false\` is \`true\`.
  - \`===\` (strict equality) checks BOTH value AND type without coercion: \`"5" === 5\` is \`false\`!

### 2. Browser Object Model (\`window\`) & Dialog Methods
The \`window\` object is the top-level master container (\`ch10-q0134\`). Know its exact methods and traps:
- **\`alert(msg)\`** (\`ch10-q0135\`): Displays a modal dialog box with the message and a single **OK** button (returns \`undefined\`).
- **\`confirm(msg)\`** (\`ch10-q0168\`): Displays a dialog box with a message plus **OK** and **CANCEL** buttons, returning **\`true\`** (OK) or **\`false\`** (Cancel)!
- **\`prompt(msg, default)\`**: Displays an input box returning the user's string (or \`null\` on Cancel).
- **\`location.reload()\`** (\`ch10-q0163\`): Refreshes/reloads the current webpage!
- **Exam Trap (\`ch10-q0155\`)**: **\`name()\` is NOT a method of the \`window\` object** (\`window.name\` is a string *property*, NOT a callable method!).

### 3. Document Object Model (\`document\`) Methods & Event Handling
The \`document\` object holds the real page content (\`ch10-q0136\`). Standard selector methods:
- \`document.getElementById("id")\` (returns single Element or \`null\`)
- \`document.getElementsByClassName("cls")\` (returns live HTMLCollection)
- \`document.getElementsByTagName("p")\` (returns live HTMLCollection)
- \`document.getElementsByName("field")\` (returns NodeList)
- \`document.querySelector(".card")\` / \`document.querySelectorAll("li")\` (CSS selectors)
- **Exam Trap (\`ch10-q0160\`)**: **\`getElementsByWrite()\` does NOT exist** — it is NOT a method of \`document\`!

**Common Client-Side Events**:
- **Mouse Hover Effect (\`ch10-q0154\`)**: To change a link's color when the mouse hovers over it and restore the original color when the mouse moves away, use **\`onmouseover\`** and **\`onmouseout\`**!
- Other essential events: \`onclick\`, \`ondblclick\`, \`onchange\`, \`oninput\`, \`onfocus\`, \`onblur\`, \`onsubmit\` (used with \`event.preventDefault()\` for client-side **Form Validation**), \`onload\`, \`onkeydown\`.`,
    keyPoints: [
      'JavaScript is embedded in HTML via `<script>...</script>`; it is dynamically typed (types belong to values, not variables) and case-sensitive.',
      'Variable names cannot start with a digit (`10Number` is INVALID); `var` is function-scoped/hoisted, `let`/`const` are block-scoped with TDZ.',
      'Callback function = a function passed as a parameter into another function (ch10-q0132).',
      '`window` = master container (BOM); `document` = real webpage content (DOM).',
      'Dialogs: `alert()` (OK only), `confirm()` (OK + Cancel returning boolean), `prompt()` (text input).',
      '`location.reload()` refreshes the webpage; `name()` is NOT a window method; `getElementsByWrite()` is NOT a document method.',
      'Mouse hover color change & restore uses `onmouseover` and `onmouseout` (ch10-q0154).',
      'jQuery is a JS library simplifying DOM traversal, manipulation, events, and AJAX (ch10-q0175).',
    ],
    tables: [
      {
        title: 'JavaScript Variable Declarations: `var` vs `let` vs `const`',
        headers: ['Property', 'var', 'let', 'const'],
        rows: [
          ['Scope', 'Function / Global', 'Block (`{ ... }`)', 'Block (`{ ... }`)'],
          ['Hoisting Behavior', 'Hoisted & initialized as `undefined`', 'Hoisted in TDZ (`ReferenceError` if read early)', 'Hoisted in TDZ (`ReferenceError` if read early)'],
          ['Re-declaration in Same Scope', 'Allowed', 'SyntaxError', 'SyntaxError'],
          ['Re-assignment', 'Allowed', 'Allowed', 'TypeError (binding constant)'],
        ],
      },
      {
        title: 'JavaScript Window Dialogs & Core DOM Methods',
        headers: ['Method', 'Object', 'Exact Behavior / Return Value'],
        rows: [
          ['alert("Hi")', 'window', 'Shows message + OK button -> returns `undefined`'],
          ['confirm("Sure?")', 'window', 'Shows message + OK & Cancel -> returns `true` / `false`'],
          ['prompt("Name?")', 'window', 'Shows text input + OK & Cancel -> returns string / `null`'],
          ['location.reload()', 'window.location', 'Reloads / refreshes the current webpage'],
          ['getElementById(id)', 'document', 'Returns single DOM element matching `id`'],
          ['querySelector(css)', 'document', 'Returns first element matching CSS selector'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'JavaScript Core: Dynamic Typing, Hoisting, Callbacks, Closures & Coercion',
        language: 'javascript',
        code: `// 1. Hoisting & Dynamic Typing
console.log(a);          // undefined (var hoisted)
var a = 10;
a = "CS-MCQ";            // type belongs to value, not variable!

// 2. Callback Function
function processMarks(marks, callback) {
  return marks.map(callback);
}
const doubled = processMarks([10, 20], (x) => x * 2);

// 3. Closure
function makeCounter() {
  let count = 0;
  return () => ++count;
}
const inc = makeCounter();

// 4. Coercion: == vs ===
console.log(a, doubled.join(","), inc(), inc(), ("5" == 5), ("5" === 5));`,
        output: `undefined
CS-MCQ 20,40 1 2 true false`,
        explanation:
          'Verifies `var` hoisting (`undefined`), dynamic typing (`a` shifts from number to string), callback execution (`(x) => x * 2`), closure state retention (`1`, `2`), and loose (`==` true) vs strict (`===` false) equality.',
      },
      {
        title: 'DOM Manipulation, Hover Events (`onmouseover`/`onmouseout`) & Form Validation',
        language: 'html',
        code: `<a id="navLink" href="#notes"
   onmouseover="this.style.color='crimson'"
   onmouseout="this.style.color='navy'">Hover Me</a>

<form id="signupForm">
  <input id="uname" type="text" placeholder="Username">
  <button type="submit">Submit</button>
</form>

<script>
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    const val = document.getElementById("uname").value.trim();
    if (val.length < 3) {
      e.preventDefault(); // Stops invalid form submission!
      alert("Username must be at least 3 characters.");
    }
  });
</script>`,
        output: `Hovering over "Hover Me" turns link crimson and moving away restores navy; submitting fewer than 3 characters blocks form submission and displays an alert box.`,
        explanation:
          'Illustrates the exact `onmouseover`/`onmouseout` pattern from `ch10-q0154` alongside modern `addEventListener` client-side form validation.',
      },
    ],
    workedExamples: [
      {
        title: 'Tracing JavaScript Hoisting, Closure & Type Coercion Output',
        problem:
          'Predict the exact output of:\n```js\nlet x = 5;\nfunction outer() {\n  console.log(y);\n  var y = "5";\n  return function() { return (x == y) + "-" + (x === y) + "-" + (x + y); };\n}\nconsole.log(outer()());\n```',
        steps: [
          'Step 1 (Hoisting inside outer): `var y` is hoisted to top of `outer()` with value `undefined`, so `console.log(y)` prints `undefined`.',
          'Step 2 (Assignment): `y` is assigned string `"5"`. `outer()` returns an inner closure capturing `y = "5"` and outer `x = 5`.',
          'Step 3 (Evaluating closure): `x == y` -> `5 == "5"` -> `true` (coercion); `x === y` -> `5 === "5"` -> `false` (number !== string); `x + y` -> `5 + "5"` -> `"55"` (string concatenation!).',
          'Step 4 (Concatenation): `"true-false-55"`.',
        ],
        finalAnswer: 'Line 1: `undefined`\nLine 2: `true-false-55`.',
      },
    ],
    commonMisconceptions: [
      'Trap: Thinking `"5" + 5` equals `10` in JavaScript. FALSE! The `+` operator coerces to string concatenation whenever either operand is a string, yielding `"55"`, whereas `"5" - 2` coerces to number `3`!',
      'Trap: Confusing `alert()` (OK only) with `confirm()` (OK + Cancel returning boolean) (ch10-q0135, ch10-q0168).',
      'Trap: Thinking `window.name()` is a method. `window.name` is a property, NOT a method (ch10-q0155).',
    ],
    examTips: [
      'Direct Ch 10-04 JS hits: Callback = function passed as parameter (ch10-q0132); Master container = Window object (ch10-q0134); Real page content = Document object (ch10-q0136); Refresh page = `location.reload()` (ch10-q0163).',
      'Invalid JS variable = `10Number` (ch10-q0156); Non-window method = `name()` (ch10-q0155); Non-document method = `getElementsByWrite()` (ch10-q0160).',
      'Hover events = `OnMouseOver` and `OnMouseOut` (ch10-q0154); OK+Cancel dialog = `confirm()` (ch10-q0168); Simplifies DOM traversal = `jQuery` (ch10-q0175).',
    ],
    realWorldApplications: [
      'Interactive web forms, real-time dashboards, SPAs, and Progressive Web Apps run entirely on browser JavaScript, DOM events, and async callbacks/Promises.',
    ],
    connectionsToOtherTopics: [
      'Server-side execution (PHP, ASP/ASP.NET, JSP, Node.js) and Web Security (XSS, CSRF, SQLi) complete Chapter 10 in th-10-04-03.',
    ],
    pdfQuestionIds: [
      'ch10-q0131', 'ch10-q0132', 'ch10-q0134', 'ch10-q0135', 'ch10-q0136', 'ch10-q0146',
      'ch10-q0147', 'ch10-q0151', 'ch10-q0154', 'ch10-q0155', 'ch10-q0156', 'ch10-q0160',
      'ch10-q0163', 'ch10-q0166', 'ch10-q0168', 'ch10-q0175',
    ],
  },

  // =========================================================================
  // 10-04 Topic 3 of 3: Server-Side Programming (PHP, ASP/ASP.NET, JSP, Node.js) & Web Security (XSS, CSRF, SQLi)
  // =========================================================================
  {
    subChapterId: '10-04',
    topicId: 'th-10-04-03',
    title: 'Server-Side Programming (PHP, ASP/ASP.NET, JSP, Node.js), Shell Scripting Note & Web Security Basics (SQLi, XSS, CSRF)',
    summaryIntro:
      'Server-side scripts execute securely on the web server (Apache, Nginx, IIS, Node.js), interact with databases and sessions, and deliver pure rendered HTML/JSON to the client browser. This final topic masters PHP (loops, `natcasesort()`, `setcookie()`, comments), Classic ASP (`VBScript`, `Dim`) & ASP.NET on IIS, JSP & Node.js, and essential Web Application Security defenses against SQL Injection, XSS, and CSRF.',
    definitions: [
      {
        term: 'Server-Side Scripting',
        englishDefinition:
          'Program execution performed on the web server before sending a response to the browser (e.g., PHP, ASP.NET, JSP, Python/Django, Node.js). The client browser NEVER sees the raw server source code — it receives only the resulting generated HTML/CSS/JS output.',
        hinglishExplanation:
          'Server-side code (jaise PHP ya ASP.NET) browser mein nahi balki web server par chalta hai! Isliye jab aap IIS server par rakhi ASP.NET file ko browser mein dekhte hain, toh browser ko sirf **generated HTML code** milta hai (`ch10-q0167`), server ka C#/PHP logic chhupa rehta hai!',
      },
      {
        term: 'PHP (PHP: Hypertext Preprocessor)',
        englishDefinition:
          'An open-source, widely deployed server-side scripting language embedded inside HTML via `<?php ... ?>` tags, known for recursive acronym "PHP: Hypertext Preprocessor", `$variable` syntax, rich array functions, and native MySQL/cookie/session support.',
        hinglishExplanation:
          'PHP ka full form ek recursive acronym hai: **PHP: Hypertext Preprocessor** (`ch10-q0173`). Ismein har variable `$` se shuru hota hai, single-line comment `//` (ya `#`) se likhte hain, aur yeh `for`, `while`, `do-while` aur `foreach` — chaaron loops support karta hai!',
      },
      {
        term: 'ASP (Active Server Pages) & ASP.NET',
        englishDefinition:
          'Microsoft\'s server-side web frameworks hosted on IIS (Internet Information Services). Classic ASP uses **VBScript** as its default scripting language and declares variables with **`Dim`**; ASP.NET compiles C#/VB.NET on the .NET runtime and outputs pure HTML to browsers.',
        hinglishExplanation:
          'Classic **ASP** (Active Server Pages) ki default scripting language **VBScript** hai aur ismein variable declare karne ke liye **`Dim`** keyword use hota hai (`ch10-q0170`, `ch10-q0171`). Modern **ASP.NET** IIS server par chalta hai aur browser ko final HTML bhejta hai.',
      },
      {
        term: 'SQL Injection (SQLi), XSS & CSRF',
        englishDefinition:
          'The three classic OWASP web vulnerabilities: SQLi injects malicious SQL into database queries; XSS (Cross-Site Scripting) injects malicious client-side JavaScript into trusted pages; CSRF (Cross-Site Request Forgery) tricks an authenticated user\'s browser into sending unauthorized state-changing requests.',
        hinglishExplanation:
          '**SQLi** mein attacker input box mein SQL command daalkar database hack karta hai (bachav: Prepared Statements); **XSS** mein attacker `<script>` inject karta hai (bachav: Output Escaping + CSP); aur **CSRF** mein attacker logged-in user ke browser se chori-chhipe request bhejwa deta hai (bachav: CSRF Tokens + `SameSite` cookies).',
      },
    ],
    detailedContent: `### 1. PHP Essentials (Directly Mapped to Original PDF MCQs!)
- **Full Form (\`ch10-q0173\`)**: **PHP: Hypertext Preprocessor** (originally *Personal Home Page*).
- **Comments (\`ch10-q0174\`)**: Single-line comments use **\`//\`** or \`#\`; multi-line comments use \`/* ... */\`.
- **All 4 PHP Loops (\`ch10-q0149\`)**: PHP supports **(i) \`for\`**, **(ii) \`while\`**, **(iii) \`do...while\`**, and **(iv) \`foreach\`** (specifically designed to iterate arrays cleanly!).
- **PHP Array Sorting & \`natcasesort()\` (\`ch10-q0150\`)**:
  - \`sort()\` / \`rsort()\`: Ascending / descending sort (re-indexes numeric keys).
  - \`asort()\` / \`ksort()\`: Sort associative array by value / key while preserving key-value mapping.
  - **\`natcasesort($arr)\`**: Sorts an array using a **case-insensitive "natural order"** algorithm (the way humans sort: \`img2.png\` comes *before* \`img10.png\`, unlike standard ASCII sorting where \`"img10"\` precedes \`"img2"\`!) while preserving keys! (Case-sensitive counterpart: \`natsort()\`.)
- **Cookies in PHP (\`ch10-q0164\`)**: **\`setcookie(name, value, expire, path)\`** stores data in a client HTTP cookie variable (must be called *before* any HTML output is sent because cookies travel in HTTP response headers!).
- **Superglobals**: \`$_GET\`, \`$_POST\`, \`$_COOKIE\`, \`$_SESSION\`, \`$_SERVER\`.

### 2. ASP / ASP.NET, JSP, Node.js & Server-Side Overview
- **Classic ASP**: Runs on Microsoft IIS; default language = **VBScript** (\`ch10-q0170\`); variable declaration = **\`Dim\`** (e.g., \`Dim totalMarks\`, \`ch10-q0171\`).
- **ASP.NET on IIS (\`ch10-q0167\`)**: Compiled on server; when viewed in a browser, the delivered page contains **all HTML code** (plus CSS/client JS) — zero raw server C#/VB source code!
- **JSP (JavaServer Pages)**: Embeds Java (\`<% ... %>\`) inside HTML, compiled into Java Servlets running on Apache Tomcat / Jakarta EE.
- **Node.js**: Runs JavaScript **server-side** on Chrome's V8 engine using non-blocking event-driven I/O.
- **Watch Exam Trap (\`ch10-q0152\`)**: Common server-side scripting languages are **PHP, Python, Ruby, ASP.NET, JSP, Node.js** — whereas HTML, CSS, and pure client-side browser DOM scripts are client-side (if an MCQ lists only HTML/CSS/XML/Bootstrap, choose "None of the above"!).
- **Webmaster (\`ch10-q0133\`)**: The specialist who runs, configures, and maintains the organization's web servers.
- **Unix Shell Loop Cross-Check (\`ch10-q0137\`)**: \`for n in one two three; do echo -n $n; done\` (note \`echo -n\` suppresses trailing newlines; adding a space prints \`one two three\` on one line).

### 3. Web Application Security Fundamentals (OWASP Core)
1. **SQL Injection (SQLi)**:
   - *Attack*: User enters \`' OR '1'='1\` into a login box concatenated directly into SQL (\`"SELECT * FROM users WHERE name='" + input + "'"\`), bypassing authentication or dumping tables.
   - *Defense*: ALWAYS use **Parameterized Queries / Prepared Statements** (\`PDO::prepare\`, \`PreparedStatement\`) — never concatenate raw user input into SQL!
2. **Cross-Site Scripting (XSS)**:
   - *Types*: **Stored** (saved in DB, hits every viewer), **Reflected** (bounced via malicious URL query), **DOM-based** (unsafe \`innerHTML\` in client JS).
   - *Defense*: Context-aware **Output HTML Escaping** (\`htmlspecialchars()\`, \`textContent\` instead of \`innerHTML\`), \`HttpOnly\` session cookies, and **Content-Security-Policy (CSP)** headers.
3. **Cross-Site Request Forgery (CSRF)**:
   - *Attack*: Victim logged into \`bank.com\` visits a malicious page that silently submits a forged POST form to \`bank.com/transfer\`; browser automatically attaches victim's session cookie!
   - *Defense*: Unpredictable per-session **Anti-CSRF Synchronizer Tokens** + **\`SameSite=Strict/Lax\`** cookie attribute.
4. **Transport & Credential Hygiene**: Always enforce **HTTPS (TLS 1.3)** and store passwords using slow salted cryptographic hashes (**Argon2** or **bcrypt** — NEVER plaintext or raw MD5!).`,
    keyPoints: [
      'Server-side scripts (PHP, ASP.NET, JSP, Python, Node.js) run on the web server and send pure generated HTML to the browser.',
      'PHP = "PHP: Hypertext Preprocessor"; single-line comment = `//`; supports all 4 loops: `for`, `while`, `do-while`, `foreach`.',
      'PHP `natcasesort()` sorts arrays in case-insensitive natural order; `setcookie()` stores data in a cookie variable.',
      'Classic ASP default scripting language = VBScript; variable declaration keyword = `Dim`.',
      'ASP.NET on IIS outputs All HTML code to the browser; Webmaster = person who runs web servers.',
      'Web Security triad: prevent SQLi with Prepared Statements, XSS with Output Encoding/CSP, and CSRF with CSRF Tokens + SameSite cookies.',
    ],
    tables: [
      {
        title: 'Client-Side Scripting vs Server-Side Scripting',
        headers: ['Dimension', 'Client-Side Scripting', 'Server-Side Scripting'],
        rows: [
          ['Execution Location', 'User\'s Web Browser', 'Remote Web Server (Apache, Nginx, IIS, Node)'],
          ['Source Code Visibility', 'Visible via "View Page Source" / DevTools', 'Hidden securely on server (browser receives HTML/JSON)'],
          ['Database Access', 'No direct DB access (uses APIs)', 'Full direct access to SQL/NoSQL databases & file system'],
          ['Languages', 'JavaScript (TypeScript compiles to JS)', 'PHP, ASP.NET (C#), JSP (Java), Python, Node.js, Ruby'],
          ['Primary Role', 'UI interactivity, animations, instant form validation', 'Auth, business logic, DB queries, secure payments'],
        ],
      },
      {
        title: 'Major Web Vulnerabilities: SQLi vs XSS vs CSRF',
        headers: ['Attack', 'Target / Mechanism', 'Primary Prevention'],
        rows: [
          ['SQL Injection (SQLi)', 'Injects malicious SQL syntax into backend DB queries', 'Prepared Statements / Parameterized Queries + Least Privilege DB user'],
          ['Cross-Site Scripting (XSS)', 'Injects malicious JS into trusted web pages executed in victim browser', 'Output HTML Encoding (`htmlspecialchars`), avoid `innerHTML`, CSP, `HttpOnly` cookies'],
          ['Cross-Site Request Forgery (CSRF)', 'Abuses browser auto-sent cookies to forge requests from third-party site', 'Anti-CSRF Tokens + `SameSite=Lax/Strict` cookies'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'PHP: `foreach` Loop, `natcasesort()`, `setcookie()` & Secure Prepared Statement',
        language: 'php',
        code: `<?php
// Single-line comment in PHP
setcookie("theme", "dark", time() + 3600, "/"); // Store cookie for 1 hour

$files = ["img12.png", "img2.png", "Img1.png", "img10.png"];
natcasesort($files); // Case-insensitive natural order sort

foreach ($files as $file) {
    echo htmlspecialchars($file) . "\\n"; // XSS-safe output encoding!
}

// SQLi-safe Prepared Statement (PDO):
// $stmt = $pdo->prepare("SELECT id, name FROM users WHERE email = ?");
// $stmt->execute([$email]);
?>`,
        output: `Img1.png
img2.png
img10.png
img12.png`,
        explanation:
          'Demonstrates PHP single-line `//` comment, `setcookie()`, `natcasesort()` natural ordering (`Img1` -> `img2` -> `img10` -> `img12` instead of lexicographical `img10` before `img2`), `foreach` iteration, `htmlspecialchars()` XSS defense, and PDO prepared statements against SQLi.',
      },
    ],
    commonMisconceptions: [
      'Trap: Believing client-side JavaScript form validation alone makes an app secure. FALSE! Attackers bypass browser JS trivially using `curl`/Postman — ALWAYS revalidate and sanitize on the **server side**!',
      'Trap: Assuming `sort()` and `natcasesort()` give identical order on `"img2"` vs `"img10"`. Standard `sort()` puts `"img10"` BEFORE `"img2"`, whereas `natcasesort()` puts `"img2"` BEFORE `"img10"`.',
    ],
    examTips: [
      'PHP direct hits: Full form = PHP: Hypertext Preprocessor (ch10-q0173); Comment = `//` (ch10-q0174); Loops = `for`, `while`, `do-while`, `foreach` (ch10-q0149); Natural sort = `natcasesort()` (ch10-q0150); Cookie = `setcookie()` (ch10-q0164).',
      'ASP direct hits: Default language = VBScript (ch10-q0170); Variable keyword = `Dim` (ch10-q0171); ASP.NET on IIS viewed in browser = All HTML code (ch10-q0167).',
      'Person running web servers = Webmaster (ch10-q0133).',
    ],
    realWorldApplications: [
      'WordPress (PHP), enterprise portals (ASP.NET Core, Spring/JSP), and cloud APIs (Node.js) all enforce server-side prepared statements, output escaping, and SameSite/CSRF protections in production.',
    ],
    connectionsToOtherTopics: [
      'Ties together HTML/CSS frontends (10-02), HTTP/Cookies/Sessions (10-03), and JS/XML (10-04) into complete full-stack Web Engineering.',
    ],
    pdfQuestionIds: [
      'ch10-q0133', 'ch10-q0137', 'ch10-q0149', 'ch10-q0150', 'ch10-q0152',
      'ch10-q0164', 'ch10-q0167', 'ch10-q0170', 'ch10-q0171', 'ch10-q0173', 'ch10-q0174',
    ],
  },
];

const learningChecklist = [
  'Explain Internet architecture (ARPANET, Packet Switching, ISP gateway), URL/URI/URN components, DNS resolution, and core protocols (HTTP/HTTPS/SSL, FTP, Telnet/SSH, VoIP).',
  'Trace the Email protocol stack: SMTP (send), POP3 vs IMAP (receive), and MIME (multimedia attachments).',
  'Distinguish Web Browsers from Search Engines (Crawlers, WWWW), and explain Cookies, Geolocation, Wireframes, Web 1.0/2.0/3.0, and Cloud models (IaaS/PaaS/SaaS).',
  'Author valid HTML5 pages using `<!DOCTYPE html>`, semantic tags (`<nav>`, `<figure>`, `<meter>`, `<cite>`, `<abbr>`, `<bdo>`, `<address>`), empty tags (`<br>`, `<hr>`, `<img>`), hyperlinks (`#anchor`, `mailto:`), and Image Maps (`<map>`).',
  'Build HTML Lists (`<ul>`, `<ol type>`, `<dl>`), Tables (`rowspan`, `colspan`, `cellpadding` vs `cellspacing`, CSS alignment), and Forms (unlimited per page, GET vs POST).',
  'Apply Inline, Internal (`<style>`), and External (`.css`) stylesheets, calculate CSS Specificity tuples, compute CSS Box Model widths, and use Flexbox/Grid.',
  'Convert RGB to CMY (`C=1-R, M=1-G, Y=1-B`), recall RGB Black `(0,0,0)`, and map HSL Hue angles (`0°=Red, 120°=Green, 240°=Blue`).',
  'Compare Static vs Dynamic websites, 3-Tier/MVC Web Architecture, HTTP status code classes (1xx–5xx), AJAX, REST vs SOAP, WebSockets, and Cookies vs Sessions (20 min default) vs LocalStorage.',
  'Distinguish Well-Formed XML from Valid XML, write XML Prologs/Namespaces/DTDs (`+`, `*`, `?`), and explain the XML Parser\'s role (XML -> XML DOM).',
  'Trace JavaScript `var`/`let`/`const`, dynamic typing, hoisting, closures, callbacks, `==` vs `===`, BOM (`window` dialogs, `location.reload()`), DOM selectors, `onmouseover`/`onmouseout`, and jQuery.',
  'Contrast Client-Side vs Server-Side scripting (PHP `foreach`/`natcasesort()`/`setcookie()`, ASP `VBScript`/`Dim`, ASP.NET on IIS outputting pure HTML, JSP, Node.js).',
  'Diagnose and mitigate SQL Injection (Prepared Statements), XSS (Output Encoding & CSP), and CSRF (CSRF Tokens & SameSite cookies).',
];

const importantConceptsToRemember = [
  {
    category: 'Fact',
    title: 'Internet = Packet-Switched Network of Networks',
    detail: 'Originated for military intelligence/research (ARPANET), connected via ISP gateways, governed by protocols, and operates on Packet Switching.',
  },
  {
    category: 'Acronym',
    title: 'URL, SSL, MIME, WWWW & SGML',
    detail: 'URL = Uniform Resource Locator; SSL = Secure Sockets Layer; MIME = Multipurpose Internet Mail Extensions; WWWW = World Wide Web Worm; SGML = parent of HTML & XML.',
  },
  {
    category: 'Trap',
    title: 'Web Browser vs Search Engine',
    detail: 'Chrome, Firefox, Edge, Internet Explorer are Browsers (NOT Search Engines); Google, Bing, Yahoo are Search Engines; MINIX (OS) & Acrobat Reader (PDF viewer) are NOT Browsers.',
  },
  {
    category: 'Rule',
    title: 'HTML Basics & Attribute Placement',
    detail: 'HTML (Tim Berners-Lee) is a Markup Language (NOT a programming language). Root tag = `<html>`; `<title>` goes inside `<head>`; attributes ALWAYS go in the START tag; 6 heading levels (`<h1>`–`<h6>`).',
  },
  {
    category: 'Tag',
    title: 'High-Yield HTML5 Semantic & Formatting Tags',
    detail: '`<!DOCTYPE html>`, `<nav>` (links), `<figure>` (images/graphs), `<meter>` (gauge), `<abbr title="">` (tooltip), `<cite>` (work titles), `<bdo>` (text direction), `<del>`/`<ins>`, `<sup>`/`<sub>`, `<address>`.',
  },
  {
    category: 'Difference',
    title: 'Table `cellpadding` vs `cellspacing` & `GET` vs `POST`',
    detail: '`cellpadding` = space between cell border and content; `cellspacing` = space between cells. `GET` sends query in URL (reads); `POST` sends payload in HTTP body (logins/writes). Unlimited `<form>` tags per page.',
  },
  {
    category: 'Formula',
    title: 'Web Color Spaces: RGB, CMY & HSL',
    detail: 'Black = `RGB(0, 0, 0)`. Subtractive CMY = `(1-R, 1-G, 1-B)` (e.g., RGB `(0.2,1,0.5)` -> CMY `(0.8,0,0.5)`). HSL Hue wheel: `0° = Red, 120° = Green, 240° = Blue`.',
  },
  {
    category: 'Rule',
    title: 'CSS Types, Properties & Specificity',
    detail: 'External `.css` restyles an entire site; Internal uses `<style>` in `<head>`. `font-weight` = boldness; `list-style` = list shorthand. Specificity: Inline > ID > Class > Element.',
  },
  {
    category: 'Fact',
    title: 'DHTML, DOM Tree, AJAX & Default Session Timeout',
    detail: 'DHTML = Dynamic HTML (HTML+CSS+JS+DOM, NOT a language). DOM = Parent-Child tree. AJAX = Asynchronous JavaScript and XML. Default page session idle timeout = 20 minutes.',
  },
  {
    category: 'Rule',
    title: 'XML Strictness: Well-Formed vs Valid & DTD',
    detail: 'XML stores & transports data via custom case-sensitive tags (names cannot start with `xml`). Valid XML = Well-Formed + DTD/XSD compliant. DTD frequency: `+` (1+), `*` (0+), `?` (0 or 1). Namespace = globally unique names. CSS CAN style XML!',
  },
  {
    category: 'Rule',
    title: 'JavaScript Core, BOM & DOM Traps',
    detail: 'JS types belong to values (dynamic), identifiers are case-sensitive & cannot start with digits (`10Number` invalid). Callback = function passed as parameter. `window` = master container; `document` = page content; `confirm()` = OK+Cancel; `location.reload()` = refresh; hover = `onmouseover`/`onmouseout`.',
  },
  {
    category: 'Fact',
    title: 'PHP & ASP/ASP.NET Exam Essentials',
    detail: 'PHP = "PHP: Hypertext Preprocessor"; comment `//`; 4 loops (`for`, `while`, `do-while`, `foreach`); `natcasesort()` = natural sort; `setcookie()` = store cookie. Classic ASP uses `VBScript` & `Dim`; ASP.NET on IIS delivers pure HTML to browser.',
  },
  {
    category: 'Security',
    title: 'Web Security Triad: SQLi, XSS & CSRF',
    detail: 'Block SQLi via Prepared Statements, block XSS via HTML Output Encoding + CSP + `HttpOnly`, and block CSRF via Anti-CSRF Tokens + `SameSite` cookies.',
  },
  {
    category: 'Architecture',
    title: 'HTTP Status Codes & Browser Multi-Threading',
    detail: '1xx Info, 2xx Success (200 OK), 3xx Redirect (301/304), 4xx Client Error (401/403/404), 5xx Server Error (500). Multiple browser threads speed up loading pages with many small images.',
  },
  {
    category: 'Cloud & Design',
    title: 'Wireframing, Geolocation & Cloud Service Models (IaaS / PaaS / SaaS)',
    detail: 'Wireframes sketch page content layout & inter-page navigation before coding; Geolocation shares location with trusted sites; Cloud offers IaaS (VMs), PaaS (App Platform), and SaaS (Ready Apps).',
  },
];

writeTheoryChapter({
  chapterId: '10',
  overview:
    'Chapter 10 (Internet Technology, Web Design and Web Technology, Book Pages 501–525, 175 Original PDF MCQs) delivers complete, textbook-grade mastery across all 4 original subchapters: Internet Architecture, Protocols, Email & Cloud Trends (10-01); HTML5 Semantics, Lists, Tables, Forms, CSS Selectors/Specificity/Box Model & RGB/CMY/HSL Color Models (10-02); Web Architecture, HTTP Status Codes, AJAX/REST/SOAP, Cookies/Sessions/LocalStorage & Web Project Teams (10-03); and XML/DTD/Namespaces, Client-Side JavaScript (BOM, DOM, Events, Closures, jQuery), Server-Side Programming (PHP, ASP/ASP.NET, JSP, Node.js) & Web Security (10-04). Grounded 100% in original PDF MCQs with crisp English definitions, intuitive Hinglish explanations, and verified code snippets.',
  topics,
  learningChecklist,
  importantConceptsToRemember,
  references: CH10_REFERENCES,
});
