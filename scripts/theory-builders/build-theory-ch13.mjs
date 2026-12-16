// Textbook-grade Theory Builder for Chapter 13: Computer Graphics
// Grounded strictly in all 88 original uploaded PDF MCQs across all 8 subchapters (13-01 to 13-08).

import { writeTheoryChapter } from '../theory-helper.mjs';

const CH13_REFERENCES = [
  'Donald Hearn & M. Pauline Baker, Computer Graphics with OpenGL, 4th Ed., Pearson Education',
  'James D. Foley, Andries van Dam, Steven K. Feiner & John F. Hughes, Computer Graphics: Principles and Practice, 3rd Ed., Addison-Wesley',
  'Rafael C. Gonzalez & Richard E. Woods, Digital Image Processing, 4th Ed., Pearson',
  'Ze-Nian Li, Mark S. Drew & Jiangchuan Liu, Fundamentals of Multimedia, 3rd Ed., Springer',
  'NCERT Computer Science & Multimedia Reference Standards (ISO/IEC GKS, JPEG, MPEG)',
];

const ch13Topics = [
  // ==================== 13-01 ====================
  {
    subChapterId: '13-01',
    title: 'Types of Computer Graphics, Raster vs Vector, Color Models & Image File Formats',
    summaryIntro:
      'Computer Graphics is the art and science of creating, storing, manipulating, and displaying visual images using computers. Understanding the foundational distinction between Interactive and Non-Interactive graphics, Raster (Bitmap) vs Vector representations, pixel geometry (resolution, aspect ratio, DPI/PPI), primary color models (RGB, CMY/CMYK, HSV, YIQ), and standard image file formats (BMP, JPEG, PNG, GIF, TIFF, SVG) unlocks every downstream display and rendering topic.',
    definitions: [
      {
        term: 'Computer Graphics vs Digital Image Processing (DIP)',
        englishDefinition:
          '**Computer Graphics** refers to synthesizing and designing images from geometric/mathematical models (Models → Image). **Digital Image Processing (DIP)** takes an existing digital image as input and applies algorithms for enhancement, noise removal, restoration, compression, or feature extraction (Image → Enhanced Image/Information).',
        hinglishExplanation:
          'Computer Graphics mein hum math aur coordinates se nayi image *design/create* karte hain (jaise 3D games, CAD drawings); jabki Digital Image Processing mein pehle se maujood photo ko improve, restore, ya analyze kiya jata hai (jaise blur hatana, contrast badhana, medical X-ray enhance karna).',
      },
      {
        term: 'Raster (Bitmap) Graphics vs Vector Graphics',
        englishDefinition:
          '**Raster (Bitmap) Graphics** represent an image as a rectangular 2D grid (array) of discrete picture elements (**pixels**) stored in a frame buffer; scaling up causes pixelation (jaggies). **Vector Graphics** represent images using mathematical equations (points, lines, curves, polygons) and scale infinitely without loss of sharpness.',
        hinglishExplanation:
          'Raster/Bitmap image ek 2D pixel grid (matrix) hoti hai — zoom karne par phat jaati hai (jaise JPEG/PNG photos). Vector image mathematical formulas (lines, curves) se banti hai — kitna bhi zoom karo bilkul sharp rehti hai (jaise SVG logos, CAD blueprints).',
      },
      {
        term: 'Pixel, Resolution & Aspect Ratio',
        englishDefinition:
          'A **Pixel** (Picture Element) is the smallest addressable dot on a display screen. **Resolution** is the total number of pixels stored in the frame buffer (or maximum non-overlapping points on a CRT, expressed as `W × H` or pixels per inch `PPI/DPI`). **Aspect Ratio** is the ratio of image/screen **Width to Height** (`W : H`).',
        hinglishExplanation:
          'Screen ka sabse chhota dot Pixel hai. Total pixels ki ginti (`1920 × 1080`) ya per-inch density (`PPI`) ko Resolution kehte hain. Width aur Height ke anupaat (`W/H`, jaise `16:9` ya `4:3`) ko Aspect Ratio kehte hain.',
      },
      {
        term: 'Color Models (RGB, CMY/CMYK, HSV, YIQ)',
        englishDefinition:
          'A **Color Model** is a mathematical coordinate system for specifying colors: **RGB** (Red, Green, Blue — additive model for emissive monitors), **CMY/CMYK** (Cyan, Magenta, Yellow, Key/Black — subtractive model for printing), **HSV** (Hue = dominant wavelength, Saturation = purity, Value = brightness), and **YIQ** (luminance `Y` + chrominance `I, Q` used in NTSC analog TV).',
        hinglishExplanation:
          'Monitor/screen light emit karte hain isliye **RGB** (additive: R+G+B = White) use hota hai. Printer ink light absorb karti hai isliye **CMY/CMYK** (subtractive: C+M+Y = Black) use hota hai. **HSV** human perception ke kareeb hai jahan **Hue** color ki **wavelength** batata hai.',
      },
    ],
    detailedContent: `### 1. Classification of Computer Graphics
1. **By User Control:**
   - **Interactive Computer Graphics:** Two-way communication where the user dynamically controls the displayed content via input devices (mouse, keyboard, joystick, stylus) and sees immediate visual feedback (e.g., Video Games, AutoCAD, Flight Simulators, GUI Operating Systems).
   - **Non-Interactive (Passive) Computer Graphics:** One-way display where the observer has no control over the image content (e.g., TV titles, pre-rendered movie animations, static screensavers).
2. **By Image Representation (Core Exam Concept!):**
   - **Raster (Bitmap) Graphics:** Stores color/intensity values for every pixel in a **2-D array** inside the **Frame Buffer**. Ideal for rich photographs and continuous-tone shading, but file size grows quadratically with resolution and enlarging causes blocky aliasing.
   - **Vector Graphics:** Stores geometric primitives (endpoints, radii, Bezier control points, stroke/fill attributes) as a display list. Compact file size for diagrams/fonts, resolution-independent, and crisp at any zoom level.

### 2. Pixel Storage & Basic Building Blocks
- In memory, a raster image is naturally stored using a **2-D array** \`image[height][width]\` where each cell holds a pixel’s intensity (grayscale) or color index/RGB triple.
- Inside a graphics hardware system, this complete array of pixel intensities is held in a dedicated high-speed memory region called the **Frame Buffer** (also called *Refresh Buffer*).
- The most fundamental **graphic primitives** (basic building blocks of computer graphics) are **Points** and **Lines** — all complex polylines, polygons, circles, and 3D meshes are ultimately composed from points and line segments!

### 3. Color Models & Exact Conversions
- **Three-Primary Color Models:** Both **RGB** and **CMY** are defined using three primary colors and occupy a unit color cube \`[0, 1]^3\`:
  - **RGB (Additive):** \`(0, 0, 0)\` = Black, \`(1, 1, 1)\` = White, \`(1, 0, 0)\` = Red, \`(0, 1, 0)\` = Green, \`(0, 0, 1)\` = Blue.
  - **CMY (Subtractive):** Exact complement of RGB! \`C = 1 - R\`, \`M = 1 - G\`, \`Y = 1 - B\`. Conversely, \`R = 1 - C\`, \`G = 1 - M\`, \`B = 1 - Y\`.
  - **CMYK:** Adds a dedicated **Black (Key, K)** ink channel for printers because mixing real C, M, Y inks yields muddy dark brown and wastes expensive colored ink.
- **HSV / HSB (Hue, Saturation, Value/Brightness):**
  - **Hue (H):** The pure dominant color perception, directly related to the **dominant wavelength** of light (angle \`0°–360°\`: \`0°\` Red, \`120°\` Green, \`240°\` Blue).
  - **Saturation (S):** Purity of color (amount of white mixed in; \`0%\` = gray, \`100%\` = pure vivid color).
  - **Value (V):** Overall brightness/intensity (\`0%\` = black).
- **YIQ (NTSC TV) & YCbCr (JPEG/MPEG):** Separate **Luminance (\`Y\`, grayscale brightness)** from **Chrominance** (color difference). Exploits the human eye’s higher sensitivity to brightness than to fine color detail, enabling chroma subsampling (\`4:2:0\`) and backward compatibility with black-and-white TVs.

### 4. Standard Graphics & Image File Formats
- **BMP / DIB (\`.bmp\`, \`.dib\`):** Device Independent Bitmap; typically uncompressed, supports \`1, 4, 8, 16, 24, 32\` bits per pixel (NEVER 128-bit!).
- **GIF (\`.gif\` — Graphics Interchange Format):** Uses lossless **LZW** compression limited to **8-bit (256 colors)** palette; supports transparency and simple frame animation — historically the most classic lightweight format for **graphics embedded within Internet/web documents**.
- **JPEG / JPG (\`.jpg\`, \`.jpeg\` — Joint Photographic Experts Group):** **Lossy** compression using **DCT (Discrete Cosine Transform)** + Quantization + Huffman coding; ideal for natural photographs, supports 24-bit True Color.
- **PNG (\`.png\` — Portable Network Graphics):** **Lossless** (DEFLATE) compression supporting 24/32-bit color with full **alpha-channel transparency**; created as a patent-free web successor to GIF.
- **TIFF (\`.tif\`, \`.tiff\` — Tagged Image File Format):** Flexible, high-quality format (uncompressed or lossless LZW/PackBits) heavily used in desktop publishing, scanning, and medical/geospatial imaging.
- **SVG (\`.svg\` — Scalable Vector Graphics):** XML-based **vector** format for crisp web icons, charts, and logos.
- *(Note: **WAV** and **MP3** are audio formats — NOT graphics formats!)*`,
    keyPoints: [
      '**Computer Graphics** refers to designing/synthesizing images; **Digital Image Processing (DIP)** enhances, restores, or analyzes existing images (all of image sharpening, noise removal, restoration, recognition are DIP examples).',
      'Two fundamental types of Computer Graphics: **Raster (Bitmap)** and **Vector**.',
      'A **Bitmap** is a collection of **pixels** stored logically in a **2-D array** and physically in the **Frame Buffer**.',
      '**Resolution** = number of pixels stored in the frame buffer (`W × H`), or pixel density (`PPI/DPI`).',
      '**TIFF** = **Tagged Image File Format**; **GIF** = most classic format for embedded Internet graphics; **JPEG** = lossy photographic format; **PNG** = lossless with alpha transparency; **SVG** = XML vector format.',
      'Both **RGB** (additive) and **CMY** (subtractive) are **three-primary** color models related by `RGB = (1 - C, 1 - M, 1 - Y)`.',
    ],
    formulas: [
      {
        name: 'RGB ↔ CMY Color Conversion',
        formula: 'R = 1 − C,   G = 1 − M,   B = 1 − Y   (and C = 1 − R, M = 1 − G, Y = 1 − B)',
        variables: 'All color components normalized to the unit interval [0, 1].',
        derivationOrNote: 'CMY is the exact subtractive complement of the additive RGB cube.',
        example: 'CMY (0.25, 0.65, 0) → RGB = (1 − 0.25, 1 − 0.65, 1 − 0) = (0.75, 0.35, 1).',
      },
      {
        name: 'Aspect Ratio & Spatial Resolution (PPI)',
        formula: 'Aspect Ratio = Width / Height;    PPI = Pixels along one side / Physical length (inches)',
        variables: 'Width and Height in identical units (pixels or inches).',
        derivationOrNote: 'Preserving aspect ratio prevents horizontal/vertical stretching when resizing.',
        example: 'A 2 in × 2 in image with 512 × 512 pixels has resolution 512 / 2 = 256 PPI.',
      },
    ],
    tables: [
      {
        title: 'Raster (Bitmap) Graphics vs Vector Graphics',
        headers: ['Feature', 'Raster / Bitmap Graphics', 'Vector Graphics'],
        rows: [
          ['Building Block', '2D grid of **Pixels**', 'Mathematical paths (points, lines, curves, polygons)'],
          ['Scaling Behavior', 'Loses sharpness (pixelation / jaggies)', '**Resolution-independent** (infinitely sharp)'],
          ['Best Suited For', 'Photographs, complex textures, shading', 'Logos, icons, fonts, CAD blueprints, charts'],
          ['File Size Drivers', 'Resolution × Color Depth (`W × H × bpp`)', 'Number of geometric primitives / equations'],
          ['Common Formats', 'BMP/DIB, JPEG, PNG, GIF, TIFF', 'SVG, EPS, AI, DXF, PDF vector paths'],
        ],
      },
      {
        title: 'Standard Graphics File Formats Comparison',
        headers: ['Format', 'Full Form', 'Type & Compression', 'Color Depth & Key Exam Fact'],
        rows: [
          ['**TIFF**', 'Tagged Image File Format', 'Raster — Lossless / Uncompressed', 'Up to 24/48-bit; publishing & scanning'],
          ['**GIF**', 'Graphics Interchange Format', 'Raster — Lossless (LZW)', '8-bit (256 colors); animation & Internet documents'],
          ['**JPEG**', 'Joint Photographic Experts Group', 'Raster — **Lossy (DCT)**', '24-bit True Color; best for photos'],
          ['**PNG**', 'Portable Network Graphics', 'Raster — Lossless (DEFLATE)', '24/32-bit with alpha transparency'],
          ['**BMP/DIB**', 'Bitmap / Device Independent Bitmap', 'Raster — Usually Uncompressed', '1, 4, 8, 16, 24, 32-bit (NOT 128-bit)'],
          ['**SVG**', 'Scalable Vector Graphics', 'Vector — XML text', 'Infinitely scalable web graphics'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'CMY to RGB Conversion & Aspect Ratio Calculation (Original PDF `ch13-q0060`, `ch13-q0061`)',
        problem: '(a) Find the RGB coordinates of a color at `(0.25, 0.65, 0)` in CMY space. (b) An image has height `4.5 inches` and aspect ratio `1.5`. Find its width.',
        steps: [
          'For (a), apply the complement law `R = 1 - C`, `G = 1 - M`, `B = 1 - Y`.',
          '`R = 1 - 0.25 = 0.75`, `G = 1 - 0.65 = 0.35`, `B = 1 - 0 = 1.0` → RGB = `(0.75, 0.35, 1)`.',
          'For (b), recall `Aspect Ratio = Width / Height` → `Width = Aspect Ratio × Height`.',
          '`Width = 1.5 × 4.5 = 6.75 inches`.',
        ],
        finalAnswer: '(a) RGB = `(0.75, 0.35, 1)`  |  (b) Width = `6.75 inches`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A `1-bit` per pixel frame buffer is strictly called a **Bitmap** (only 2 colors: black/white), whereas a multi-bit per pixel frame buffer (e.g., 8-bit, 24-bit) is technically called a **Pixmap** (though "bitmap" is also used colloquially for any raster image).',
      'Aspect Ratio is **Width : Height** (NOT Height : Width!). Always multiply Height by Aspect Ratio to get Width.',
    ],
    commonMisconceptions: [
      'Thinking RGB is used for printers — FALSE! Monitors/displays emit light (**RGB additive**), while printers deposit ink (**CMY/CMYK subtractive**).',
      'Confusing GIF with lossy compression — GIF uses **lossless LZW** compression, though converting a 24-bit photo down to GIF’s 256-color palette causes color quantization loss.',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0001`): TIFF stands for **Tagged Image File Format**.',
      'PDF FAQ (`ch13-q0002`): Most appropriate format for graphics embedded in Internet documents → **GIF**.',
      'PDF FAQ (`ch13-q0005`, `q0008`, `q0009`): Array of pixels stored in **Frame buffer**; suitable array type is **2-D array**; number of pixels stored in frame buffer is **Resolution**.',
      'PDF FAQ (`ch13-q0006`, `q0007`): Computer graphics types = **Raster and Vector**; Bitmap = collection of **Pixels**.',
    ],
    realWorldApplications: ['Web design (SVG/PNG/JPEG), medical radiology & satellite DIP, desktop publishing (TIFF/CMYK), CAD/CAM engineering, and video game rendering.'],
    connectionsToOtherTopics: ['Frame Buffer Memory Sizing (13-03)', 'Color Depth & Pixmaps (13-06)'],
    pdfQuestionIds: ['ch13-q0001', 'ch13-q0002', 'ch13-q0003', 'ch13-q0004', 'ch13-q0005', 'ch13-q0006', 'ch13-q0007', 'ch13-q0008', 'ch13-q0009'],
  },

  // ==================== 13-02 ====================
  {
    subChapterId: '13-02',
    title: 'Graphic Displays: CRT, Random Scan vs Raster Scan, Emissive vs Non-Emissive & Scan Artifacts',
    summaryIntro:
      'Display devices convert digital frame-buffer data into visible light. Mastering Cathode Ray Tube (CRT) physics (electron gun, focusing/deflection plates, phosphor fluorescence vs persistence, horizontal/vertical retrace), Random Scan (Vector) vs Raster Scan architectures, Beam Penetration vs Shadow Mask color CRTs, Flat-Panel Displays (Emissive LED/Plasma/OLED vs Non-Emissive LCD), DVST memory tubes, scan conversion artifacts, dithering, and monitor geometry calculations covers every display MCQ.',
    definitions: [
      {
        term: 'Fluorescence, Phosphorescence & Persistence',
        englishDefinition:
          '**Fluorescence** is the light emitted by phosphor coating *during* direct exposure to the electron beam. **Phosphorescence** is the afterglow emitted *after* the electron beam stops striking the phosphor. **Persistence** is the time taken for the emitted light to decay to one-tenth (10%) of its initial intensity.',
        hinglishExplanation:
          'Jab electron beam phosphor par takra rahi hoti hai us waqt jo roshni nikalti hai woh **Fluorescence** hai. Beam hatne ke baad jo chamak thodi der tak rehti hai woh **Phosphorescence**, aur us chamak ke 10% tak ghatne ka samay **Persistence** kehlata hai.',
      },
      {
        term: 'Horizontal Retrace & Vertical Retrace',
        englishDefinition:
          'In a raster-scan CRT, **Horizontal Retrace** is the return path of the turned-off electron beam from the right end of a scan line back to the left edge of the next scan line. **Vertical Retrace** is the return path from the bottom-right corner of the screen back to the top-left corner to begin the next refresh frame.',
        hinglishExplanation:
          'Ek scan line right side tak draw karne ke baad beam ka wapas left edge par aana **Horizontal Retrace** hai; aur poori screen (bottom-right) finish karke wapas top-left par jaana **Vertical Retrace** hai.',
      },
      {
        term: 'Emissive vs Non-Emissive Flat-Panel Displays',
        englishDefinition:
          '**Emissive displays** convert electrical energy directly into visible light (e.g., CRT, Plasma Panel, LED, OLED, Electroluminescent). **Non-emissive displays** use optical effects (polarization/light valves) to modulate sunlight or an external backlight rather than generating light themselves (e.g., **LCD — Liquid Crystal Display**).',
        hinglishExplanation:
          'Jo display khud electricity ko light mein badle woh **Emissive** (CRT, Plasma, LED, OLED). **LCD (Liquid Crystal Device)** khud light nahi banata balki backlight ko block/pass karta hai, isliye LCD **Non-Emissive** hai!',
      },
      {
        term: 'Dithering & Halftoning',
        englishDefinition:
          '**Halftoning** simulates continuous shades of gray/color on bilevel/limited-color devices by varying dot sizes or pixel patterns (reducing spatial resolution). **Dithering** approximates halftones using pseudo-random or ordered noise matrices of pixel intensities *without reducing spatial resolution*.',
        hinglishExplanation:
          'Kam colors mein zyada shades ka illusion banane ki technique **Dithering** hai — yeh spatial resolution kam kiye bina halftones ko approximate karti hai.',
      },
    ],
    detailedContent: `### 1. Cathode Ray Tube (CRT) Architecture
A CRT consists of:
1. **Electron Gun (Heating Filament + Cathode + Control Grid):** Heated cathode emits electrons (thermionic emission); control grid voltage regulates beam intensity (brightness).
2. **Focusing & Accelerating Anodes:** Narrow electrons into a sharp beam and accelerate them at high voltage toward the phosphor screen.
3. **Deflection System (Magnetic Coils / Electrostatic Plates):** Horizontal and vertical deflection steer the beam to exact \`(x, y)\` coordinates on the screen.
4. **Phosphor-Coated Screen:** Kinetic energy of electrons excites phosphor atoms, emitting **Fluorescence** during beam impact and **Phosphorescence** afterward.
- **Refresh Rate & Flicker:** To prevent visible flicker on low-persistence CRT phosphors, the screen must be redrawn at **60–80 Hz** (frames per second).
- **Interlaced vs Non-Interlaced (Progressive) Scanning:** Interlacing draws all **odd scan lines** in the first pass (1/60 s) and all **even scan lines** in the second pass (1/60 s), cutting bandwidth while maintaining perceived 60 Hz smoothness. Progressive (non-interlaced) draws every line sequentially from top to bottom.

### 2. Random Scan (Vector) vs Raster Scan Displays
- **Random Scan (Vector / Calligraphic) Display:** The electron beam is directed **only to the parts of the screen where a picture is to be drawn**, tracing lines directly from vertex to vertex using a **Display File (Refresh Display File)**. Produces razor-sharp lines with high resolution, ideal for line-drawing CAD wireframes, but **cannot display realistic shaded scenes**.
- **Raster Scan Display:** The electron beam sweeps across the entire screen **top-to-bottom, left-to-right, one horizontal scan line at a time**, exactly like a **television monitor**. Pixel intensities are read from the **Frame Buffer**. Ideal for realistic shaded scenes, photographs, and filled polygons, though diagonal lines exhibit **aliasing (jaggies)**.

### 3. Color CRT Methods & Memory Tube (DVST)
- **Beam Penetration Method (Random Scan):** Two phosphor layers (Red outer, Green inner). Beam speed (acceleration voltage) decides penetration depth: slow = Red, fast = Green, intermediate = Orange/Yellow. Produces only **4 colors** (low cost, poor color quality).
- **Shadow Mask Method (Raster Scan):** Three electron guns (R, G, B) fire through tiny holes in a perforated **Shadow Mask** grid onto **delta-triad phosphor dots** (R, G, B) on the screen. Produces **millions of full-spectrum colors**!
- **Direct View Storage Tube (DVST / Memory Tube Display):** Stores picture information directly as a positive charge distribution on a **storage grid** inside the CRT behind the phosphor screen using a **primary gun** (writes pattern) and **flood gun** (maintains display continuously without refresh!). Components: Writing/Primary gun, Flood gun, Storage grid, Collector, Phosphor screen. *(**Liquid Crystal** is NOT a component of a memory tube display!)*

### 4. Adverse Side Effects of Scan Conversion (PDF Favorite!)
Converting continuous geometric primitives into discrete pixel grids on a raster display introduces three classic visual defects:
1. **Staircase Appearance (Jaggies / Aliasing):** Diagonal lines and curves look jagged like stairs.
2. **Unequal Brightness of Slanted Lines:** A diagonal line of length \`L\` has fewer pixels per unit length (\`1/√2 ≈ 0.707\`) than a horizontal/vertical line of the same length, making slanted lines appear dimmer!
3. **Picket Fence Problem:** Regular periodic patterns (like fence posts) aligned imperfectly with the pixel grid cause uneven gaps and distorted widths.
*(Note: **Rasterization** is the conversion process itself, and **Pre-filtering** is an anti-aliasing fix — neither is an adverse side effect!)*

### 5. CAD Hardcopy Output & Monitor Geometry
- **Digital Plotter** (Drum / Flatbed pen plotter) is used by high-quality **CAD systems** for precise large-format engineering drawings, blueprints, and graphs.
- **Monitor Physical Width & Height from Diagonal \`D\` and Aspect Ratio \`W : H\`:** By Pythagoras theorem, \`D² = (W·k)² + (H·k)²\`, so **\`Width = D × W / √(W² + H²)\`** and **\`Height = D × H / √(W² + H²)\`**!`,
    keyPoints: [
      'Light emitted *during* electron beam exposure = **Fluorescence**; afterglow = **Phosphorescence**; decay time to 10% = **Persistence**.',
      '**Horizontal Retrace** = beam returning from right end to left edge of the CRT; **Vertical Retrace** = bottom-right back to top-left.',
      '**LCD (Liquid Crystal Device)** is **NON-emissive** (and NOT a component of a DVST memory tube display!); LED, OLED, Plasma, CRT are **emissive**.',
      '**Raster scan** displays are CRT graphic devices that can use a **television monitor** because pictures are composed of horizontal scan lines.',
      'Adverse side effects of scan conversion: **(A) Staircase appearance**, **(B) Unequal brightness of slanted lines**, and **(C) Picket fence problem**.',
      '**Dithering** approximates halftones *without reducing spatial resolution*; **Digital Plotter** is used for high-quality CAD drawings.',
    ],
    formulas: [
      {
        name: 'Single Bit Plane Size & Frame Buffer Size',
        formula: 'Bit Plane Bits = W × H;    Frame Buffer Bytes = (W × H × bpp) / 8;    KB = Bytes / 1024',
        variables: 'W = horizontal pixels, H = vertical pixels, bpp = bits per pixel.',
        derivationOrNote: 'Each bit plane stores 1 bit per pixel. A 512 × 512 raster has 2^9 × 2^9 = 2^18 bits in a single bit plane!',
        example: '640 × 480 at 12 bpp = (640 × 480 × 12) / 8 = 460,800 B = 450 KB. At 8 bpp (256 colors) = 307,200 B = 300 KB.',
      },
      {
        name: 'Monitor Physical Width & Height from Diagonal',
        formula: 'Width = D × W / √(W² + H²),     Height = D × H / √(W² + H²)',
        variables: 'D = diagonal size in inches, W : H = aspect ratio (e.g., 16 : 9).',
        derivationOrNote: 'Derived from Pythagoras theorem: (W·k)² + (H·k)² = D².',
        example: '22-inch 16:9 monitor: Width = 22 × 16 / √(256 + 81) = 352 / 18.3575 ≈ 19.17 inches.',
      },
    ],
    diagrams: [
      {
        title: 'CRT Structure & Raster Scan Horizontal/Vertical Retrace',
        caption: 'Electron gun sweeps left-to-right across scan lines; beam turns off during retrace.',
        ascii: `               Focusing   Deflection Coils
[Heater|Cathode|Grid] ====> [  N / S  ] ===>  +-----------------------+
    Electron Gun                              | ===================>  | Scan line 1
                                              |  < - - - - - - - - -  | Horizontal Retrace
                                              | ===================>  | Scan line 2
                                              |       ^               |
                                              |      / Vertical       |
                                              |     /  Retrace        |
                                              | ===================>  | Last scan line
                                              +-----------------------+
                                                   Phosphor Screen`,
      },
    ],
    tables: [
      {
        title: 'Random Scan (Vector) vs Raster Scan Display',
        headers: ['Parameter', 'Random Scan (Vector)', 'Raster Scan'],
        rows: [
          ['Beam Path', 'Directly traces picture lines only', 'Sweeps entire screen line-by-line (like TV)'],
          ['Picture Storage', 'Refresh Display File (line commands)', 'Frame Buffer (2D pixel array)'],
          ['Resolution & Line Quality', 'Very high; smooth, crisp lines', 'Lower; diagonal lines suffer jaggies'],
          ['Realistic Shaded Scenes', 'No (wireframes & line drawings only)', '**Yes** (full shading, photos, fill areas)'],
          ['Color CRT Technique', 'Beam Penetration (4 colors)', 'Shadow Mask (millions of colors)'],
          ['Refresh Rate Dependence', 'Depends on number of lines to draw', 'Constant (60–80 Hz), independent of complexity'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Frame Buffer Sizing & 22-Inch Monitor Width (Original PDF `ch13-q0010`, `q0019`, `q0020`, `q0021`)',
        problem: '(a) Bits in 1 bit plane of `512 × 512` raster? (b) Frame buffer size (KB) for `640 × 480` at `12 bpp` and `8 bpp` (256 colors)? (c) Width of a `22-inch` `16:9` monitor?',
        steps: [
          '(a) `512 = 2^9`, so `512 × 512 = 2^9 × 2^9 = 2^18` pixels → **`2^18` bits** in one 1-bit plane.',
          '(b-1) `12 bpp`: `640 × 480 × 12 / 8 = 640 × 480 × 1.5 = 460,800 bytes`. Divide by `1024`: `460,800 / 1024 =` **`450 KB`**.',
          '(b-2) `8 bpp` (`2^8 = 256` colors): `640 × 480 × 1 byte = 307,200 bytes`. Divide by `1024`: `307,200 / 1024 =` **`300 KB`**.',
          '(c) `16:9` diagonal ratio = `√(16² + 9²) = √(256 + 81) = √337 ≈ 18.3576`.',
          '`Width = 22 × (16 / 18.3576) = 352 / 18.3576 ≈` **`19.17 inches`**.',
        ],
        finalAnswer: '(a) `2^18` bits  |  (b) `450 KB` (12 bpp) and `300 KB` (8 bpp)  |  (c) `19.17 inches`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'In **Oblique Parallel Projections** (`ch13-q0016`), the projectors are parallel to each other, **NOT perpendicular** to the projection plane (perpendicular projectors define *Orthographic* projection!).',
      'Always divide frame buffer bytes by **1024** (binary KB, KiB) for graphics memory MCQs (`307,200 / 1024 = 300 KB`; `460,800 / 1024 = 450 KB`).',
    ],
    commonMisconceptions: [
      'Confusing Fluorescence and Phosphorescence — **Fluorescence** happens *during* beam strike; **Phosphorescence** is the afterglow *after* the beam moves away.',
      'Thinking LCD is emissive because a monitor glows — the glow comes from a separate LED/CCFL backlight; the **Liquid Crystal** layer itself only modulates/filters light, making LCD **non-emissive**!',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0011`): Adverse side effects of scan conversion → **Staircase appearance, Unequal brightness of slanted lines, Picket fence problem** (NOT Rasterization or Pre-filtering!).',
      'PDF FAQ (`ch13-q0012`, `q0013`, `q0015`): Light during beam exposure = **Fluorescence**; Non-emissive display = **LCD**; NOT a component of memory tube display = **Liquid Crystal**.',
      'PDF FAQ (`ch13-q0014`, `q0017`, `q0022`): Approximate halftones without losing spatial resolution = **Dithering**; Horizontal retrace = return to left side; CAD printing/graphs = **Digital plotter**.',
    ],
    realWorldApplications: ['OLED/AMOLED smartphone screens (emissive), IPS-LCD monitors (non-emissive), laser/pen CAD plotters, digital halftone newspaper printing (dithering).'],
    connectionsToOtherTopics: ['Frame Buffer & Video Controller (13-03)', 'Line Drawing & Anti-Aliasing (13-04)'],
    pdfQuestionIds: ['ch13-q0010', 'ch13-q0011', 'ch13-q0012', 'ch13-q0013', 'ch13-q0014', 'ch13-q0015', 'ch13-q0016', 'ch13-q0017', 'ch13-q0018', 'ch13-q0019', 'ch13-q0020', 'ch13-q0021', 'ch13-q0022'],
  },

  // ==================== 13-03 ====================
  {
    subChapterId: '13-03',
    title: 'Frame Buffer, Video Controller, Digitization (Sampling & Quantization) & Multimedia Standards',
    summaryIntro:
      'The Video Controller and Frame Buffer form the hardware heart of raster graphics systems, translating bit planes and Color Lookup Tables (CLUT) into scan-line video signals at fixed frame rates. Alongside hardware architecture, exams heavily test image digitization (Sampling & Quantization), uncompressed video bit-rate math, GKS segments, multimedia input/authoring tools, and JPEG/MPEG/MIDI standards.',
    definitions: [
      {
        term: 'Frame Buffer, Bit Planes & Color Lookup Table (CLUT)',
        englishDefinition:
          'A **Frame Buffer (Refresh Buffer)** is dedicated video RAM storing pixel intensities. Each **Bit Plane** holds 1 bit per pixel; `n` bit planes allow `2^n` simultaneous intensity levels/colors. A **Color Lookup Table (CLUT / Palette)** maps an `n`-bit pixel index into a wider `w`-bit DAC color register (allowing `2^n` simultaneous colors chosen from a `2^w` total color palette).',
        hinglishExplanation:
          'Frame Buffer woh RAM hai jahan screen ke har pixel ka color stored hota hai. Agar har pixel `n` bits ka hai toh `2^n` colors ek saath dikh sakte hain. **CLUT (Palette)** ek index table hoti hai jo kam RAM mein zyada color choices deti hai (jaise 8-bit index se 24-bit palette ke 256 colors chunna).',
      },
      {
        term: 'Video Display Controller (Display Processor)',
        englishDefinition:
          'A specialized hardware processor that repeatedly reads pixel values from the Frame Buffer in sync with raster horizontal/vertical sweep registers (`x`, `y`), passes them through the CLUT and DAC (Digital-to-Analog Converter), and drives the display refresh cycle independently of the CPU.',
        hinglishExplanation:
          'Video Controller CPU ka bhaar kam karta hai — yeh lagataar Frame Buffer se pixel coordinates padhkar monitor ko refresh signal bhejta rehta hai.',
      },
      {
        term: 'Image Function `f(x, y)`, Sampling & Quantization',
        englishDefinition:
          'A monochrome image is modeled mathematically as a 2D function **`f(x, y)`**, where `(x, y)` are spatial coordinates and the amplitude `f` represents the **intensity / brightness** at that point. Digitization requires two steps: **Sampling** (discretizing spatial/time coordinates by taking snapshots at regular intervals) and **Quantization** (discretizing the continuous amplitude/intensity values into finite binary levels).',
        hinglishExplanation:
          'Continuous image ya audio wave ko digital banana 2 steps mein hota hai: **Sampling** (regular time/space intervals par snapshots lena) aur **Quantization** (un snapshots ki amplitude/brightness ko discrete binary numbers mein badalna).',
      },
      {
        term: 'GKS (Graphical Kernel System) Segment',
        englishDefinition:
          'In ISO’s 2D graphics standard **GKS**, a **Segment** is a named collection of graphical primitives bounded by `CREATE SEGMENT` and `CLOSE SEGMENT` commands, allowing unified transformations such as **Translation, Rotation, Panning, and Zooming**.',
        hinglishExplanation:
          'GKS mein related shapes ko ek group (Segment) mein band karke ek saath move, rotate, pan ya zoom kiya ja sakta hai.',
      },
    ],
    detailedContent: `### 1. Frame Buffer Architecture & Color Depth Trade-offs
- **1 Bit Plane (Bitmap):** \`2^1 = 2\` colors (monochrome black & white).
- **8 Bit Planes (Palette / Indexed Image):** \`2^8 = 256\` simultaneous colors (used in GIF and 8-bit BMP).
- **16 Bit Planes (High Color):** \`2^16 = 65,536\` colors (typically 5 bits R, 6 bits G, 5 bits B).
- **24 Bit Planes (True Color):** \`2^24 = 16,777,216\` (~16.7 million) colors (8 bits each for R, G, B — 3 bytes/pixel).
- **32 Bit Planes (True Color + Alpha):** 24 bits RGB + 8 bits Alpha transparency (4 bytes/pixel).
- **CLUT Memory Calculation:** If resolution is \`W × H\`, frame buffer stores \`n\` bits/pixel, and CLUT has \`2^n\` entries of \`w\` bits each:
  - Frame buffer size = \`W × H × n\` bits.
  - CLUT size = \`2^n × w\` bits.
  - Simultaneous colors = \`2^n\`; Total selectable palette = \`2^w\`.

### 2. Frame Rate, Cinema Flicker & Uncompressed Video Bit Rate
- **Frame Rate:** Measured in **Frames Per Second (fps)**.
- **Commercial Motion Pictures (Cinema):** Recorded at **24 frames per second**, but each film frame is flashed **3 times** by a rotary shutter (**72 screen illuminations per second**) so the human eye perceives zero flicker even though the screen is completely dark between shutter flashes!
- **Uncompressed Video Bit Rate:**
  \`Bit Rate (bps) = Width × Height × Bits per Pixel (bpp) × Frame Rate (fps)\`
  - Example (\`ch13-q0047\`): \`800 × 600 × 8 bpp × 40 fps = 153,600,000 bps = 153.6 Mbps\`!

### 3. Multimedia Compression Standards (JPEG, MPEG, MIDI) — High-Yield PDF Section!
- **JPEG (Joint Photographic Experts Group):**
  - **Lossy** still-image compression standard.
  - Pipeline: RGB → YCbCr → 8×8 blocks → **DCT (Discrete Cosine Transform)** → **Quantization** (main lossy step!) → Zig-zag Run-Length + **Huffman / Arithmetic Entropy Coding**.
  - **Exam Trap:** **K-L Transform (Karhunen–Loève Transform)** is **NOT** used in standard JPEG compression (JPEG uses **DCT**!).
- **MPEG (Moving Picture Experts Group):**
  - Primarily a **Bitstream specification** (defines syntax of the compressed bitstream and decoder, leaving encoder optimization flexible).
  - Uses BOTH **Spatial Compression** (intra-frame, similar to JPEG DCT on \`I-frames\`) AND **Temporal Compression** (inter-frame motion compensation that removes **redundant frames/blocks** across consecutive frames using \`P-frames\` and \`B-frames\`).
  - In MPEG’s layered bitstream hierarchy (Sequence → GOP → Picture → Slice → **Macroblock** → Block), each **Macroblock consists of \`16 × 16\` luminance pixels** (four \`8 × 8\` Y blocks + Cb/Cr blocks).
  - **MPEG-1 Audio Layer 3** has the file extension **\`.mp3\`**.
- **MIDI (Musical Instrument Digital Interface):** Protocol & compact file format (\`.mid\`) storing musical performance *instructions* (note pitch, velocity, duration, instrument patch) rather than recorded audio waveforms (unlike **\`.wav\`**, which is uncompressed PCM audio and NOT a graphics format!).
- **Device Independent Bitmap:** Has file extension **\`.dib\`** (equivalent structure to \`.bmp\`).

### 4. Interactive Input Devices & Multimedia Authoring Tools (Tested in PDF!)
- **Joystick vs Game Pad:** A **Joystick** has a pivoted handle/stick mounted on a base with pressing/revolving buttons; a **Game Pad** is held in both hands and operated primarily using the **thumbs** (D-pad + action buttons).
- **Multimedia Authoring Tools:** Software for assembling interactive multimedia presentations — e.g., **Adobe Flash / Animate**, Adobe Director, Authorware.
  - In **Adobe Flash**, the easiest way to draw a **heptagon** (7-sided polygon) is the **Polystar Tool** set to the **"Polygon"** style (with Number of Sides = 7).
- **Adobe Photoshop Selection Tool:** The **Magic Wand Tool** selects adjacent (contiguous) pixels based on their **similarity in color** (controlled by Tolerance).`,
    keyPoints: [
      'An image is a 2D function `f(x, y)` where `(x, y)` are spatial coordinates and amplitude `f` is **intensity / brightness**.',
      'Digitization of multimedia uses **both Sampling** (regular time/space snapshots) and **Quantization** (digitizing amplitude values).',
      '**Resolution** = maximum number of non-overlapping points displayable on a CRT; **Hue** is related to **wavelength**.',
      'Uncompressed video bit rate = `W × H × bpp × fps` (`800 × 600 × 8 × 40 = 153.6 Mbps`). Commercial cinema runs at **24 fps / 72 screen illuminations/sec**.',
      '**JPEG** = Joint Photographic Experts Group (**lossy**, uses DCT — **NOT** K-L Transform!). **`.dib`** = Bitmap image; **`.mp3`** = MPEG Audio; **WAV** is audio (NOT graphics); **MIDI** = Musical Instrument Digital Interface.',
      '**MPEG** is primarily a **Bitstream** specification using spatial + temporal compression (removing **redundant** frames) with **`16 × 16` pixel macroblocks**.',
      'GKS segments (`CREATE SEGMENT`..`CLOSE SEGMENT`) support **Translation, Rotation, Panning, and Zooming**; **Sutherland-Hodgman** clips against **convex** polygons/windows.',
    ],
    formulas: [
      {
        name: 'Uncompressed Video Transmission Bit Rate',
        formula: 'Bit Rate (bps) = W × H × bpp × fps',
        variables: 'W = width, H = height, bpp = bits per pixel, fps = frames per second.',
        derivationOrNote: 'Divide by 10^6 for Mbps (SI telecom convention used in networking/multimedia bit rates!).',
        example: '800 × 600 × 8 × 40 = 153,600,000 bps = 153.6 Mbps.',
      },
      {
        name: 'CLUT Simultaneous & Selectable Colors',
        formula: 'Simultaneous Colors = 2^n,     Total Palette Colors = 2^w',
        variables: 'n = bits per pixel in frame buffer, w = width (bits) of each CLUT entry.',
        derivationOrNote: 'Allows rich color choice without expanding full frame buffer RAM to w bits/pixel.',
        example: 'With n = 8 and w = 24, 256 colors can appear simultaneously out of 16.7 million.',
      },
    ],
    diagrams: [
      {
        title: 'Raster Graphics Video Controller & CLUT Pipeline',
        caption: 'Video Controller scans frame buffer addresses, maps pixel indices via CLUT, and drives RGB guns.',
        ascii: `+-------------+     +-------------------+     +--------------+     +-------+
|     CPU     |---->|   Frame Buffer    |---->|  CLUT / LUT  |---->|  DAC  |===> RGB Monitor
+-------------+     | (W x H x n bits)  |     | (2^n x w bit)|     +-------+
                    +-------------------+     +--------------+         ^
                              ^                                        |
                    +-------------------+                              |
                    | Video Controller  |---- Sync (H-Sync / V-Sync) --+
                    | (X, Y Registers)  |
                    +-------------------+`,
      },
    ],
    tables: [
      {
        title: 'Multimedia Compression & Format Quick Reference (Original PDF Grounded)',
        headers: ['Standard / Tool', 'Full Form / Category', 'Core Technical Fact Tested in Exam'],
        rows: [
          ['**JPEG / JPG**', 'Joint Photographic Experts Group', 'Lossy image compression using **DCT** (NOT K-L Transform)'],
          ['**MPEG**', 'Moving Picture Experts Group', '**Bitstream** spec; spatial + temporal (removes **redundant** frames); **`16×16` macroblock**'],
          ['**MP3**', 'MPEG-1 Audio Layer 3', 'Extension **`.mp3`** for MPEG audio'],
          ['**MIDI**', 'Musical Instrument Digital Interface', 'Digital protocol/events for electronic musical instruments'],
          ['**DIB**', 'Device Independent Bitmap', 'Bitmap image extension **`.dib`**'],
          ['**WAV**', 'Waveform Audio File Format', 'Audio format — **NOT** a graphics file format'],
          ['**Adobe Flash**', 'Multimedia Authoring Tool', 'Draw heptagon via **Polystar Tool ("Polygon" style)**'],
          ['**Photoshop**', 'Raster Image Editor', '**Magic Wand Tool** selects adjacent pixels of similar color'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Uncompressed Video Bit Rate Calculation (Original PDF `ch13-q0047`)',
        problem: 'Calculate the bit rate required to transmit an uncompressed `800 × 600` pixel color video frame with `8 bits/pixel` at `40 frames/second`.',
        steps: [
          'Pixels per frame = `800 × 600 = 480,000 pixels`.',
          'Bits per frame = `480,000 × 8 = 3,840,000 bits`.',
          'Multiply by frame rate (`40 fps`): `3,840,000 × 40 = 153,600,000 bits/second`.',
          'Convert to Megabits per second (divide by `10^6`): `153,600,000 / 1,000,000 =` **`153.6 Mbps`**.',
        ],
        finalAnswer: '`153.6 Mbps` (Note: telecom bit rates divide by `10^6`, NOT `1024^2`!).',
      },
    ],
    exceptionsAndSpecialCases: [
      'Storage memory (Frame Buffer KB/MB) uses binary powers (`1024`, `1024²`), whereas transmission **bit rates (kbps, Mbps)** always use decimal powers (`1000`, `10^6`)!',
      'Don’t confuse **Sampling** (discretizing coordinates/time) with **Quantization** (discretizing amplitude/brightness values).',
    ],
    commonMisconceptions: [
      'Thinking JPEG uses the Karhunen–Loève (K-L) transform — FALSE! Standard JPEG uses **2D Discrete Cosine Transform (DCT)** because DCT is fast and data-independent.',
      'Thinking MPEG is only an encoder algorithm — MPEG is primarily a **Bitstream** and decoder specification.',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0024`, `q0043`): Digitizing amplitude = **Quantization**; taking waveform snapshots at regular intervals = **Sampling**.',
      'PDF FAQ (`ch13-q0034`, `q0036`, `q0045`): MPEG = **Bitstream** spec, macroblock = **`16 × 16`** pixels, temporal compression removes **redundant** frames.',
      'PDF FAQ (`ch13-q0038`, `q0039`, `q0044`): NOT used in JPEG = **K-L Transform**; Hue relates to **Wavelength**; Cinema = **24 fps or 72 screen illuminations/sec**.',
      'PDF FAQ (`ch13-q0027`, `q0040`, `q0042`, `q0046`): Handle on base = **Joystick**, thumb-operated = **Game Pad**; Authoring tool = **Adobe Flash**; Color-similarity selection = **Magic Wand**; Heptagon in Flash = **Polystar Tool (Polygon)**.',
    ],
    realWorldApplications: ['GPU VRAM frame buffers, H.264/MPEG video streaming (YouTube/Netflix), HDMI/DisplayPort bandwidth engineering, digital photography (JPEG).'],
    connectionsToOtherTopics: ['Graphic Displays (13-02)', 'Clipping & Color Depths (13-06)'],
    pdfQuestionIds: ['ch13-q0023', 'ch13-q0024', 'ch13-q0025', 'ch13-q0026', 'ch13-q0027', 'ch13-q0028', 'ch13-q0029', 'ch13-q0030', 'ch13-q0031', 'ch13-q0032', 'ch13-q0033', 'ch13-q0034', 'ch13-q0035', 'ch13-q0036', 'ch13-q0037', 'ch13-q0038', 'ch13-q0039', 'ch13-q0040', 'ch13-q0041', 'ch13-q0042', 'ch13-q0043', 'ch13-q0044', 'ch13-q0045', 'ch13-q0046', 'ch13-q0047'],
  },

  // ==================== 13-04 ====================
  {
    subChapterId: '13-04',
    title: 'Line & Circle Generating Algorithms (DDA, Bresenham, Midpoint), Polygon Filling, Anti-Aliasing & DIP Pipeline',
    summaryIntro:
      'Scan-conversion algorithms rasterize continuous lines, circles, ellipses, and filled polygons onto discrete integer pixel grids as fast and accurately as possible. Mastering DDA vs Bresenham’s integer line algorithm, Midpoint Circle 8-way symmetry, Scan-Line/Boundary/Flood polygon filling, Aliasing & Anti-Aliasing (low-pass blurring/pre-filtering), and the Digital Image Processing pipeline (Compression → Morphological Processing) gives complete mastery over rasterization.',
    definitions: [
      {
        term: 'DDA (Digital Differential Analyzer) Line Algorithm',
        englishDefinition:
          'An incremental scan-conversion algorithm that samples a line at unit intervals in one coordinate (`x` if `|m| ≤ 1`, or `y` if `|m| > 1`) and computes the other coordinate using floating-point addition and rounding (`y_{k+1} = y_k + m` or `x_{k+1} = x_k + 1/m`).',
        hinglishExplanation:
          'DDA line draw karne ka simple incremental tarika hai: agar slope `|m| ≤ 1` ho toh `x` ko `+1` aur `y` ko `+m` badhate hain. Iska drawback yeh hai ki ismein floating-point addition aur har step par `round()` operation lagta hai, jisse speed slow aur rounding error accumulate hota hai.',
      },
      {
        term: 'Bresenham’s Line Drawing Algorithm',
        englishDefinition:
          'An accurate, ultra-fast raster line algorithm using **pure integer arithmetic** (only integer addition, subtraction, and bit-shifting — zero floating-point multiplication or rounding) via an incremental decision parameter `p_k` to pick between the lower and upper candidate pixels.',
        hinglishExplanation:
          'Bresenham algorithm DDA ka superfast integer version hai! Koi float ya `round()` nahi — sirf integer decision parameter `p_k` ka sign dekhkar (`p_k < 0` ya `p_k ≥ 0`) agla pixel choose kar leta hai.',
      },
      {
        term: 'Aliasing & Anti-Aliasing',
        englishDefinition:
          '**Aliasing** is the visual distortion (jaggies / staircase effect) caused by undersampling high-frequency spatial details below the Nyquist rate on a discrete pixel grid. **Anti-Aliasing** reduces aliasing by attenuating/blurring high-frequency components (low-pass pre-filtering) or using supersampling / weighted area sampling to blend boundary pixel intensities.',
        hinglishExplanation:
          'Pixel grid par tedhi lines seedhi nahi balki seedhiyon (staircase) jaisi dikhti hain — ise **Aliasing** kehte hain. Ise kam karne ke liye high-frequency sharp edges ko thoda **blur (low-pass filter)** ya supersample karke smooth banaya jata hai (**Anti-Aliasing**).',
      },
      {
        term: 'Morphological Image Processing',
        englishDefinition:
          'The stage immediately following **Compression** in the classic Gonzalez & Woods Digital Image Processing pipeline; extracts shape components (boundaries, skeletons, convex hulls) using set-theoretic operators like **Erosion**, **Dilation**, **Opening**, and **Closing**.',
        hinglishExplanation:
          'Digital Image Processing pipeline mein **Compression** ke theek baad aane wala step **Morphological Processing** hai, jo Erosion aur Dilation se objects ki shape/structure nikalta hai.',
      },
    ],
    detailedContent: `### 1. DDA (Digital Differential Analyzer) Algorithm
Given endpoints \`(x1, y1)\` and \`(x2, y2)\`, let \`Δx = x2 - x1\`, \`Δy = y2 - y1\`, and \`steps = max(|Δx|, |Δy|)\`:
- \`x_inc = Δx / steps\`, \`y_inc = Δy / steps\`.
- Loop \`steps\` times: \`x += x_inc; y += y_inc; plot(round(x), round(y))\`.
- **Slope Cases:**
  - If \`|m| ≤ 1\`: step in \`x\` by \`±1\`, \`y\` changes by \`±m\`.
  - If \`|m| > 1\`: step in \`y\` by \`±1\`, \`x\` changes by \`±1/m\`.
- **Drawbacks:** Floating-point arithmetic + expensive \`round()\` call at every pixel + cumulative drift for long lines.

### 2. Bresenham’s Line Algorithm (For \`0 < m < 1\`, \`Δx > 0, Δy > 0\`)
1. Compute constants \`Δx = x2 - x1\`, \`Δy = y2 - y1\`, \`2Δy\`, and \`2Δy - 2Δx\`.
2. Initial decision parameter: **\`p_0 = 2Δy - Δx\`**.
3. At each \`x_k\` (starting at \`x_0, y_0\`):
   - If **\`p_k < 0\`**: plot \`(x_k + 1, y_k)\` and update **\`p_{k+1} = p_k + 2Δy\`**.
   - If **\`p_k ≥ 0\`**: plot \`(x_k + 1, y_k + 1)\` and update **\`p_{k+1} = p_k + 2Δy - 2Δx\`**.
- **Advantage:** 100% integer math — directly implementable in GPU/display hardware!

### 3. Midpoint Circle Algorithm (8-Way Symmetry!) & Midpoint Ellipse
A circle \`x² + y² = r²\` centered at \`(0, 0)\` exhibits **8-way (octant) symmetry**: computing just ONE octant (from \`(0, r)\` clockwise until \`x ≥ y\`, i.e., \`45°\`) instantly yields all 8 symmetric points: \`(±x, ±y)\` and \`(±y, ±x)\`!
- **Start at \`(x_0, y_0) = (0, r)\`**, with integer initial decision parameter **\`p_0 = 1 - r\`** (rounded from \`5/4 - r\`).
- At each step \`x_{k+1} = x_k + 1\`:
  - If **\`p_k < 0\`** (midpoint is *inside* circle → keep \`y\`): \`y_{k+1} = y_k\`, **\`p_{k+1} = p_k + 2x_{k+1} + 1\`**.
  - If **\`p_k ≥ 0\`** (midpoint is *outside/on* circle → decrement \`y\`): \`y_{k+1} = y_k - 1\`, **\`p_{k+1} = p_k + 2x_{k+1} + 1 - 2y_{k+1}\`**.
- **Midpoint Ellipse Algorithm:** Uses **4-way symmetry** (\`(±x, ±y)\`) and splits Quadrant 1 into **Region 1** (slope \`> -1\`, step in \`x\`) and **Region 2** (slope \`≤ -1\`, step in \`y\`).

### 4. Polygon Filling Algorithms
1. **Scan-Line Polygon Fill:** Intersects horizontal scan lines with polygon edges, sorts intersection \`x\`-coordinates in ascending order, and fills pixel pairs (using Active Edge Table \`AET\` and Edge Table \`ET\`). Handles both convex and concave polygons cleanly.
2. **Boundary Fill (Seed Fill):** Starts from an interior seed pixel and recursively fills until reaching a specified **boundary color** (requires uniform single-color boundary).
3. **Flood Fill:** Replaces a contiguous region of a specified **interior (target) color** with a new fill color (works even when the boundary has multiple colors!).
- **4-Connected vs 8-Connected Neighborhoods:**
  - **4-Connected:** Visits \`(x+1,y), (x-1,y), (x,y+1), (x,y-1)\` — may fail to fill thin diagonal corners.
  - **8-Connected:** Also visits the 4 diagonals \`(x±1, y±1)\` — fills corners, but may leak across thin 4-connected diagonal boundaries!

### 5. Aliasing Mitigation, DIP Pipeline & DBSCAN Note (Original PDF \`ch13-q0048\`–\`q0050\`)
- **Reducing Aliasing:** According to the Nyquist sampling theorem, aliasing occurs when high-frequency components exceed half the sampling frequency. Therefore, aliasing is reduced by **low-pass filtering (attenuating/blurring high-frequency components)** before sampling (pre-filtering) or supersampling (post-filtering).
- **Digital Image Processing Fundamental Steps (Gonzalez & Woods):**
  \`1. Image Acquisition → 2. Image Enhancement → 3. Image Restoration → 4. Color Image Processing → 5. Wavelets & Multiresolution → 6. Compression → 7. Morphological Processing → 8. Segmentation → 9. Representation & Description → 10. Object Recognition\`.
  Notice that **Morphological Processing** comes *immediately after* **Compression**!
- **DBSCAN Density Clustering Order (tested in \`ch13-q0048\`):**
  1. **(B)** Find all neighbor points within radius \`eps\` and identify **core points** (those with \`≥ MinPts\` neighbors).
  2. **(D)** For each core point, if not already assigned to a cluster, **create a new cluster**.
  3. **(A)** Find recursively all its **density-connected points** and assign them to the same cluster as the core point.
  4. **(C)** Iterate through the remaining unvisited points; points not belonging to any cluster are labeled as **noise**.`,
    keyPoints: [
      '**DDA** uses floating-point increments and `round()`, whereas **Bresenham’s Line Algorithm** uses **pure integer arithmetic** with `p_0 = 2Δy - Δx`.',
      '**Midpoint Circle Algorithm** exploits **8-way symmetry** starting at `(0, r)` with **`p_0 = 1 - r`**; **Midpoint Ellipse** uses **4-way symmetry** split into 2 regions.',
      '**Boundary Fill** stops at a uniform boundary color; **Flood Fill** replaces a uniform interior color regardless of boundary color.',
      '**Aliasing** is reduced by **reducing high-frequency components via blurring (low-pass filtering)** or supersampling.',
      'In the Digital Image Processing pipeline, the step right after **Compression** is **Morphological Processing**.',
      '**DBSCAN** exact execution order (`ch13-q0048`): **(B)** Find `eps`-neighbors & core points → **(D)** Create new cluster for unassigned core point → **(A)** Recursively assign density-connected points → **(C)** Mark remaining unreachable points as noise.',
    ],
    formulas: [
      {
        name: 'Bresenham’s Line Decision Parameter (0 < m < 1)',
        formula: 'p_0 = 2Δy − Δx;   if p_k < 0: p_{k+1} = p_k + 2Δy;   else: p_{k+1} = p_k + 2Δy − 2Δx',
        variables: 'Δx = x2 − x1, Δy = y2 − y1.',
        derivationOrNote: 'Eliminates division and floating-point arithmetic by scaling distance difference d1 − d2 by Δx.',
        example: 'From (20,10) to (30,18): Δx=10, Δy=8, p_0 = 16 − 10 = 6 ≥ 0 → next pixel (21,11).',
      },
      {
        name: 'Midpoint Circle Decision Parameter',
        formula: 'p_0 = 1 − r;   if p_k < 0: p_{k+1} = p_k + 2x_{k+1} + 1;   else: p_{k+1} = p_k + 2x_{k+1} + 1 − 2y_{k+1}',
        variables: 'r = integer radius, starting at (x_0, y_0) = (0, r) until x ≥ y.',
        derivationOrNote: 'Evaluates circle function f(x,y) = x² + y² − r² at midpoint (x_k + 1, y_k − 1/2).',
        example: 'For r = 10: p_0 = 1 − 10 = −9 < 0 → plot (1, 10), p_1 = −9 + 2(1) + 1 = −6.',
      },
    ],
    tables: [
      {
        title: 'DDA vs Bresenham’s Line Drawing Algorithm',
        headers: ['Property', 'DDA Algorithm', 'Bresenham’s Algorithm'],
        rows: [
          ['Arithmetic Type', 'Floating-point addition & division', '**Pure integer** addition, subtraction, bit-shift'],
          ['Rounding Needed?', 'Yes (`round()` at every pixel)', '**No**'],
          ['Speed & Hardware Fit', 'Slower; software-oriented', '**Faster**; ideal for hardware/GPU implementation'],
          ['Accuracy on Long Lines', 'Rounding errors accumulate', '**Exact** closest integer pixel at every step'],
        ],
      },
    ],
    codeSnippets: [
      {
        title: 'Bresenham’s Integer Line Algorithm (0 < m < 1) in Python',
        language: 'python',
        code: `def bresenham_line(x1, y1, x2, y2):
    dx, dy = x2 - x1, y2 - y1
    p = 2 * dy - dx
    x, y = x1, y1
    points = [(x, y)]
    while x < x2:
        x += 1
        if p < 0:
            p += 2 * dy
        else:
            y += 1
            p += 2 * dy - 2 * dx
        points.append((x, y))
    return points

print(bresenham_line(2, 2, 7, 5))`,
        output: `[(2, 2), (3, 3), (4, 3), (5, 4), (6, 4), (7, 5)]`,
        explanation: 'Pure integer trace for line `(2,2) → (7,5)` (`Δx=5, Δy=3, p0=1`): picks the exact closest raster pixels without a single float operation.',
      },
    ],
    workedExamples: [
      {
        title: 'Step-by-Step Bresenham Line Trace from `(2, 2)` to `(7, 5)`',
        problem: 'Rasterize the line segment from `(2, 2)` to `(7, 5)` using Bresenham’s Line Algorithm.',
        steps: [
          '`Δx = 7 - 2 = 5`, `Δy = 5 - 2 = 3`. Constants: `2Δy = 6`, `2Δy - 2Δx = 6 - 10 = -4`.',
          'Start at `(2, 2)`. Initial `p_0 = 2Δy - Δx = 6 - 5 = 1`.',
          'Step 1: `p_0 = 1 ≥ 0` → plot `(3, 3)`, `p_1 = 1 + (-4) = -3`.',
          'Step 2: `p_1 = -3 < 0` → plot `(4, 3)`, `p_2 = -3 + 6 = 3`.',
          'Step 3: `p_2 = 3 ≥ 0` → plot `(5, 4)`, `p_3 = 3 + (-4) = -1`.',
          'Step 4: `p_3 = -1 < 0` → plot `(6, 4)`, `p_4 = -1 + 6 = 5`.',
          'Step 5: `p_4 = 5 ≥ 0` → plot `(7, 5)`. End reached!',
        ],
        finalAnswer: 'Plotted pixels: `(2,2), (3,3), (4,3), (5,4), (6,4), (7,5)`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'In Midpoint Circle, `p_0 = 5/4 - r` can be safely rounded to integer `1 - r` ONLY when radius `r` is an integer (since `p_k` only changes by integer increments, the `1/4` never alters the sign test `p_k < 0`!).',
    ],
    commonMisconceptions: [
      'Thinking Anti-Aliasing sharpens an image by boosting high frequencies — FALSE! Anti-aliasing actually **reduces/blurs high-frequency components** (low-pass filtering) so edges blend smoothly across pixels.',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0049`): Aliasing is reduced **by reducing high-frequency components of the image by blurring the image**.',
      'PDF FAQ (`ch13-q0050`): Next step in Digital Image Processing after Compression → **Morphological processing**.',
      'PDF FAQ (`ch13-q0048`): DBSCAN step order → **`B, D, A, C`** (Find eps-neighbors/core → Create cluster → Recursively add density-connected → Label remaining as noise).',
    ],
    realWorldApplications: ['GPU rasterizer hardware pipelines, font hinting & anti-aliasing (ClearType), CAD circle/arc rendering, medical image morphology (tumor boundary extraction).'],
    connectionsToOtherTopics: ['Scan Conversion Artifacts (13-02)', '2D Transformations (13-05)'],
    pdfQuestionIds: ['ch13-q0048', 'ch13-q0049', 'ch13-q0050'],
  },

  // ==================== 13-05 ====================
  {
    subChapterId: '13-05',
    title: '2D Geometric Transformations, Homogeneous Coordinates, Composite Matrices, Morphing & Contrast Stretching',
    summaryIntro:
      'Geometric transformations reposition, resize, orient, mirror, and deform graphical objects inside a coordinate plane. Using 3×3 Homogeneous Coordinate matrices unifies Translation (originally additive) with Scaling, Rotation, Reflection, and Shearing (originally multiplicative) into a single chain of matrix multiplications. This section also covers gray-level contrast stretching, computer animation, and seamless morphing effects.',
    definitions: [
      {
        term: 'Homogeneous Coordinates',
        englishDefinition:
          'A representation that maps every 2D Cartesian point `(x, y)` to a 3D triple `(x·h, y·h, h)` (typically `(x, y, 1)` with `h = 1`), enabling **Translation** to be expressed as a `3 × 3` matrix multiplication just like Rotation, Scaling, Reflection, and Shearing.',
        hinglishExplanation:
          'Normal 2D coordinates mein Translation *addition* hota hai aur Rotation/Scaling *multiplication*. Ek extra coordinate `1` jodkar `(x, y, 1)` banane se saare 2D transformations `3×3` matrix multiplication ban jaate hain — jisse multiple steps ko ek single composite matrix mein multiply kiya ja sakta hai!',
      },
      {
        term: 'Scaling vs Shearing',
        englishDefinition:
          '**Scaling** alters the size (dimensions) of a 2D object along X and/or Y axes (`x\' = x·Sx, y\' = y·Sy`). **Shearing** shifts coordinate layers proportionally to the orthogonal coordinate (`x\' = x + Sh_x·y` or `y\' = y + Sh_y·x`), resulting **only in distortion of shape** (e.g., turning a rectangle into a parallelogram) while preserving area.',
        hinglishExplanation:
          '**Scaling** object ka size chhota ya bada karta hai (resize); jabki **Shearing** object ki shape ko tedha/distort kar deta hai (jaise rectangle ko parallelogram bana dena) bina area badle!',
      },
      {
        term: 'Morphing vs Animation',
        englishDefinition:
          '**Animation** refers to simulated motion pictures creating the illusion of movement of drawn/modeled objects (a form of pictorial presentation). **Morphing** is a special effect in motion pictures and animations that smoothly changes one image or shape into another through a seamless transition.',
        hinglishExplanation:
          'Drawn objects ki simulated movement dikhana **Animation** hai, aur ek chehre/image ko seamlessly doosre chehre/image mein badalne wala special effect **Morphing** kehlata hai.',
      },
      {
        term: 'Contrast Stretching',
        englishDefinition:
          'A point-wise gray-level image transformation that expands (increases) the **dynamic range of gray-levels** in a low-contrast image so pixel intensities span the full available display range `[0, L-1]`.',
        hinglishExplanation:
          'Agar photo dull/low-contrast hai toh uske gray-levels ki dynamic range ko faila kar sharp/clear banana **Contrast Stretching** kehlata hai.',
      },
    ],
    detailedContent: `### 1. The Five Core 2D Homogeneous Transformation Matrices (\`3 × 3\`, Column-Vector Convention)
Let point \`P = [x, y, 1]^T\`. Transformed point \`P' = M · P\`:

1. **Translation by \`(t_x, t_y)\`:** Shifts position without changing size/shape (Rigid-Body transformation).
   \`x' = x + t_x,  y' = y + t_y\`
   \`T(t_x, t_y) = [ [1, 0, t_x], [0, 1, t_y], [0, 0, 1] ]\`.
2. **Scaling by \`(S_x, S_y)\` about Origin:** Resizes object.
   \`x' = S_x · x,  y' = S_y · y\`
   \`S(S_x, S_y) = [ [S_x, 0, 0], [0, S_y, 0], [0, 0, 1] ]\`.
   - If \`S_x = S_y\`: **Uniform scaling** (preserves proportions/aspect ratio). If \`S_x ≠ S_y\`: **Differential scaling**.
   - If \`S_x, S_y > 1\`: Enlargement; if \`0 < S_x, S_y < 1\`: Reduction/shrinking.
3. **Counter-Clockwise Rotation by \`θ\` about Origin:** Rigid-Body transformation (preserves lengths & angles).
   \`x' = x cos θ − y sin θ,  y' = x sin θ + y cos θ\`
   \`R(θ) = [ [cos θ, -sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1] ]\`.
   *(For clockwise rotation, replace \`θ\` with \`-θ\`: \`sin(-θ) = -sin θ\`, \`cos(-θ) = cos θ\`!)*
4. **Reflection (Mirroring — Determinant = \`-1\` for single-axis mirror):**
   - About **X-axis**: \`[ [1, 0], [0, -1] ]\` → \`(x, -y)\`
   - About **Y-axis**: \`[ [-1, 0], [0, 1] ]\` → \`(-x, y)\`
   - About **Origin** (equivalent to \`180°\` rotation!): \`[ [-1, 0], [0, -1] ]\` → \`(-x, -y)\`
   - About line **\`y = x\`**: \`[ [0, 1], [1, 0] ]\` → \`(y, x)\`
   - About line **\`y = -x\`**: \`[ [0, -1], [-1, 0] ]\` → \`(-y, -x)\`
5. **Shearing (Shape Distortion — Determinant = \`1\`, Area Preserved!):**
   - **X-Shear** (\`Sh_x\`): \`x' = x + Sh_x · y,  y' = y\` → \`[ [1, Sh_x, 0], [0, 1, 0], [0, 0, 1] ]\`
   - **Y-Shear** (\`Sh_y\`): \`x' = x,  y' = y + Sh_y · x\` → \`[ [1, 0, 0], [Sh_y, 1, 0], [0, 0, 1] ]\`

### 2. Composite Transformations & Pivot Point Formula
- **Matrix Multiplication is NON-COMMUTATIVE in general:** \`T · R ≠ R · T\`! (Exception: two translations commute, two rotations about the same pivot commute, two scalings commute, and uniform scaling commutes with rotation.)
- **Rotation about an Arbitrary Pivot Point \`(x_p, y_p)\`:**
  1. Translate pivot to origin: \`T(-x_p, -y_p)\`
  2. Rotate by \`θ\` about origin: \`R(θ)\`
  3. Translate pivot back: \`T(x_p, y_p)\`
  - **Composite Matrix (applied right-to-left on column vector \`P\`):**
    **\`M = T(x_p, y_p) · R(θ) · T(-x_p, -y_p)\`**
- **Scaling about a Fixed Point \`(x_f, y_f)\`:**
  **\`M = T(x_f, y_f) · S(S_x, S_y) · T(-x_f, -y_f)\`**

### 3. Gray-Level Transformations, Animation & Multimedia Special Effects
- **Contrast Stretching:** Piecewise-linear gray-level mapping expanding narrow intensity histograms to utilize the entire \`[0, 255]\` dynamic range.
- **Animation & Morphing:**
  - **Animation** simulates movement through sequential frames (keyframing + **tweening/in-betweening**).
  - **Morphing** combines geometric warping (feature mesh interpolation) with color cross-dissolving to seamlessly transform one image/shape into another.
  - Multimedia is widely used in cinema to add special **effects / arrangements** and pictorial presentations.`,
    keyPoints: [
      '**Scaling** resizes a 2D object; **Shearing** results ONLY in distortion of shape (turning a rectangle into a parallelogram).',
      'Homogeneous coordinates `(x, y, 1)` convert Translation into `3 × 3` matrix multiplication so all 2D transformations compose via matrix product.',
      'Rotation about arbitrary pivot `(x_p, y_p)`: **`M = T(x_p, y_p) · R(θ) · T(-x_p, -y_p)`** (applied right-to-left on column vectors!).',
      '2×2 Reflection matrix `[[1, 0], [0, -1]]` mirrors a 2D point about the **X-axis** (`y → -y`).',
      '**Morphing** seamlessly changes one image/shape into another; **Animation** is simulated motion pictures (pictorial presentation) showing movement of drawn objects.',
      '**Contrast Stretching** is the gray-level transformation that increases the **dynamic range** of gray levels in an image.',
    ],
    formulas: [
      {
        name: '2D Rotation about Arbitrary Pivot (x_p, y_p)',
        formula: 'M = T(x_p, y_p) · R(θ) · T(−x_p, −y_p)',
        variables: '(x_p, y_p) = pivot coordinates, θ = counter-clockwise rotation angle.',
        derivationOrNote: 'Shift pivot to origin → rotate → shift back. Rightmost matrix acts on point P first!',
        example: 'Rotate (4, 2) by 90° CCW about pivot (2, 2): shift → (2, 0) → rotate 90° → (0, 2) → shift back → (2, 4).',
      },
      {
        name: '2D Scaling Equation',
        formula: 'x\' = x · S_x,     y\' = y · S_y',
        variables: 'S_x, S_y = scaling factors along X and Y axes.',
        derivationOrNote: 'Preserves origin (0,0); uniform if S_x = S_y.',
        example: 'Rectangle (0,0),(0,2),(3,0),(3,2) scaled by S_x=2, S_y=3 → (0,0),(0,6),(6,0),(6,6).',
      },
    ],
    tables: [
      {
        title: 'Summary of 2D Homogeneous Transformation Matrices (3 × 3)',
        headers: ['Transformation', '2×2 / 3×3 Matrix Rows', 'Key Geometric Property'],
        rows: [
          ['Translation `(tx, ty)`', '`[1,0,tx], [0,1,ty], [0,0,1]`', 'Rigid-body; shifts position only'],
          ['Scaling `(Sx, Sy)`', '`[Sx,0,0], [0,Sy,0], [0,0,1]`', 'Resizes object; `det = Sx·Sy`'],
          ['Rotation `θ` (CCW)', '`[cosθ,-sinθ,0], [sinθ,cosθ,0], [0,0,1]`', 'Rigid-body; orthogonal (`R^-1 = R^T`), `det = +1`'],
          ['Reflect X-axis', '`[1,0,0], [0,-1,0], [0,0,1]`', 'Flips `y → -y`; `det = -1`'],
          ['Reflect Y-axis', '`[-1,0,0], [0,1,0], [0,0,1]`', 'Flips `x → -x`; `det = -1`'],
          ['Reflect `y = x`', '`[0,1,0], [1,0,0], [0,0,1]`', 'Swaps `(x, y) → (y, x)`; `det = -1`'],
          ['X-Shear (`Sh_x`)', '`[1,Sh_x,0], [0,1,0], [0,0,1]`', 'Distorts shape only; `det = +1` (area unchanged)'],
        ],
      },
    ],
    workedExamples: [
      {
        title: '2D Scaling of a Rectangle & 90° Rotation About an Arbitrary Pivot (Original PDF `ch13-q0059` + Pivot Rule)',
        problem: '(a) Scale rectangle `(0,0), (0,2), (3,0), (3,2)` by `S_x = 2`, `S_y = 3`. (b) Rotate point `P(5, 2)` by `90°` CCW about pivot `(2, 2)`.',
        steps: [
          '(a) Multiply every `x` by `2` and every `y` by `3`:',
          '`(0,0) → (0,0)`, `(0,2) → (0,6)`, `(3,0) → (6,0)`, `(3,2) → (6,6)`.',
          '(b) Step 1 — Translate pivot `(2,2)` to origin: `P_1 = (5 - 2, 2 - 2) = (3, 0)`.',
          'Step 2 — Rotate `P_1(3, 0)` by `90°` CCW (`cos 90° = 0, sin 90° = 1`): `x" = 3(0) - 0(1) = 0`, `y" = 3(1) + 0(0) = 3` → `(0, 3)`.',
          'Step 3 — Translate back by `(+2, +2)`: `P\' = (0 + 2, 3 + 2) =` **`(2, 5)`**.',
        ],
        finalAnswer: '(a) `(0,0), (6,0), (0,6), (6,6)`  |  (b) `(2, 5)`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'A reflection about the **origin** `(-x, -y)` is identical to a **`180°` rotation** (determinant = `+1`, orientation preserved!), whereas reflecting across a single line (X-axis, Y-axis, `y = x`) reverses orientation (determinant = `-1`).',
    ],
    commonMisconceptions: [
      'Multiplying composite matrices in the wrong order — in column-vector notation `P\' = M_2 · M_1 · P`, the **rightmost matrix `M_1` is applied FIRST**! (In row-vector notation `P\' = P · M_1 · M_2`, the leftmost acts first.)',
      'Confusing Shearing with Scaling — Scaling changes dimensions/area; **Shearing** causes *only distortion of shape*!',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0051`, `q0052`): Resize 2D object = **Scaling**; Only distortion of shape = **Shearing**.',
      'PDF FAQ (`ch13-q0053`, `q0054`): Seamless transition changing one image/shape into another = **Morphing** (asked TWICE in the PDF!).',
      'PDF FAQ (`ch13-q0055`, `q0056`, `q0058`): Simulated motion of drawn objects / pictorial presentation = **Animation**; Increases dynamic range of gray levels = **Contrast stretching**.',
    ],
    realWorldApplications: ['CSS/SVG `transform` matrices, 2D game physics engines, movie VFX face morphing, satellite & medical image contrast enhancement.'],
    connectionsToOtherTopics: ['Window-to-Viewport Mapping (13-06)', '3D 4×4 Transformations (13-07)'],
    pdfQuestionIds: ['ch13-q0051', 'ch13-q0052', 'ch13-q0053', 'ch13-q0054', 'ch13-q0055', 'ch13-q0056', 'ch13-q0057', 'ch13-q0058'],
  },

  // ==================== 13-06 ====================
  {
    subChapterId: '13-06',
    title: 'Windowing, Viewport Transformation, Clipping (Cohen-Sutherland, Liang-Barsky, Sutherland-Hodgman) & Image Metrics',
    summaryIntro:
      'Viewing pipelines select *what* part of a scene to display (World Window) and *where* on the screen to place it (Viewport), while Clipping eliminates geometry outside the viewing boundary. Mastering Window-to-Viewport mapping, Cohen-Sutherland 4-bit TBRL outcodes, Liang-Barsky parametric clipping, Sutherland-Hodgman polygon clipping, plus the pixel-depth, aspect-ratio, histogram, and deconvolution concepts tested in this subchapter makes you exam-ready.',
    definitions: [
      {
        term: 'World Window vs Viewport',
        englishDefinition:
          'A **Window** is a world-coordinate area selected for display (*defines WHAT is to be viewed*). A **Viewport** is an area on the display device to which a window is mapped (*defines WHERE it is to be displayed*).',
        hinglishExplanation:
          'Duniya (world scene) ka kaunsa hissa dikhana hai woh **Window** decide karti hai; aur monitor screen par woh hissa kahan dikhega woh **Viewport** decide karta hai.',
      },
      {
        term: 'Cohen-Sutherland 4-Bit Region Code (TBRL Outcode)',
        englishDefinition:
          'A 4-bit binary code **`[Top, Bottom, Right, Left]`** assigned to each line endpoint relative to a rectangular clipping window `[x_min, x_max] × [y_min, y_max]`, enabling fast bitwise trivial-accept (`OR == 0000`) and trivial-reject (`AND != 0000`) decisions.',
        hinglishExplanation:
          'Window ke chaaro taraf 9 regions bante hain (center = `0000`). Har point ko 4-bit **TBRL** code milta hai (`Top=1000`, `Bottom=0100`, `Right=0010`, `Left=0001`). Dono endpoints ka bitwise **OR = 0000** ho toh line poori andar (Accept); bitwise **AND ≠ 0000** ho toh line poori bahar (Reject)!',
      },
      {
        term: 'Pixmap, Palette Image & High Color Image',
        englishDefinition:
          'When **multiple bits per pixel** are stored in the frame buffer, it is called a **Pixmap** (vs 1-bit Bitmap). **8-bit (256-color)** indexed images are called **Palette images**; **16-bit** per pixel images are called **High Color images**; **24-bit** images are **True Color**.',
        hinglishExplanation:
          '1 bpp = Bitmap; multiple bpp = **Pixmap**. 8-bit (256 colors) = **Palette image**; 16-bit = **High Color**; 24-bit = **True Color**. BMP mein 1, 4, 8, 16, 24, 32-bit support hota hai — **128-bit supported NAHI hai**!',
      },
      {
        term: 'Image Histogram & Blind Image Deconvolution',
        englishDefinition:
          'An **Image Histogram** plots pixel intensity levels (X-axis, `0` = black to `255` = white) against pixel counts (Y-axis): a histogram clustered near the **origin (left)** indicates a **Dark** image. **Blind Image Deconvolution** is the combined process of **blur identification (PSF estimation) and image restoration** when the exact blur kernel is unknown.',
        hinglishExplanation:
          'Histogram agar X-axis ke origin (`0`, left side) ke paas ikattha ho toh image **Dark** hoti hai (right side = Bright). Bina blur ka exact formula jaane blur pehchanna aur image restore karna **Blind Image Deconvolution** kehlata hai.',
      },
    ],
    detailedContent: `### 1. Window-to-Viewport Coordinate Transformation
To map a world point \`(x_w, y_w)\` from window \`[xw_min, xw_max] × [yw_min, yw_max]\` into viewport \`[xv_min, xv_max] × [yv_min, yv_max]\`:
- Compute scaling factors: **\`S_x = (xv_max - xv_min) / (xw_max - xw_min)\`**, **\`S_y = (yv_max - yv_min) / (yw_max - yw_min)\`**.
- Mapped viewport coordinates:
  - **\`x_v = xv_min + (x_w - xw_min) · S_x\`**
  - **\`y_v = yv_min + (y_w - yw_min) · S_y\`**
*(If \`S_x = S_y\`, the aspect ratio is preserved with zero distortion!)*

### 2. Point Clipping & Line Clipping Algorithms
- **Point Clipping:** Point \`(x, y)\` is kept iff \`xw_min ≤ x ≤ xw_max\` AND \`yw_min ≤ y ≤ yw_max\`.
- **Cohen-Sutherland Line Clipping (4-Bit TBRL Outcodes):**
  - Bit 4 (MSB, \`8\`): **Top** — \`1\` if \`y > y_max\`
  - Bit 3 (\`4\`): **Bottom** — \`1\` if \`y < y_min\`
  - Bit 2 (\`2\`): **Right** — \`1\` if \`x > x_max\`
  - Bit 1 (LSB, \`1\`): **Left** — \`1\` if \`x < x_min\`
  - **Decision Rules for Line \`P_1 P_2\` with codes \`C_1, C_2\`:**
    1. **Trivially Accepted (Completely Inside):** \`C_1 == 0000\` AND \`C_2 == 0000\` (i.e., \`C_1 | C_2 == 0000\`).
    2. **Trivially Rejected (Completely Outside):** \`(C_1 & C_2) != 0000\` (both endpoints lie on the same outer side of at least one boundary!).
    3. **Clipping Candidate (Partially Inside / Straddling):** \`(C_1 & C_2) == 0000\` and at least one code is non-zero → compute intersection with the crossed window edge using slope \`m = (y_2 - y_1)/(x_2 - x_1)\`, replace the outside endpoint, and repeat!
- **Liang-Barsky Line Clipping:** Faster parametric algorithm representing the line as \`x(u) = x_1 + u·Δx\`, \`y(u) = y_1 + u·Δy\` for \`0 ≤ u ≤ 1\`. Solves inequalities \`u·p_k ≤ q_k\` for the 4 edges to tighten \`[u_1, u_2]\`, requiring far fewer intersection calculations than Cohen-Sutherland!
- **Polygon & Text Clipping:**
  - **Sutherland-Hodgman Polygon Clipping:** Pipelines polygon vertices sequentially against the 4 clip boundaries (Left → Right → Bottom → Top). Works cleanly on **convex** polygons/clipping windows (may leave unwanted joining edges on concave polygons).
  - **Weiler-Atherton Polygon Clipping:** Handles arbitrary **concave polygons** and polygons with holes cleanly.
  - **Text Clipping:** (1) All-or-none string clipping, (2) All-or-none character clipping, (3) Individual pixel/stroke component clipping.

### 3. Essential Image Metrics, Color Depths & Image Processing Facts (PDF \`13-06\` Coverage)
- **Uncompressed Image Size:** \`1024 × 1024\` pixels × \`8 bits/pixel\` = \`1,048,576 bytes = 1024 KB =\` **1 Megabyte (1 MB)**!
- **Pixel Resolution (PPI):** \`512 × 512\` pixels over \`2 inch × 2 inch\` = \`512 / 2 =\` **256 pixels per inch**.
- **Color Depth Terms:**
  - Multiple bits/pixel frame buffer = **Pixmap**; Raster image = **Bitmap**.
  - **8-bit (256 colors)** = **Palette image**; **16-bit** = **High Color image**; **24-bit** = **True Color**.
  - Supported BMP color depths: \`1, 4, 8, 16, 24, 32\` bit — **128-bit is NOT supported**!
- **Image Compression & Restoration Facts:**
  - **Image Redundancy** stems primarily from **Pixel Correlation** (neighboring pixels strongly resemble each other — spatial redundancy!).
  - **Histogram** clustered near X-axis origin = **Dark** image; clustered near right (\`255\`) = **Bright** image; narrow middle = Low-contrast image.
  - **Blind Image Deconvolution** = Blur identification + Image restoration.
- **Cross-Chapter Bridge Facts in \`13-06\` (\`ch13-q0074\`, \`q0076\`–\`q0078\`):**
  - Basic building blocks of computer graphics = **Points and Lines**.
  - 2×2 matrix \`[[1, 0], [0, -1]]\` reflects 2D points about the **X-axis**.
  - **Back-face culling** is an **Object-space (object-precision)** method (NOT image-precision!), whereas **Z-buffer** is an **Image-precision** method using a 16/32/64-bit depth field per pixel!
  - In **Perspective projection**, objects farther from the center of projection appear smaller (**perspective foreshortening**), and parallel lines appear to converge at a **vanishing point**.`,
    keyPoints: [
      '**Window** defines *what* to view (world coordinates); **Viewport** defines *where* to display (screen coordinates).',
      'Cohen-Sutherland **TBRL** 4-bit codes: `C1 | C2 == 0000` → Accept; `C1 & C2 != 0000` → Reject; otherwise clip at edge intersection.',
      '**Liang-Barsky** uses parametric equations (`0 ≤ u ≤ 1`) and is faster than Cohen-Sutherland; **Sutherland-Hodgman** clips **convex** polygons in a 4-edge pipeline; **Weiler-Atherton** handles **concave** polygons.',
      'Multiple bpp frame buffer = **Pixmap**; 8-bit (256 colors) = **Palette image**; 16-bit = **High Color**; BMP does **NOT** support **128-bit**.',
      '`1024 × 1024` at `8 bpp` = **1 MB** uncompressed; `512 × 512` over `2" × 2"` = **256 PPI**; Aspect Ratio = **Width : Height**.',
      'Image redundancy stems from **Pixel correlation**; histogram clustered near origin = **Dark** image; **Blind image deconvolution** = blur identification + image restoration.',
    ],
    formulas: [
      {
        name: 'Window-to-Viewport Coordinate Mapping',
        formula: 'x_v = xv_min + (x_w − xw_min)·[(xv_max − xv_min)/(xw_max − xw_min)]',
        variables: '(x_w, y_w) = world point, (x_v, y_v) = viewport point; analogous formula for y_v.',
        derivationOrNote: 'Maintains identical relative proportional offset inside window and viewport.',
        example: 'Window [0,100] mapped to Viewport [200,400]: world x_w=50 maps to x_v = 200 + 50×2 = 300.',
      },
      {
        name: 'Cohen-Sutherland Line Intersection Equations',
        formula: 'y = y_1 + m·(x_edge − x_1)  [vertical edge];   x = x_1 + (y_edge − y_1)/m  [horizontal edge]',
        variables: 'm = (y_2 − y_1)/(x_2 − x_1) is line slope.',
        derivationOrNote: 'Used only when (C1 & C2) == 0000 and line is not trivially accepted.',
        example: 'Clipping against Top edge y_max = 6 substitutes y_edge = 6 to compute x.',
      },
    ],
    diagrams: [
      {
        title: 'Cohen-Sutherland 9-Region Grid (4-Bit TBRL Outcodes)',
        caption: 'Bit order: Top (bit 4), Bottom (bit 3), Right (bit 2), Left (bit 1). Center window is 0000.',
        ascii: `          |          |
   1001   |   1000   |   1010      y > y_max (Top = 1)
          |  (Top)   |
----------+----------+---------- y = y_max
          |  WINDOW  |
   0001   |   0000   |   0010      y_min <= y <= y_max
  (Left)  | (Inside) |  (Right)
----------+----------+---------- y = y_min
          | (Bottom) |
   0101   |   0100   |   0110      y < y_min (Bottom = 1)
          |          |
      x = x_min  x = x_max`,
      },
    ],
    tables: [
      {
        title: 'Color Depth & Frame Buffer Terminology (Original PDF Grounded)',
        headers: ['Bits / Pixel (bpp)', 'Max Colors (`2^bpp`)', 'Standard Terminology', 'BMP Support'],
        rows: [
          ['1 bpp', '2 (Monochrome)', 'Bitmap (Bilevel)', 'Supported'],
          ['8 bpp', '256', '**Palette Image** (Indexed / Pixmap)', 'Supported'],
          ['16 bpp', '65,536', '**High Color Image**', 'Supported'],
          ['24 bpp', '16.7 Million', 'True Color Image', 'Supported'],
          ['32 bpp', '16.7M + Alpha', 'True Color + Alpha Channel', 'Supported'],
          ['128 bpp', '—', 'Not a BMP standard', '**NOT Supported**'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Cohen-Sutherland 4-Bit Region Codes (Exact Original PDF `ch13-q0062`)',
        problem: 'A rectangular clipping window has lower-left corner `(-3, 1)` and upper-right corner `(2, 6)`. Find the 4-bit TBRL region codes for endpoints `P(-4, 2)` and `Q(-1, 8)`, and state the clipping action.',
        steps: [
          'Window boundaries: `x_min = -3`, `x_max = 2`, `y_min = 1`, `y_max = 6`.',
          'For `P(-4, 2)`: Top (`2 > 6`? 0), Bottom (`2 < 1`? 0), Right (`-4 > 2`? 0), Left (`-4 < -3`? **1**) → **`P = 0001`**.',
          'For `Q(-1, 8)`: Top (`8 > 6`? **1**), Bottom (`8 < 1`? 0), Right (`-1 > 2`? 0), Left (`-1 < -3`? 0) → **`Q = 1000`**.',
          'Check bitwise AND: `0001 & 1000 = 0000`, and bitwise OR: `0001 | 1000 = 1001 ≠ 0000`.',
          'Therefore, line PQ is **NOT trivially rejected** — it is a clipping candidate (must test intersections with Left edge `x = -3` and Top edge `y = 6`).',
        ],
        finalAnswer: '`P → 0001`, `Q → 1000` (Clipping candidate).',
      },
    ],
    exceptionsAndSpecialCases: [
      'A line with `(C1 & C2) == 0000` is NOT guaranteed to pass through the window (e.g., a diagonal cutting across the top-left corner from `0001` to `1000` might miss the window completely — that’s why intersection clipping is required!).',
    ],
    commonMisconceptions: [
      'Mixing up TBRL bit order — standard textbook & Indian exam order is **T-B-R-L** (MSB = Top, LSB = Left), NOT L-R-B-T!',
      'Thinking Back-Face Culling is image-precision — FALSE! Back-face culling operates on 3D polygon normals (**object-precision**); Z-buffer is **image-precision**.',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0062`): Window `(-3,1)` to `(2,6)`, `P(-4,2) → 0001`, `Q(-1,8) → 1000`!',
      'PDF FAQ (`ch13-q0063`, `q0067`–`q0070`): Multiple bpp = **Pixmap**; 8-bit = **Palette image**; 16-bit = **High color**; BMP unsupported = **128 bit**; `1024×1024×8` = **1 MB**.',
      'PDF FAQ (`ch13-q0072`, `q0073`, `q0075`): Image redundancy = **Pixel correlation**; Blur ID + restoration = **Blind image deconvolution**; Histogram near origin = **Dark**.',
    ],
    realWorldApplications: ['OpenGL/DirectX viewport & frustum clipping, responsive CSS viewports, GIS map tile clipping, forensic/astronomical blind deconvolution.'],
    connectionsToOtherTopics: ['2D Transformations (13-05)', '3D Projections & Visibility (13-07, 13-08)'],
    pdfQuestionIds: ['ch13-q0059', 'ch13-q0060', 'ch13-q0061', 'ch13-q0062', 'ch13-q0063', 'ch13-q0064', 'ch13-q0065', 'ch13-q0066', 'ch13-q0067', 'ch13-q0068', 'ch13-q0069', 'ch13-q0070', 'ch13-q0071', 'ch13-q0072', 'ch13-q0073', 'ch13-q0074', 'ch13-q0075', 'ch13-q0076', 'ch13-q0077', 'ch13-q0078', 'ch13-q0079'],
  },

  // ==================== 13-07 ====================
  {
    subChapterId: '13-07',
    title: 'Three-Dimensional Graphics: 3D 4×4 Matrices, Parallel vs Perspective Projections, Vanishing Points & Rendering',
    summaryIntro:
      'Three-Dimensional Computer Graphics models scenes in `(x, y, z)` space using 4×4 homogeneous matrices and projects them onto a 2D viewing plane via Parallel (Orthographic/Isometric/Oblique) or Perspective projection before final Rendering. Mastering 3D rotation matrices around X/Y/Z axes, orthographic vs oblique vs perspective projection properties, vanishing points, graphics packages, and rendering completes the 3D viewing pipeline.',
    definitions: [
      {
        term: '3D Projection (Parallel vs Perspective)',
        englishDefinition:
          '**Projection** transforms 3D object coordinates onto a 2D projection plane using lines called **projectors**. In **Parallel Projection**, the center of projection is at infinity so all projectors are parallel (preserves relative proportions and parallel lines). In **Perspective Projection**, projectors converge at a finite **Center of Projection (COP)**, producing realistic **perspective foreshortening** (farther objects appear smaller).',
        hinglishExplanation:
          '3D duniya ko 2D screen par utarna **Projection** hai. **Parallel Projection** mein rays parallel rehti hain (engineering/CAD ke liye best — parallel lines hamesha parallel dikhti hain). **Perspective Projection** mein rays aankh (COP) par milti hain, isliye door ki cheezein chhoti dikhti hain (bilkul real camera ya human eye jaisa!).',
      },
      {
        term: 'Vanishing Point',
        englishDefinition:
          'The point on the projection plane at which a set of 3D parallel lines (not parallel to the view plane) **appear to converge** under perspective projection. Depending on how many principal axes (`X, Y, Z`) intersect the projection plane, a scene has **1-point, 2-point, or 3-point perspective**.',
        hinglishExplanation:
          'Railway ki patriyaan (parallel lines) door jaakar jis ek bindu par milti hui lagti hain, use **Vanishing Point** kehte hain — yeh sirf Perspective Projection mein banta hai!',
      },
      {
        term: 'Rendering & Graphics Package',
        englishDefinition:
          '**Rendering** is the process of generating a 2D bitmapped image (rasterized, shaded, textured, and lit) from a 3D scene model. A **Graphics Package** is a set of software libraries providing programmatic access to 2D/3D graphics functions (e.g., OpenGL, GKS, PHIGS, Direct3D, Vulkan).',
        hinglishExplanation:
          '3D model se final 2D bitmapped photo/frame banane ki prakriya **Rendering** kehlati hai, aur 2D/3D graphics functions dene wali software library ko **Graphics Package** kehte hain.',
      },
    ],
    detailedContent: `### 1. 3D Homogeneous Transformation Matrices (\`4 × 4\`)
A 3D point \`(x, y, z)\` is represented as \`[x, y, z, 1]^T\`:
1. **3D Translation \`T(t_x, t_y, t_z)\`:** Identity matrix with \`(t_x, t_y, t_z)\` in column 4.
2. **3D Scaling \`S(S_x, S_y, S_z)\`:** Diagonal matrix \`diag(S_x, S_y, S_z, 1)\`.
3. **3D Rotations (Right-Handed Coordinate System — thumb along positive axis, fingers curl CCW):**
   - **About Z-axis (\`R_z(θ)\`):** \`z\` unchanged! \`x' = x cosθ − y sinθ\`, \`y' = x sinθ + y cosθ\`.
   - **About X-axis (\`R_x(θ)\`):** \`x\` unchanged! \`y' = y cosθ − z sinθ\`, \`z' = y sinθ + z cosθ\`.
   - **About Y-axis (\`R_y(θ)\`):** \`y\` unchanged! \`z' = z cosθ − x sinθ\`, \`x' = z sinθ + x cosθ\` *(watch the sign flip on \`sinθ\` in row 1 vs row 3 because \`Z × X = Y\`!)*.

### 2. Taxonomy of 3D Planar Geometric Projections
1. **Parallel Projection (COP at infinity — preserves parallel lines):**
   - **Orthographic Projection:** Projectors are **perpendicular (\`90°\`)** to the projection plane!
     - *Multiview Orthographic:* Front, Top (Plan), and Side elevations — exact true measurements, standard in mechanical/architectural CAD.
     - *Axonometric Orthographic:* Shows multiple faces simultaneously: **Isometric** (all 3 axes equally foreshortened at \`120°\` apart), Dimetric (2 equal), Trimetric (none equal).
     - **Key Orthographic Properties (\`ch13-q0085\`):** Orthographic transformations **keep parallel lines parallel** AND preserve uniform scaling along parallel planes (no distance-dependent foreshortening!).
   - **Oblique Projection:** Projectors are parallel to each other, **NOT perpendicular** to the projection plane!
     - **Cavalier Projection:** Projectors make \`45°\` angle with view plane → depth lines are drawn at **full (100%) length** (\`L = 1\`).
     - **Cabinet Projection:** Projectors make \`63.4°\` (\`tan α = 2\`) with view plane → depth lines are drawn at **half (50%) length** (\`L = 1/2\`), looking more realistic!
2. **Perspective Projection (Finite COP — realistic human vision):**
   - Size of projected object varies **inversely with distance \`z\`** from COP (\`x_p = x · d / z\`, \`y_p = y · d / z\`) — **Perspective Foreshortening**!
   - Parallel lines not parallel to the view plane converge at **Vanishing Points** (**1-point**, **2-point**, or **3-point** perspective).
   - Does **NOT** preserve true lengths, angles, or parallelism (except lines parallel to the projection plane).

### 3. Rendering, Graphics Packages & Animation Languages
- **Rendering Pipeline:** Modeling → Viewing/Projection → Clipping → Hidden-Surface Removal → Lighting & Shading → Rasterization → Final 2D Bitmapped Image.
- **Graphics Package:** Library providing programmatic API access to 2D/3D primitives, transforms, and viewing (GKS, PHIGS, OpenGL, WebGL, DirectX).
- **Categories of Animation Languages (\`ch13-q0083\`):** All three major categories exist — **General-Purpose Languages** (C/C++/Python with graphics libraries), **Graphical Languages** (visual/GUI keyframe timelines), and **Special-Purpose Animation Languages** (MEL, ActionScript, RenderMan Shading Language).`,
    keyPoints: [
      '3D homogeneous coordinates use **`4 × 4`** matrices; rotation about Z leaves `z` unchanged, about X leaves `x` unchanged, about Y leaves `y` unchanged (with `sinθ` sign reversed!).',
      '**Orthographic projection** has projectors **perpendicular** to the projection plane and **keeps parallel lines parallel**; **Oblique projection** (Cavalier 45° full-depth, Cabinet 63.4° half-depth) has projectors **NOT perpendicular** to the projection plane.',
      'In **Perspective projection**, farther objects appear smaller (**foreshortening**), and projected parallel lines appear to converge at a **Vanishing Point**.',
      '**Rendering** is the process of producing **bitmapped images from a view of 3D models** in a 3D scene.',
      'A **Graphics Package** is a set of libraries providing programmatic access to 2D/3D graphics functions.',
    ],
    formulas: [
      {
        name: 'Simple Perspective Projection (COP at Origin, View Plane at z = d)',
        formula: 'x_p = (x · d) / z,     y_p = (y · d) / z',
        variables: '(x, y, z) = 3D point, d = focal distance to view plane.',
        derivationOrNote: 'Dividing by z causes perspective foreshortening: larger z produces smaller (x_p, y_p).',
        example: 'Point (10, 20, 50) with d = 10 projects to (2, 4); at z = 100 it shrinks to (1, 2).',
      },
      {
        name: '3D Rotation About Y-Axis (Watch the Sign!)',
        formula: 'x\' = x cosθ + z sinθ,   y\' = y,   z\' = −x sinθ + z cosθ',
        variables: 'Right-handed system, CCW angle θ looking down +Y toward origin.',
        derivationOrNote: 'Cyclic order X→Y→Z→X puts +sinθ in the x\' equation (unlike R_x and R_z!).',
        example: 'Rotating (0, 0, 1) by +90° around Y gives (1, 0, 0).',
      },
    ],
    tables: [
      {
        title: 'Parallel Projection vs Perspective Projection',
        headers: ['Feature', 'Parallel Projection', 'Perspective Projection'],
        rows: [
          ['Center of Projection (COP)', 'At **infinity**', 'At a **finite** distance'],
          ['Projectors', 'Parallel to each other', 'Converge at COP'],
          ['Parallel Lines After Projection', '**Remain parallel**', 'Converge at **Vanishing Points**'],
          ['Foreshortening (Depth Scaling)', 'No distance-based shrinking', '**Yes** (inversely proportional to distance `z`)'],
          ['Realism vs Accuracy', 'Less realistic; exact CAD measurements', '**Realistic** (matches human eye/camera)'],
          ['Subtypes', 'Orthographic (Multiview, Isometric) & Oblique (Cavalier, Cabinet)', '1-Point, 2-Point, 3-Point Perspective'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Perspective Foreshortening Comparison',
        problem: 'Two identical vertical poles of height `10 m` stand at distances `z = 20 m` and `z = 50 m` from a camera with view-plane distance `d = 2 m`. Compare their projected heights.',
        steps: [
          'Use `y_p = (y · d) / z`.',
          'For near pole (`z = 20`): `y_p1 = (10 × 2) / 20 = 1.0 m`.',
          'For far pole (`z = 50`): `y_p2 = (10 × 2) / 50 = 0.4 m`.',
          'The farther pole appears 2.5× smaller on the projection plane — demonstrating **perspective foreshortening**.',
        ],
        finalAnswer: 'Near pole projects to `1.0 m`; far pole projects to `0.4 m`.',
      },
    ],
    exceptionsAndSpecialCases: [
      'In **Perspective Projection**, a set of parallel lines that happen to be **parallel to the projection plane** still remain parallel on screen (they have no finite vanishing point!).',
    ],
    commonMisconceptions: [
      'Thinking Cavalier and Cabinet are perspective projections — FALSE! Both Cavalier (45°) and Cabinet (63.4°) are **Oblique Parallel Projections**.',
      'Forgetting the flipped `sinθ` sign in `R_y(θ)` — always verify via cyclic right-hand rule (`X→Y`, `Y→Z`, `Z→X`)!',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0080`, `q0086`, `q0082`): Convergence point of projected parallel lines = **Vanishing point**; 3D model → bitmapped image = **Rendering**; 2D function libraries = **Graphics package**.',
      'PDF FAQ (`ch13-q0077`, `q0085`): Perspective makes farther objects appear smaller AND creates vanishing points; Orthographic preserves parallel lines.',
      'PDF FAQ (`ch13-q0081`, `q0084`): Hermite = interpolation, Bezier = approximation; Back-face culling eliminates back-facing normals (while Painter’s algorithm fails on cyclic overlapping polygons without splitting!).',
    ],
    realWorldApplications: ['3D game engines (Unreal, Unity), architectural CAD/BIM orthographic blueprints, Pixar/Blender ray-traced rendering, VR/AR stereo perspective cameras.'],
    connectionsToOtherTopics: ['2D Transformations (13-05)', 'Curves, Hidden Surfaces & Shading (13-08)'],
    pdfQuestionIds: ['ch13-q0080', 'ch13-q0081', 'ch13-q0082', 'ch13-q0083', 'ch13-q0084', 'ch13-q0085', 'ch13-q0086'],
  },

  // ==================== 13-08 ====================
  {
    subChapterId: '13-08',
    title: 'Output Primitive Attributes (Line Caps), Parametric Curves (Hermite, Bezier, B-Spline), Hidden Surface Removal & Shading',
    summaryIntro:
      'Realistic 3D graphics requires smooth curved surfaces, precise primitive styling (line caps and attributes), elimination of occluded back/hidden surfaces, and physically plausible shading. Mastering Output Primitive Attributes, Hermite vs Bezier (Bernstein & Convex Hull) vs B-Spline (local control) curves, Object-Space vs Image-Space Hidden Surface Removal (Back-Face Detection, Z-Buffer, Painter’s, Scan-Line, BSP Tree, Warnock’s), and Flat/Gouraud/Phong shading completes Chapter 13.',
    definitions: [
      {
        term: 'Line Caps (Butt, Round, Projecting Square)',
        englishDefinition:
          'Style adjustments applied to the endpoints of thick raster lines to improve visual appearance: **Butt Cap** (ends flush/square right at the endpoint), **Round Cap** (adds a filled semicircle of diameter equal to line width at each end), and **Projecting Square Cap** (extends the line by half the line width past each endpoint).',
        hinglishExplanation:
          'Moti (thick) lines ke dono kinaaron ko sundar shape dene ke liye 3 tarah ke **Line Caps** hote hain: **Butt cap** (seedha endpoint par khatam), **Round cap** (gol semicircle), aur **Projecting square cap** (aadhi width aage badha hua square end).',
      },
      {
        term: 'Interpolation vs Approximation Curves (Hermite, Bezier, B-Spline)',
        englishDefinition:
          '**Hermite curves** use **interpolation** (passing exactly through two endpoints with specified tangent vectors). **Bezier curves** use **approximation** via Bernstein blending polynomials (passing through first & last control points and staying inside their **Convex Hull**, with **global control**). **B-Spline curves** provide **local control** (moving one control point affects only nearby segments) and decouple curve degree from the number of control points.',
        hinglishExplanation:
          '**Hermite** curve endpoints aur tangents ko *interpolate* karta hai; **Bezier** curve control points ko *approximate* karta hai (sirf start/end se guzarta hai aur Convex Hull ke andar rehta hai); **B-Spline** ka sabse bada fayda **local control** hai — ek point hilane se poora curve kharab nahi hota!',
      },
      {
        term: 'Object-Space vs Image-Space Hidden Surface Removal',
        englishDefinition:
          '**Object-Space (Object-Precision)** methods compare 3D geometric objects/surfaces against each other before rasterization (e.g., **Back-Face Detection**, **Painter’s Algorithm**, **BSP Tree**). **Image-Space (Image-Precision)** methods determine visibility pixel-by-pixel at screen resolution (e.g., **Z-Buffer / Depth-Buffer**, **Scan-Line**, **Warnock’s Area Subdivision**, **Ray Tracing**).',
        hinglishExplanation:
          'Jo algorithm 3D shapes/polygons ko compare kare woh **Object-Space** (Back-Face Culling, Painter’s); jo har screen pixel par depth check kare woh **Image-Space** (Z-Buffer, Scan-Line, Warnock’s)!',
      },
      {
        term: 'Shading Models (Flat, Gouraud, Phong)',
        englishDefinition:
          '**Flat (Constant) Shading** computes one single intensity per polygon (fast, faceted look). **Gouraud Shading** computes illumination at vertices and linearly interpolates **intensities** across the polygon (smooth, but misses crisp specular highlights). **Phong Shading** interpolates **surface normal vectors** at every pixel and re-evaluates the illumination equation per pixel (most realistic specular highlights, slowest).',
        hinglishExplanation:
          '**Flat** = poore polygon ka ek hi color; **Gouraud** = vertices par light calculate karke **intensity** interpolate karna; **Phong** = har pixel par **normal vector** interpolate karke lighting nikalna (best shiny specular highlights!).',
      },
    ],
    detailedContent: `### 1. Output Primitives & Associated Attributes (Exact PDF \`ch13-q0087\` & \`q0088\`)
- **Line Attributes:** Line Type (solid, dashed, dotted), **Line Width**, **Line Color**, and **Line Caps** (**Butt cap**, **Round cap**, **Projecting square cap**) plus Line Joins (Miter, Round, Bevel).
- **Fill-Area (Polygon) Attributes:** Fill Style (hollow, solid, pattern/hatch), Color, Pattern.
- **Text / Character Attributes:** **Font (Typeface)**, **Size**, **Color**, Orientation, Spacing, Precision.
- **Marker Attributes:** **Marker Type** (dot, plus, asterisk, circle, cross), **Size**, **Color**.

### 2. Parametric Curves & Surfaces
1. **Hermite Cubic Spline:** Defined by 2 endpoints \`P_0, P_1\` and 2 endpoint tangent vectors \`R_0, R_1\` — **interpolates** the endpoints smoothly.
2. **Bezier Curve (Pierre Bézier, Renault CAD):**
   - Given \`n + 1\` control points \`P_0, P_1, ..., P_n\`, the curve has degree \`n\`:
     **\`P(u) = Σ_{k=0}^{n} P_k · B_{k,n}(u)\`**, for \`0 ≤ u ≤ 1\`, where **Bernstein Polynomial** \`B_{k,n}(u) = C(n, k) · u^k · (1 - u)^{n-k}\`.
   - **Key Exam Properties of Bezier Curves:**
     - Always starts at \`P_0\` (\`u = 0\`) and ends at \`P_n\` (\`u = 1\`), approximating intermediate control points.
     - **Partition of Unity:** \`Σ B_{k,n}(u) = 1\`, guaranteeing the **Convex Hull Property** (entire curve lies strictly inside the convex polygon formed by control points!).
     - **Global Control Limitation:** Moving ANY single control point alters the *entire* curve; adding control points raises polynomial degree \`n\`.
3. **B-Spline Curve (Basis Spline):**
   - Solves Bezier’s limitations: **Local Control** (each control point only influences a local span via a knot vector) and **Degree Independence** (can add 100 control points while keeping a fast cubic degree-3 curve!), preserving \`C^0, C^1, C^2\` continuity smoothly.

### 3. Hidden Surface Removal (Visible-Surface Determination) Algorithms
1. **Back-Face Detection / Culling (Object-Space):**
   - For a closed solid convex polyhedron, a face with outward surface normal **\`N\`** and viewing vector **\`V\`** (from surface toward viewer) is a **back face (hidden)** if **\`N · V ≤ 0\`** (or equivalently \`N · V_into_screen > 0\` when \`V\` points along gaze direction). Eliminates ~50% of faces immediately!
2. **Z-Buffer / Depth-Buffer Algorithm (Image-Space — Universal GPU Standard!):**
   - Uses two 2D buffers: **Frame Buffer** (color) and **Depth/Z-Buffer** (16-, 32-, or 64-bit depth per pixel, initialized to maximum depth \`∞\` or \`1.0\`).
   - For every pixel \`(x, y)\` of every polygon: if computed depth \`z < Z_buffer[x][y]\`, overwrite \`Z_buffer[x][y] = z\` and \`Frame_buffer[x][y] = color\`.
   - **Pros:** Order-independent, handles intersecting/cyclic polygons, \`O(1)\` per pixel. **Cons:** Extra RAM for depth buffer; cannot handle semi-transparent surfaces without sorting.
3. **Painter’s Algorithm / Depth-Sort (Object + Image Space):**
   - Sorts all polygons from **farthest to nearest** by depth \`z\` and paints them back-to-front (nearer overwrites farther).
   - **Classic Limitation:** Fails on **cyclically overlapping** or **mutually intersecting** polygons unless polygons are split!
4. **Scan-Line Algorithm (Image-Space):** Processes all polygons simultaneously one horizontal scan line at a time using Active Edge Table + Active Polygon Table — needs no full Z-buffer.
5. **BSP (Binary Space Partitioning) Tree (Object-Space):** Pre-partitions static 3D scenes with splitting planes so back-to-front traversal takes linear time from any camera angle (famous from *Doom* / *Quake*!).
6. **Warnock’s Area-Subdivision Algorithm (Image-Space):** Recursively divides the viewport into 4 quadrants (quadtree) until each quadrant is trivial (empty, 1 polygon, or 1 pixel wide).

### 4. Illumination & Shading Models
- **Phong Reflection Model:** Combines **Ambient** (global background light) + **Diffuse** (Lambertian matte reflection, proportional to \`N · L\`) + **Specular** (shiny mirror-like highlight, proportional to \`(R · V)^n_s\`).
- **Flat Shading:** One lighting computation per polygon → fastest, causes sharp **Mach Band** edge artifacts.
- **Gouraud Shading:** Interpolates vertex **intensities** linearly across scan lines → smooth diffuse surfaces, but specular highlights disappear or smear across large triangles.
- **Phong Shading:** Interpolates vertex **normal vectors** across every pixel and evaluates Phong reflection per pixel → sharp, accurate specular highlights at higher compute cost.`,
    keyPoints: [
      'The three standard **Line Caps** are **Butt cap**, **Round cap**, and **Projecting square cap**.',
      'Primitive attributes (`ch13-q0088`): **Line** → Type/Width/Color; **Fill Area** → Style/Pattern/Color; **Text** → Font/Size/Color; **Marker** → Type/Size/Color.',
      '**Hermite** = interpolation (endpoints + tangents); **Bezier** = approximation (Bernstein polynomials, Convex Hull, global control); **B-Spline** = **local control** & independent degree.',
      '**Back-Face Culling** is **Object-Space** (`N · V`); **Z-Buffer** is **Image-Space** (16/32/64-bit depth per pixel, handles intersecting & cyclic polygons!).',
      '**Painter’s Algorithm** sorts polygons back-to-front by depth, but fails on cyclically overlapping polygons without splitting.',
      '**Flat** = per-polygon constant color; **Gouraud** = **intensity** interpolation; **Phong** = **normal-vector** interpolation (best specular highlights).',
    ],
    formulas: [
      {
        name: 'Bezier Curve & Bernstein Basis Polynomial',
        formula: 'P(u) = Σ_{k=0}^{n} P_k · C(n,k) · u^k · (1 − u)^{n−k},    0 ≤ u ≤ 1',
        variables: 'P_0..P_n = n + 1 control points, n = polynomial degree.',
        derivationOrNote: 'Since Σ B_{k,n}(u) = 1 and B_{k,n}(u) ≥ 0, P(u) always stays inside the Convex Hull of control points.',
        example: 'Cubic Bezier (4 control points, n = 3): P(u) = (1−u)³P_0 + 3u(1−u)²P_1 + 3u²(1−u)P_2 + u³P_3.',
      },
      {
        name: 'Back-Face Culling Visibility Test',
        formula: 'Visible if N · V_eye > 0;   Back-Face (Culled) if N · V_eye ≤ 0',
        variables: 'N = outward surface normal, V_eye = vector from surface point toward viewer.',
        derivationOrNote: 'When V_view points FROM eye INTO scene (opposite direction), sign flips: Back-Face if N · V_view ≥ 0.',
        example: 'Outward normal N = (0, 0, -1) looking from +Z (V_eye = (0, 0, 1)): N · V_eye = -1 ≤ 0 → Back-face (culled)!',
      },
    ],
    tables: [
      {
        title: 'Comparison of Parametric Curves (Hermite, Bezier, B-Spline)',
        headers: ['Curve Type', 'Method', 'Control Scope', 'Degree vs Control Points'],
        rows: [
          ['**Hermite**', 'Interpolation (endpoints + tangents)', 'Local per segment', 'Fixed Cubic (degree 3)'],
          ['**Bezier**', 'Approximation (passes `P_0, P_n`)', '**Global** control', 'Tied: `degree = (n+1) − 1 = n`'],
          ['**B-Spline**', 'Approximation (knot vector)', '**Local** control', '**Independent** of number of control points'],
        ],
      },
      {
        title: 'Hidden Surface Removal Algorithms & Shading Models',
        headers: ['Algorithm / Model', 'Category', 'Core Mechanism & Trade-off'],
        rows: [
          ['**Back-Face Culling**', 'Object-Space', 'Tests `N · V`; fast (~50% eliminated), only works for closed solids'],
          ['**Z-Buffer (Depth-Buffer)**', 'Image-Space', 'Per-pixel depth array (16/32/64-bit); handles overlap/intersections; GPU standard'],
          ['**Painter’s Algorithm**', 'Object + Image', 'Sorts far-to-near; fails on cyclic overlaps unless polygons are split'],
          ['**Warnock’s Algorithm**', 'Image-Space', 'Quadtree recursive area subdivision until region is simple'],
          ['**BSP Tree**', 'Object-Space', 'Pre-builds binary space planes for fast static-scene depth traversal'],
          ['**Flat / Gouraud / Phong**', 'Shading', 'Flat = 1 color/face; Gouraud = intensity interp.; **Phong** = normal interp.'],
        ],
      },
    ],
    workedExamples: [
      {
        title: 'Midpoint of a Cubic Bezier Curve at `u = 0.5`',
        problem: 'Compute the point `P(0.5)` on a cubic Bezier curve defined by control points `P_0(0,0)`, `P_1(0,4)`, `P_2(4,4)`, `P_3(4,0)`.',
        steps: [
          'Evaluate cubic Bernstein weights at `u = 0.5`:',
          '`B_{0,3}(0.5) = (0.5)^3 = 1/8`; `B_{1,3}(0.5) = 3(0.5)(0.5)^2 = 3/8`; `B_{2,3}(0.5) = 3(0.5)^2(0.5) = 3/8`; `B_{3,3}(0.5) = (0.5)^3 = 1/8`.',
          'Check Partition of Unity: `1/8 + 3/8 + 3/8 + 1/8 = 1` ✓.',
          '`x(0.5) = (1/8)(0) + (3/8)(0) + (3/8)(4) + (1/8)(4) = 12/8 + 4/8 = 2`.',
          '`y(0.5) = (1/8)(0) + (3/8)(4) + (3/8)(4) + (1/8)(0) = 12/8 + 12/8 = 3`.',
        ],
        finalAnswer: '`P(0.5) = (2, 3)` (lies neatly inside the Convex Hull `[0,4] × [0,4]`!).',
      },
    ],
    exceptionsAndSpecialCases: [
      'A Bezier curve with `n + 1` control points has polynomial degree **`n`** (e.g., 4 control points → degree 3 cubic Bezier; 5 control points → degree 4!).',
    ],
    commonMisconceptions: [
      'Confusing Gouraud and Phong shading — **Gouraud** interpolates *intensities* (cheaper, dull highlights); **Phong** interpolates *normal vectors* (costlier, crisp specular highlights).',
      'Thinking Bezier curves pass through ALL control points — FALSE! A Bezier curve passes ONLY through the **first (`P_0`) and last (`P_n`)** control points and approximates the interior ones.',
    ],
    examTips: [
      'PDF FAQ (`ch13-q0087`): Various kinds of line caps → **Butt cap, Round cap, and Projecting square cap**.',
      'PDF FAQ (`ch13-q0088`): Match primitives to attributes — **Line** (type/width/color), **Fill Area** (style/pattern/color), **Text** (font/size/color), **Marker** (type/size/color).',
      'PDF FAQ (`ch13-q0076`, `q0081`, `q0084`): Z-buffer = image-precision 16/32/64-bit depth field; Back-face culling = object-precision; Hermite = interpolation, Bezier = approximation.',
    ],
    realWorldApplications: ['TrueType/SVG font outlines (Quadratic/Cubic Bezier), automotive NURBS/B-Spline CAD surfacing, GPU hardware Z-buffer & Phong/PBR shaders in modern games.'],
    connectionsToOtherTopics: ['3D Projections & Rendering (13-07)', 'Line Drawing & Rasterization (13-04)'],
    pdfQuestionIds: ['ch13-q0087', 'ch13-q0088'],
  },
];

writeTheoryChapter({
  chapterId: '13',
  overview:
    'Chapter 13 (Computer Graphics) covers all 88 original uploaded PDF MCQs across all 8 original subchapters (13-01 through 13-08): Types of Computer Graphics & Color/Image Formats, Graphic Displays (CRT, Random vs Raster Scan, LCD/LED/Plasma, Dithering), Frame Buffer/Video Controller & Multimedia Standards (Sampling/Quantization, JPEG, MPEG, MIDI, GKS), Line & Circle Generating Algorithms (DDA, Bresenham, Midpoint, Polygon Fill, Anti-Aliasing, DIP Pipeline), 2D Transformations & Morphing, Windowing & Clipping (Cohen-Sutherland TBRL, Liang-Barsky, Sutherland-Hodgman) & Image Metrics, 3D Graphics (4×4 Matrices, Parallel/Orthographic/Oblique vs Perspective Projections, Vanishing Points, Rendering), and Output Attributes, Parametric Curves (Hermite/Bezier/B-Spline), Hidden Surface Removal & Shading.',
  topics: ch13Topics,
  learningChecklist: [
    'Distinguish Interactive vs Passive graphics, Raster (Bitmap, 2D pixel array) vs Vector graphics, and convert RGB ↔ CMY (`R = 1 - C`).',
    'Recall image/multimedia formats: TIFF, GIF (Internet graphics), JPEG (lossy DCT, NOT K-L), PNG, BMP/DIB (no 128-bit), MPEG (bitstream, 16×16 macroblock, `.mp3`), MIDI, and WAV (audio).',
    'Compare Random Scan vs Raster Scan displays, Emissive (CRT/LED/Plasma/OLED) vs Non-Emissive (LCD), Fluorescence vs Phosphorescence, and Horizontal/Vertical Retrace.',
    'Compute Frame Buffer sizes (`W × H × bpp / 8 ÷ 1024` KB), bit-plane sizes (`512×512 = 2^18`), uncompressed video bit rates (`W × H × bpp × fps`), and monitor width from diagonal & aspect ratio.',
    'Trace DDA vs Bresenham’s integer line algorithm (`p_0 = 2Δy - Δx`), Midpoint Circle (`p_0 = 1 - r`, 8-way symmetry), Scan-Line/Boundary/Flood fill, and Anti-Aliasing (blurring high frequencies).',
    'Write 2D `3×3` Homogeneous matrices (Translation, Scaling, Rotation about arbitrary pivot `T(xp,yp)·R(θ)·T(-xp,-yp)`, Reflection, Shearing) and distinguish Morphing, Animation, and Contrast Stretching.',
    'Apply Window-to-Viewport mapping, assign Cohen-Sutherland 4-bit TBRL outcodes (`OR == 0000` accept, `AND != 0000` reject), and contrast Liang-Barsky, Sutherland-Hodgman, and Weiler-Atherton.',
    'Contrast 3D Parallel (Orthographic, Isometric, Oblique Cavalier/Cabinet) vs Perspective Projection (foreshortening, vanishing points), Hermite/Bezier/B-Spline curves, Back-Face/Z-Buffer/Painter’s visibility, and Flat/Gouraud/Phong shading.',
  ],
  importantConceptsToRemember: [
    {
      category: 'Formula',
      title: 'Frame Buffer, Bit Rate, Aspect Ratio & RGB↔CMY',
      detail: 'Frame Buffer = `(W × H × bpp) / 8` bytes (`÷ 1024` for KB). Video Bit Rate = `W × H × bpp × fps` (`÷ 10^6` for Mbps). `Aspect Ratio = Width / Height`. `Width = D × W / √(W²+H²)`. `RGB = (1-C, 1-M, 1-Y)`.',
    },
    {
      category: 'Difference',
      title: 'Random Scan vs Raster Scan & Emissive vs Non-Emissive',
      detail: 'Random Scan traces lines only (high resolution, Beam Penetration 4 colors, no realistic shading); Raster Scan sweeps scan lines like a TV (Frame Buffer, Shadow Mask millions of colors). **LCD** is **Non-Emissive** (and NOT in DVST memory tube!).',
    },
    {
      category: 'Fact',
      title: 'CRT Physics, Scan Conversion Defects & Compression',
      detail: 'Light during beam hit = **Fluorescence**; adverse scan-conversion effects = **Staircase appearance, Unequal brightness of slanted lines, Picket fence problem**. JPEG uses **DCT** (NOT K-L Transform). MPEG = **Bitstream** spec, **`16×16` macroblock**, temporal compression removes **redundant** frames.',
    },
    {
      category: 'Formula',
      title: 'Bresenham Line, Midpoint Circle & 2D Pivot Rotation',
      detail: 'Bresenham Line: `p_0 = 2Δy - Δx` (pure integer). Midpoint Circle: `p_0 = 1 - r` (8-way symmetry). Rotation about `(x_p, y_p)`: `T(x_p, y_p) · R(θ) · T(-x_p, -y_p)`. Scaling resizes; **Shearing** distorts shape only.',
    },
    {
      category: 'Rule',
      title: 'Cohen-Sutherland 4-Bit TBRL Outcodes & Color Depths',
      detail: 'Bit order: **Top-Bottom-Right-Left**. `C1 | C2 == 0000` → Accept; `C1 & C2 != 0000` → Reject. Multiple bpp = **Pixmap**; 8-bit = **Palette image**; 16-bit = **High Color**; BMP does NOT support **128-bit**.',
    },
    {
      category: 'Difference',
      title: '3D Projections, Curves, Visibility & Shading',
      detail: 'Orthographic = perpendicular projectors, keeps parallel lines parallel; Oblique = non-perpendicular projectors (Cavalier 45°, Cabinet 63.4°); Perspective = foreshortening + **Vanishing Point**. **Back-face culling** = Object-space; **Z-Buffer** = Image-space. **Gouraud** = intensity interp.; **Phong** = normal interp. Line caps = **Butt, Round, Projecting Square**.',
    },
  ],
  references: CH13_REFERENCES,
});
