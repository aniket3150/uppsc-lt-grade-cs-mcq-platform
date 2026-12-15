import assert from 'node:assert/strict';
import { makeQ } from '../advanced-bank-helper.mjs';

const CH_ID = '13';
const CH_NAME = 'Computer Graphics';
const SRC_HB = 'Hearn & Baker – Computer Graphics C Version';
const SRC_FV = 'Foley & van Dam – Computer Graphics: Principles and Practice';

// Programmatic verifiers for Chapter 13 Part 1 numericals
function frameBufferKB(w, h, bpp) {
  return (w * h * bpp) / (8 * 1024);
}

function frameBufferMB(w, h, bpp) {
  return (w * h * bpp) / (8 * 1024 * 1024);
}

function ddaLine(x0, y0, x1, y1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const steps = Math.max(Math.abs(dx), Math.abs(dy));
  const xInc = dx / steps;
  const yInc = dy / steps;
  const pts = [];
  let x = x0;
  let y = y0;
  for (let i = 0; i <= steps; i++) {
    pts.push([Math.round(x), Math.round(y)]);
    x += xInc;
    y += yInc;
  }
  return { steps, xInc, yInc, pts };
}

function bresenhamLine(x0, y0, x1, y1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const p0 = 2 * dy - dx;
  const trace = [];
  let x = x0;
  let y = y0;
  let p = p0;
  for (let k = 0; k < dx; k++) {
    if (p < 0) {
      x += 1;
      trace.push({ k, pBefore: p, nextPt: [x, y], pNext: p + 2 * dy });
      p = p + 2 * dy;
    } else {
      x += 1;
      y += 1;
      trace.push({ k, pBefore: p, nextPt: [x, y], pNext: p + 2 * dy - 2 * dx });
      p = p + 2 * dy - 2 * dx;
    }
  }
  return { dx, dy, p0, trace };
}

function midpointCircle(r) {
  let x = 0;
  let y = r;
  let p = 1 - r;
  const trace = [];
  while (x < y) {
    const pBefore = p;
    x += 1;
    if (p < 0) {
      p = p + 2 * x + 1;
    } else {
      y -= 1;
      p = p + 2 * x + 1 - 2 * y;
    }
    trace.push({ pBefore, pt: [x, y], pAfter: p });
  }
  return { p0: 1 - r, trace };
}

// Verify all numericals up front
assert.equal(frameBufferKB(640, 480, 8), 300);
assert.equal(frameBufferMB(1024, 768, 24), 2.25);
assert.equal(frameBufferKB(1280, 1024, 16), 2560);
assert.equal(frameBufferKB(512, 512, 12), 384);
assert.equal((1920 * 1080 * 32) / 8, 8294400);
assert.equal((1 * 1024 * 1024 * 8) / (1024 * 1024), 8);
assert.equal(Math.round((1 / (1024 * 1024 * 60)) * 1e9 * 10) / 10, 15.9);

const dda1 = ddaLine(2, 3, 6, 5);
assert.equal(dda1.steps, 4);
assert.deepEqual(dda1.pts, [[2, 3], [3, 4], [4, 4], [5, 5], [6, 5]]);

const dda2 = ddaLine(1, 2, 4, 8);
assert.equal(dda2.steps, 6);
assert.equal(dda2.xInc, 0.5);
assert.equal(dda2.yInc, 1);

const bres1 = bresenhamLine(20, 10, 30, 18);
assert.equal(bres1.p0, 6);
assert.deepEqual(bres1.trace[0].nextPt, [21, 11]);
assert.equal(bres1.trace[0].pNext, 2);
assert.deepEqual(bres1.trace[1].nextPt, [22, 12]);
assert.equal(bres1.trace[1].pNext, -2);
assert.deepEqual(bres1.trace[2].nextPt, [23, 12]);
assert.equal(bres1.trace[2].pNext, 14);

const bres2 = bresenhamLine(0, 0, 8, 3);
assert.equal(bres2.p0, -2);
assert.deepEqual(bres2.trace[0].nextPt, [1, 0]);
assert.equal(bres2.trace[0].pNext, 4);
assert.deepEqual(bres2.trace[1].nextPt, [2, 1]);

const circ1 = midpointCircle(10);
assert.equal(circ1.p0, -9);
assert.deepEqual(circ1.trace[0].pt, [1, 10]);
assert.equal(circ1.trace[0].pAfter, -6);
assert.deepEqual(circ1.trace[1].pt, [2, 10]);
assert.equal(circ1.trace[1].pAfter, -1);
assert.deepEqual(circ1.trace[2].pt, [3, 10]);
assert.equal(circ1.trace[2].pAfter, 6);
assert.deepEqual(circ1.trace[3].pt, [4, 9]);
assert.equal(circ1.trace[3].pAfter, -3);

const circ2 = midpointCircle(8);
assert.equal(circ2.p0, -7);
assert.deepEqual(circ2.trace[0].pt, [1, 8]);
assert.equal(circ2.trace[0].pAfter, -4);

export function buildCh13Part1() {
  const qs = [];
  let qn = 1;
  const add = (subChapter, cfg) => {
    qs.push(
      makeQ({
        chapterId: CH_ID,
        chapterName: CH_NAME,
        subChapter,
        questionNumber: qn++,
        ...cfg,
      })
    );
  };

  // =========================================================================
  // SUBCHAPTER 1: Types of Computer Graphics (22 Qs: Q1 - Q22)
  // =========================================================================
  const SUB1 = 'Types of Computer Graphics';

  add(SUB1, {
    questionText: 'Which of the following best distinguishes Interactive Computer Graphics from Non-Interactive (Passive) Computer Graphics?',
    correctText: 'Interactive graphics allows two-way real-time user control over the displayed image, whereas passive graphics offers no real-time control.',
    distractors: [
      { text: 'Interactive graphics only uses vector displays, whereas passive graphics only uses raster displays.', whyWrong: 'Both interactive and passive graphics can run on raster displays; modern interactive GUIs and games use raster displays.' },
      { text: 'Interactive graphics does not require a display controller, whereas passive graphics requires one.', whyWrong: 'Interactive graphics requires fast display controllers and input handling to update images continuously.' },
      { text: 'Passive graphics supports 3D rendering, whereas interactive graphics is restricted to 2D drawings.', whyWrong: 'Interactive graphics heavily uses 3D rendering (e.g., CAD, flight simulators, and 3D video games).' },
    ],
    explanation: 'In Interactive Computer Graphics (e.g., CAD systems, flight simulators, GUIs), there is two-way communication between the user and the computer via input devices (mouse, keyboard, stylus), dynamically altering the display. In Non-Interactive (Passive) Graphics (e.g., pre-rendered movie titles or static scientific charts), the observer has no control over the image once generated.',
    conceptSummary: 'Interactive graphics enables real-time two-way user manipulation; passive graphics displays static or pre-computed visuals.',
    example: 'AutoCAD and video games are interactive graphics; a pre-rendered television title sequence is passive graphics.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Interactive vs Passive Graphics',
  });

  add(SUB1, {
    questionText: 'A logo needs to be scaled from a 2 cm business card icon to a 10-meter billboard without any loss of sharpness or pixelation. Which graphics representation is most suitable?',
    correctText: 'Vector graphics',
    distractors: [
      { text: 'Raster (bitmap) graphics', whyWrong: 'Scaling up a fixed-resolution raster grid enlarges individual pixels, causing blurriness and jagged edges.' },
      { text: 'Indexed 8-bit bitmap graphics', whyWrong: 'An indexed bitmap is still a raster image whose fixed pixel dimensions degrade when enlarged.' },
      { text: 'Half-tone dithered graphics', whyWrong: 'Dithering approximates shades using dot patterns on a fixed grid and cannot scale infinitely without artifacts.' },
    ],
    explanation: 'Vector graphics represent shapes using mathematical equations (points, lines, curves, and polygons). Because geometry is recalculated at the target output resolution, vector images are resolution-independent and remain crisp at any scale.',
    conceptSummary: 'Vector graphics store mathematical primitives and are resolution-independent; raster graphics store pixel grids.',
    example: 'An SVG company logo renders identically sharp on a smartphone screen and a large billboard.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Raster vs Vector Graphics',
  });

  add(SUB1, {
    questionText: 'Why are Raster (Bitmap) graphics preferred over Vector graphics for digital photographs?',
    correctText: 'Photographs contain continuous subtle variations in color and shading that are efficiently stored per pixel rather than as geometric primitives.',
    distractors: [
      { text: 'Raster images always occupy less storage space than vector images regardless of resolution.', whyWrong: 'High-resolution raster images typically require far more storage than compact geometric vector descriptions.' },
      { text: 'Vector formats cannot store RGB color values.', whyWrong: 'Vector formats like SVG fully support 24-bit RGB colors, gradients, and opacity.' },
      { text: 'Raster graphics are resolution-independent and never suffer from aliasing.', whyWrong: 'Raster graphics are resolution-dependent and inherently suffer from aliasing when scaled or displaying diagonal lines.' },
    ],
    explanation: 'Natural photographs consist of millions of complex, irregular pixel intensity and color variations. Describing every tiny tonal variation as mathematical curves in vector form is impractical, whereas a raster grid records exact color values for each pixel.',
    conceptSummary: 'Raster graphics excel at photorealistic continuous-tone imagery; vector graphics excel at logos, CAD, and typography.',
    example: 'A DSLR camera captures a landscape as a JPEG/RAW raster grid of 24 million pixels.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Raster vs Vector Graphics',
  });

  add(SUB1, {
    questionText: 'What is the primary distinction between Computer Graphics and Image Processing?',
    correctText: 'Computer Graphics synthesizes images from mathematical/geometric models, whereas Image Processing analyzes or modifies existing digital images.',
    distractors: [
      { text: 'Computer Graphics works only on monochrome screens, whereas Image Processing works only on color screens.', whyWrong: 'Both fields operate on monochrome as well as full-color and multi-channel images.' },
      { text: 'Image Processing creates 3D CAD models from scratch, whereas Computer Graphics only compresses JPEG files.', whyWrong: 'This reverses their roles: 3D CAD modeling belongs to Computer Graphics, while filtering/enhancement/compression belong to Image Processing.' },
      { text: 'Computer Graphics requires a camera input, whereas Image Processing never uses camera inputs.', whyWrong: 'Image Processing typically takes camera/sensor images as input, whereas Computer Graphics generates imagery from scene descriptions.' },
    ],
    explanation: 'Computer Graphics takes a conceptual/mathematical description (models, lighting, cameras) as input and generates an image as output. Image Processing takes an existing image as input and applies techniques (filtering, edge detection, enhancement, restoration) to produce an improved image or extracted features.',
    conceptSummary: 'Computer Graphics: model -> image; Image Processing: image -> enhanced image or extracted attributes.',
    example: 'Rendering a 3D car in Blender is Computer Graphics; sharpening a blurred X-ray scan is Image Processing.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Graphics vs Image Processing',
  });

  add(SUB1, {
    questionText: 'In CAD/CAM applications, what do the acronyms CAD and CAM respectively stand for?',
    correctText: 'Computer-Aided Design and Computer-Aided Manufacturing',
    distractors: [
      { text: 'Computer-Assisted Display and Computer-Automated Modeling', whyWrong: 'CAD refers to engineering design and drafting, and CAM refers to controlling manufacturing machinery.' },
      { text: 'Centralized Architecture Drawing and Computer-Aided Memory', whyWrong: 'These are not standard computer graphics or engineering acronyms.' },
      { text: 'Computer-Animated Drawing and Computer-Assisted Mapping', whyWrong: 'While CAD involves technical drawing, CAM specifically controls CNC and factory manufacturing tools.' },
    ],
    explanation: 'CAD (Computer-Aided Design) uses interactive computer graphics to design mechanical parts, buildings, circuits, and vehicles. CAM (Computer-Aided Manufacturing) translates CAD designs into toolpaths and instructions for automated machines such as CNC mills and robotic arms.',
    conceptSummary: 'CAD automates engineering design and drafting; CAM automates production machinery from CAD models.',
    example: 'Designing an aircraft turbine blade in SolidWorks (CAD) and generating G-code for a 5-axis CNC mill (CAM).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'CAD/CAM Applications',
  });

  add(SUB1, {
    questionText: 'Which image file format uses lossless compression, supports full alpha-channel transparency, and was created as a patent-free replacement for GIF?',
    correctText: 'PNG (Portable Network Graphics)',
    distractors: [
      { text: 'JPEG (Joint Photographic Experts Group)', whyWrong: 'JPEG uses lossy DCT compression and does not support alpha transparency.' },
      { text: 'BMP (Windows Bitmap)', whyWrong: 'Standard BMP stores uncompressed raster data and was not designed to replace GIF on the web.' },
      { text: 'SVG (Scalable Vector Graphics)', whyWrong: 'SVG is an XML-based vector format rather than a lossless compressed raster replacement for GIF.' },
    ],
    explanation: 'PNG (Portable Network Graphics) uses lossless DEFLATE compression, supports 24-bit RGB and 32-bit RGBA (variable alpha transparency), and was developed to replace GIF after LZW patent issues.',
    conceptSummary: 'PNG provides lossless raster compression with full alpha transparency and no 256-color limit.',
    example: 'Web UI icons with smooth semi-transparent drop shadows are commonly exported as PNG-24/32.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'Image File Formats',
  });

  add(SUB1, {
    questionText: 'Which image format is limited to a maximum palette of 256 colors per frame, uses LZW lossless compression, and natively supports simple multi-frame animation?',
    correctText: 'GIF (Graphics Interchange Format)',
    distractors: [
      { text: 'JPEG', whyWrong: 'JPEG supports 24-bit True Color (16.7 million colors), uses lossy compression, and does not support animation.' },
      { text: 'BMP', whyWrong: 'BMP supports up to 24/32-bit color, is typically uncompressed, and does not support animation.' },
      { text: 'TIFF', whyWrong: 'TIFF supports high bit-depth images (up to 48-bit) for printing/scanning rather than 256-color web animations.' },
    ],
    explanation: 'GIF uses an 8-bit indexed color palette (at most $2^8 = 256$ colors per frame) compressed with LZW (Lempel-Ziv-Welch) lossless encoding, and supports single-bit binary transparency and frame-based animations.',
    conceptSummary: 'GIF = 8-bit indexed palette (256 colors) + LZW lossless compression + basic frame animation.',
    example: 'A looping 12-frame loading spinner icon on a web page saved as `loader.gif`.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'Image File Formats',
  });

  add(SUB1, {
    questionText: 'Which mathematical transform forms the core of standard JPEG lossy image compression?',
    correctText: 'Discrete Cosine Transform (DCT) on 8×8 pixel blocks',
    distractors: [
      { text: 'Run-Length Encoding (RLE) on 16×16 blocks only', whyWrong: 'RLE is used only after quantization of DCT coefficients; it is not the core lossy transform.' },
      { text: 'Lempel-Ziv-Welch (LZW) dictionary encoding', whyWrong: 'LZW is a lossless dictionary compression method used in GIF and some TIFF files, not standard JPEG.' },
      { text: 'Bresenham integer scan conversion', whyWrong: 'Bresenham is a line/circle rasterization algorithm, not an image compression method.' },
    ],
    explanation: 'Standard JPEG converts RGB to YCbCr, divides channels into 8×8 blocks, applies the 2D Discrete Cosine Transform (DCT), quantizes high-frequency coefficients (where loss occurs, exploiting human visual insensitivity to high-frequency chroma detail), and entropy-codes the result.',
    conceptSummary: 'Standard JPEG achieves high lossy compression via YCbCr subsampling, 8×8 2D DCT, quantization, and Huffman coding.',
    example: 'Compressing a 12 MB raw photograph down to 800 KB at quality 85 with minimal visible loss.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'JPEG Compression',
  });

  add(SUB1, {
    questionText: 'Which of the following image formats stores graphics as human-readable XML markup describing paths, circles, rectangles, and transforms?',
    correctText: 'SVG (Scalable Vector Graphics)',
    distractors: [
      { text: 'PNG', whyWrong: 'PNG is a binary compressed raster format storing pixel arrays, not XML markup.' },
      { text: 'BMP', whyWrong: 'BMP is a binary raster bitmap format storing raw pixel bytes.' },
      { text: 'JPEG', whyWrong: 'JPEG is a binary lossy compressed raster format.' },
    ],
    explanation: 'SVG is a W3C open standard vector graphics format written in XML. Elements like `<circle>`, `<rect>`, and `<path>` define geometry that browsers render crisply at any zoom level and can manipulate via CSS and JavaScript.',
    conceptSummary: 'SVG is an XML-based W3C vector graphics format that scales cleanly and integrates with the HTML DOM.',
    example: '`<svg width="100" height="100"><circle cx="50" cy="50" r="40" fill="blue"/></svg>` draws a crisp vector circle.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'SVG Vector Format',
  });

  add(SUB1, {
    questionText: 'In computer animation, the automated process of generating intermediate frames between two key frames to create smooth motion is called:',
    correctText: 'In-betweening (Tweening)',
    distractors: [
      { text: 'Rasterization', whyWrong: 'Rasterization converts geometric primitives into pixels for a single frame, not intermediate motion frames.' },
      { text: 'Clipping', whyWrong: 'Clipping removes portions of objects outside a viewing window.' },
      { text: 'Dithering', whyWrong: 'Dithering simulates unavailable colors using spatial patterns of available colors.' },
    ],
    explanation: 'Animators define major poses or positions at key frames (keyframing). The computer then interpolates positions, orientations, and shapes across intermediate frames through in-betweening (tweening).',
    conceptSummary: 'Keyframing defines major poses; tweening (in-betweening) interpolates intermediate frames automatically.',
    example: 'Setting a ball at x = 0 on frame 1 and x = 100 on frame 21 lets tweening place it at x = 50 on frame 11.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Computer Animation',
  });

  add(SUB1, {
    questionText: 'In computer animation, smoothly transforming the shape and texture of one object into another distinct object (such as one human face gradually turning into another) is known as:',
    correctText: 'Morphing',
    distractors: [
      { text: 'Interlacing', whyWrong: 'Interlacing splits a video frame into alternating odd and even scan-line fields.' },
      { text: 'Anti-aliasing', whyWrong: 'Anti-aliasing reduces jagged staircase edges on rasterized lines and polygons.' },
      { text: 'Back-face culling', whyWrong: 'Back-face culling skips rendering polygon faces oriented away from the viewer.' },
    ],
    explanation: 'Morphing (short for metamorphosis) combines geometric warping (interpolating corresponding feature points/meshes between source and target) with cross-dissolving of pixel colors to seamlessly transform one shape into another.',
    conceptSummary: 'Morphing = geometric warping + color cross-dissolve between two distinct shapes or images.',
    example: 'Visual effects showing a tiger smoothly transforming into a sports car over 60 frames.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Morphing in Animation',
  });

  add(SUB1, {
    questionText: 'What is the key conceptual difference between Virtual Reality (VR) and Augmented Reality (AR)?',
    correctText: 'VR immerses the user completely in a synthetic virtual environment, whereas AR overlays digital elements onto the real physical world.',
    distractors: [
      { text: 'VR works only on smartphones, whereas AR requires a mainframe computer.', whyWrong: 'AR runs widely on smartphones and smart glasses, while VR typically uses dedicated Head-Mounted Displays (HMDs).' },
      { text: 'AR completely blocks the user’s view of the real world, whereas VR uses transparent lenses.', whyWrong: 'This is reversed: VR headsets block the physical world for immersion, while AR uses optical see-through lenses or camera pass-through.' },
      { text: 'VR cannot render 3D objects, whereas AR only renders 3D objects.', whyWrong: 'Both VR and AR render interactive real-time 3D graphics.' },
    ],
    explanation: 'Virtual Reality replaces the user’s physical surroundings with a fully computer-generated 3D environment (typically via an opaque HMD with head tracking). Augmented Reality enhances the real world in real time by superimposing computer-generated visuals, labels, or 3D models.',
    conceptSummary: 'VR replaces reality with a fully virtual 3D world; AR superimposes digital graphics onto the live physical world.',
    example: 'A flight simulator inside an Oculus/Meta Quest headset is VR; Pokémon GO or surgical AR overlays are AR.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: 'NCERT Class 11 Computer Science',
    priority: 'High',
    conceptTag: 'VR vs AR',
  });

  add(SUB1, {
    questionText: 'In Graphical User Interfaces (GUIs), the classic desktop interaction paradigm abbreviated as WIMP stands for:',
    correctText: 'Windows, Icons, Menus, and Pointer',
    distractors: [
      { text: 'Wireframe, Illumination, Mapping, and Pixels', whyWrong: 'These are 3D rendering terms, not the GUI interaction paradigm.' },
      { text: 'Widgets, Interfaces, Monitors, and Processors', whyWrong: 'WIMP specifically names the four core visual/input elements pioneered at Xerox PARC.' },
      { text: 'Workspaces, Inputs, Memory, and Peripherals', whyWrong: 'WIMP describes on-screen GUI elements and the pointing device.' },
    ],
    explanation: 'Pioneered at Xerox PARC and popularized by Macintosh and Windows, the WIMP paradigm defines interactive desktop GUIs around four core metaphors: Windows, Icons, Menus, and a Pointer controlled by a mouse or touchpad.',
    conceptSummary: 'WIMP = Windows, Icons, Menus, Pointer — the foundational interactive GUI paradigm.',
    example: 'Clicking a File Menu inside an application Window using the mouse Pointer or double-clicking a desktop Icon.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'GUI WIMP Paradigm',
  });

  add(SUB1, {
    questionText: 'Which coordinate system in the standard graphics pipeline is independent of the specific output display hardware and typically maps coordinates to the range [0, 1] × [0, 1] or [-1, 1] × [-1, 1]?',
    correctText: 'Normalized Device Coordinates (NDC)',
    distractors: [
      { text: 'Device (Screen) Coordinates', whyWrong: 'Device coordinates are hardware-dependent integer pixel locations (e.g., 0..1919 × 0..1079).' },
      { text: 'Modeling (Local) Coordinates', whyWrong: 'Modeling coordinates define each individual object in its own local space before placement in a scene.' },
      { text: 'Raster Scan-Line Coordinates', whyWrong: 'Scan-line coordinates correspond directly to physical horizontal rows on a specific display.' },
    ],
    explanation: 'Normalized Device Coordinates (NDC) map the viewing volume/window into a standardized device-independent square or cube (such as [0, 1] or [-1, 1]). This lets graphics libraries perform clipping and pipeline stages independently of any specific monitor resolution.',
    conceptSummary: 'NDC provides a device-independent normalized range before final mapping to hardware screen pixels.',
    example: 'OpenGL maps visible geometry into the NDC cube [-1, 1]^3 before the viewport transform converts it to window pixels.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Graphics Coordinate Systems',
  });

  add(SUB1, {
    questionText: 'What is the correct sequence of coordinate transformations from object creation to final pixel display in a standard 2D graphics viewing pipeline?',
    correctText: 'Modeling Coordinates -> World Coordinates -> Viewing Coordinates -> Normalized Device Coordinates -> Device Coordinates',
    distractors: [
      { text: 'Device Coordinates -> World Coordinates -> Modeling Coordinates -> Viewing Coordinates -> NDC', whyWrong: 'Device coordinates are the final output stage, not the initial stage.' },
      { text: 'World Coordinates -> Modeling Coordinates -> Device Coordinates -> Viewing Coordinates -> NDC', whyWrong: 'Objects start in Modeling Coordinates and reach Device Coordinates last.' },
      { text: 'Modeling Coordinates -> NDC -> World Coordinates -> Device Coordinates -> Viewing Coordinates', whyWrong: 'World and Viewing coordinates must precede normalization into NDC.' },
    ],
    explanation: 'Individual objects are defined in Modeling (Local) Coordinates, assembled into a scene in World Coordinates, aligned to a camera/view frame in Viewing Coordinates, normalized into device-independent NDC, and finally mapped to physical Device (Screen) Coordinates.',
    conceptSummary: 'Pipeline order: Modeling (MC) -> World (WC) -> Viewing (VC) -> Normalized Device (NDC) -> Device (DC).',
    example: 'A car wheel modeled around (0,0) is placed on the car in WC, viewed by a camera in VC, normalized in NDC, and drawn on pixels in DC.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '2D Graphics Pipeline',
  });

  add(SUB1, {
    questionText: 'Why does a standard uncompressed BMP file typically have a much larger file size than an equivalent PNG or JPEG file of the same resolution?',
    correctText: 'BMP stores raw uncompressed pixel color values directly without spatial or frequency-domain compression.',
    distractors: [
      { text: 'BMP stores both a vector description and a raster copy of every image.', whyWrong: 'BMP is purely a raster format and does not store vector paths.' },
      { text: 'BMP always requires 64 bits per pixel regardless of image content.', whyWrong: 'BMP supports 1, 4, 8, 16, 24, and 32 bpp; its large size comes from lack of compression.' },
      { text: 'BMP embeds multiple animation frames automatically.', whyWrong: 'BMP is a single-frame static image format.' },
    ],
    explanation: 'Standard Windows BMP files write pixel RGB bytes sequentially with minimal header overhead and usually no compression (only optional RLE for 4/8-bit modes), making a 1024×768 24-bit BMP roughly 2.25 MB, whereas JPEG or PNG compresses redundant data dramatically.',
    conceptSummary: 'Uncompressed BMP size ≈ (Width × Height × bpp) / 8 bytes plus a small file/DIB header.',
    example: 'A 1000×1000 24-bit BMP is ~3 MB, whereas the same solid-color graphic as PNG is under 5 KB.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'BMP Format',
  });

  add(SUB1, {
    questionText: 'In interactive graphics systems, which input device class supplies a continuous pair of (x, y) screen coordinates to the application?',
    correctText: 'Locator device (e.g., mouse, trackball, graphics tablet)',
    distractors: [
      { text: 'Stroke device', whyWrong: 'A stroke device returns a sequence/series of coordinate positions representing a path, not a single (x, y) position.' },
      { text: 'Valuator device', whyWrong: 'A valuator (e.g., slider or dial) supplies a single scalar numeric value rather than an (x, y) coordinate pair.' },
      { text: 'Choice device', whyWrong: 'A choice device (e.g., function keys or menu buttons) selects one option from a fixed set of alternatives.' },
    ],
    explanation: 'In the GKS/PHIGS logical input device classification (Hearn & Baker), a Locator returns a single coordinate position (x, y); a Stroke returns a series of coordinates; a Valuator returns a scalar; a Choice selects from options; a String returns text; and a Pick selects a displayed picture segment.',
    conceptSummary: 'Logical input classes: Locator (point), Stroke (path), String (text), Valuator (scalar), Choice (menu), Pick (object).',
    example: 'Clicking the mouse to set the center point of a circle acts as a Locator input.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Logical Input Devices',
  });

  add(SUB1, {
    questionText: 'Which logical input device in the PHIGS/GKS model is specifically used to select an already-displayed graphical object or segment on the screen?',
    correctText: 'Pick device',
    distractors: [
      { text: 'Valuator device', whyWrong: 'A valuator inputs a single continuous numeric value such as zoom level or rotation angle.' },
      { text: 'String device', whyWrong: 'A string device inputs character text (e.g., keyboard).' },
      { text: 'Stroke device', whyWrong: 'A stroke device captures a continuous sequence of coordinate points like freehand drawing.' },
    ],
    explanation: 'A Pick device identifies a specific graphical primitive or object currently displayed on screen (returning an object identifier rather than raw coordinates), classically implemented with a light pen or hit-testing a mouse click.',
    conceptSummary: 'A Pick device returns the identifier of a displayed graphical component for editing or selection.',
    example: 'Clicking a specific rectangle in a vector editor to select and delete it uses Pick functionality.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Logical Input Devices',
  });

  add(SUB1, {
    questionText: 'Which of the following is NOT an example of Scientific Visualization in computer graphics?',
    correctText: 'Sorting a flat CSV payroll ledger alphabetically in a command-line terminal',
    distractors: [
      { text: 'Color-coded airflow streamlines around an aircraft wing from CFD simulation', whyWrong: 'Computational Fluid Dynamics (CFD) visual rendering is a classic scientific visualization application.' },
      { text: '3D molecular ribbon models of protein folding', whyWrong: 'Molecular modeling visually represents complex scientific structural data.' },
      { text: 'False-color thermal satellite imagery showing ocean temperature anomalies', whyWrong: 'Mapping scalar physical measurements to color maps is core scientific visualization.' },
    ],
    explanation: 'Scientific visualization converts large numerical datasets from physics, meteorology, medicine, or biology into visual representations (contours, volume renderings, streamlines, heatmaps) to reveal patterns. Plain text sorting of payroll records is data processing, not graphical visualization.',
    conceptSummary: 'Scientific visualization transforms multi-dimensional numerical data into visual forms for insight and analysis.',
    example: 'CT/MRI 3D volume rendering and meteorological Doppler radar maps are scientific visualizations.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Low',
    conceptTag: 'Scientific Visualization',
  });

  add(SUB1, {
    questionText: 'At standard cinema animation frame rate of 24 frames per second (fps), how many individual frames are needed to produce a 2.5-minute animated sequence?',
    correctText: '3,600 frames',
    distractors: [
      { text: '1,440 frames', whyWrong: '1,440 frames corresponds to 1 minute (60 × 24), not 2.5 minutes.' },
      { text: '2,400 frames', whyWrong: '2,400 frames corresponds to 100 seconds, whereas 2.5 minutes is 150 seconds.' },
      { text: '4,500 frames', whyWrong: '4,500 frames corresponds to 30 fps for 150 seconds, not 24 fps.' },
    ],
    explanation: 'Total duration = 2.5 minutes × 60 seconds/minute = 150 seconds. At 24 frames per second, total frames = 150 × 24 = 3,600 frames.',
    conceptSummary: 'Total frames = Duration (in seconds) × Frame Rate (fps).',
    example: 'A 10-second animation at 30 fps requires 10 × 30 = 300 frames.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Animation Frame Calculation',
  });

  add(SUB1, {
    questionText: 'What does "pixel" literally stand for, and what does it represent in a raster image?',
    correctText: 'Picture Element — the smallest individually addressable unit of a raster display or digital image',
    distractors: [
      { text: 'Polygon Index Element — a triangle vertex in a 3D mesh', whyWrong: 'Pixels are 2D image grid elements, not 3D mesh vertices.' },
      { text: 'Phosphor Intensity Level — the voltage applied to a CRT cathode', whyWrong: 'Pixel is a contraction of "picture element", independent of CRT voltage.' },
      { text: 'Point Interval X-Coordinate — the horizontal spacing between scan lines', whyWrong: 'Horizontal spacing between phosphor dots is dot pitch, not pixel.' },
    ],
    explanation: 'Pixel is derived from "picture element" (also called pel). It is the smallest addressable sample in a raster image or display grid, storing intensity/color information at discrete (x, y) coordinates.',
    conceptSummary: 'A pixel (picture element) is the smallest addressable discrete unit of a raster image or screen.',
    example: 'A 1920 × 1080 Full HD display contains 2,073,600 individual pixels.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Pixel Fundamentals',
  });

  add(SUB1, {
    questionText: 'Why do graphics standards such as GKS (Graphical Kernel System), PHIGS, and OpenGL exist?',
    correctText: 'To provide hardware-independent, portable programming interfaces so graphics applications run across diverse display devices without rewriting code.',
    distractors: [
      { text: 'To force every monitor to use the exact same physical resolution and refresh rate.', whyWrong: 'Graphics standards abstract hardware differences; they do not mandate identical physical monitor specifications.' },
      { text: 'To replace the operating system kernel entirely on graphics workstations.', whyWrong: 'Despite the word "Kernel" in GKS, it is a graphics API library running on top of an OS, not an OS kernel.' },
      { text: 'To restrict graphics programming exclusively to the C++ language.', whyWrong: 'Standards like GKS, PHIGS, and OpenGL have language bindings for C, Fortran, Python, Java, and many others.' },
    ],
    explanation: 'Before graphics standards, software had to be rewritten for every vendor’s display hardware. Standards like GKS (2D), PHIGS (3D hierarchical), and OpenGL/Vulkan decouple application code from specific GPU/monitor hardware through standardized APIs and device drivers.',
    conceptSummary: 'Graphics standards (GKS, PHIGS, OpenGL, Vulkan) ensure portability and hardware independence.',
    example: 'An OpenGL application runs on NVIDIA, AMD, and Intel GPUs without changing its rendering calls.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Graphics Standards',
  });

  // =========================================================================
  // SUBCHAPTER 2: Graphic Displays: Random Scan & Raster Scan (26 Qs: Q23 - Q48)
  // =========================================================================
  const SUB2 = 'Graphic Displays: Random Scan Displays, Raster Scan Displays';

  add(SUB2, {
    questionText: 'In a Cathode Ray Tube (CRT), which component controls the intensity (brightness) of the electron beam by varying its negative voltage?',
    correctText: 'Control grid',
    distractors: [
      { text: 'Focusing anode', whyWrong: 'The focusing anode converges the electron beam into a sharp small spot on the phosphor screen, rather than modulating brightness.' },
      { text: 'Deflection yoke (magnetic coils)', whyWrong: 'The deflection coils steer the beam horizontally and vertically across the screen.' },
      { text: 'Phosphor coating', whyWrong: 'The phosphor coating emits visible light when struck by electrons; it does not regulate the beam current.' },
    ],
    explanation: 'In a CRT electron gun, the heated cathode emits electrons, and the cylindrical control grid surrounds it. Applying a higher negative voltage to the control grid repels more electrons, reducing beam current and dimming the spot; making it less negative increases brightness.',
    conceptSummary: 'CRT control grid voltage controls beam intensity (brightness); focusing anode sharpens the spot; deflection system steers it.',
    example: 'Setting the control grid to a strongly negative cutoff voltage turns the beam completely off during retrace blanking.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'CRT Architecture',
  });

  add(SUB2, {
    questionText: 'In CRT terminology, what is "persistence" of a phosphor?',
    correctText: 'The time it takes for the emitted light from the phosphor screen to decay to one-tenth (10%) of its initial intensity.',
    distractors: [
      { text: 'The total operational lifespan of a CRT monitor in hours before burnout.', whyWrong: 'Persistence is measured in milliseconds to seconds for each beam pass, not total monitor lifetime.' },
      { text: 'The time required for the electron beam to travel from the cathode to the screen.', whyWrong: 'Electron transit time is nanoseconds; persistence refers to phosphor afterglow decay.' },
      { text: 'The horizontal distance between two adjacent phosphor dots of the same color.', whyWrong: 'That distance is called dot pitch, not persistence.' },
    ],
    explanation: 'Phosphor persistence is formally defined in Hearn & Baker as the time taken for emitted light to decay to 1/10th (10%) of its initial intensity after excitation stops. Low-persistence phosphors suit animation (requiring higher refresh rates to avoid flicker); high-persistence phosphors suit static complex scenes.',
    conceptSummary: 'Persistence = decay time of phosphor luminance to 10% (1/10th) of peak intensity.',
    example: 'A low-persistence phosphor (10–60 ms) prevents motion smearing in interactive animation when refreshed at 60+ Hz.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'CRT Phosphor Persistence',
  });

  add(SUB2, {
    questionText: 'Which of the following is a fundamental characteristic of a Random-Scan (Vector/Calligraphic) display?',
    correctText: 'The electron beam is directed only to the parts of the screen where lines are to be drawn, guided by a display list (refresh display file).',
    distractors: [
      { text: 'The electron beam always sweeps every horizontal scan line from top to bottom at a constant rate.', whyWrong: 'Sweeping all horizontal scan lines top-to-bottom describes a Raster-Scan display, not a Random-Scan display.' },
      { text: 'It stores the entire screen image pixel-by-pixel in a frame buffer.', whyWrong: 'Random-scan displays store line-drawing commands in a refresh display file, not a pixel frame buffer.' },
      { text: 'It is ideal for displaying realistic shaded scenes with complex shadows and textures.', whyWrong: 'Random-scan displays draw crisp line drawings/wireframes and cannot easily render realistic filled shaded areas.' },
    ],
    explanation: 'Random-scan (also called vector, stroke-writing, or calligraphic) displays deflect the electron beam directly along the component lines of a picture stored as commands in a refresh display file. They produce very smooth lines (high resolution) but struggle with realistic shaded scenes.',
    conceptSummary: 'Random-scan displays trace picture lines directly from a display file — crisp lines, no jaggies, poor shaded realism.',
    example: 'Early CAD workstations, oscilloscopes, and classic vector arcade games like Asteroids used random-scan CRTs.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Random Scan Displays',
  });

  add(SUB2, {
    questionText: 'In a Random-Scan display, what happens to the refresh rate if the number of lines in the displayed scene increases significantly?',
    correctText: 'The refresh rate decreases (time per refresh cycle increases), potentially causing visible flicker if too many lines are drawn.',
    distractors: [
      { text: 'The refresh rate remains strictly fixed at 60 Hz regardless of scene complexity.', whyWrong: 'Constant refresh rate independent of scene complexity is a property of Raster-Scan displays, not Random-Scan displays.' },
      { text: 'The refresh rate automatically doubles to compensate for extra lines.', whyWrong: 'Drawing more vectors takes more beam travel time, which lowers rather than raises the refresh rate.' },
      { text: 'The display switches automatically from vector mode to interlaced raster mode.', whyWrong: 'Random-scan hardware does not convert to interlaced raster scanning when overloaded.' },
    ],
    explanation: 'Because a random-scan CRT traces each line in the display file sequentially during every refresh cycle, adding more lines lengthens each cycle. Typically designed to draw 30–60 times per second, exceeding ~100,000 short lines causes the refresh rate to drop and the image to flicker.',
    conceptSummary: 'Random-scan refresh rate depends on scene line count; raster-scan refresh rate is constant.',
    example: 'A wireframe with 500 lines refreshes effortlessly at 60 Hz, whereas 150,000 lines slows the vector cycle below flicker fusion threshold.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Random vs Raster Scan',
  });

  add(SUB2, {
    questionText: 'In a Raster-Scan display, the return of the electron beam from the right end of one scan line to the left start of the next scan line (with the beam turned off) is called:',
    correctText: 'Horizontal retrace',
    distractors: [
      { text: 'Vertical retrace', whyWrong: 'Vertical retrace returns the beam from the bottom-right corner back to the top-left corner at the end of a full frame/field.' },
      { text: 'Interlaced sweep', whyWrong: 'Interlacing refers to scanning odd and even lines in two alternate passes, not the return sweep of a single line.' },
      { text: 'Beam penetration', whyWrong: 'Beam penetration is a CRT color generation method using layered phosphors.' },
    ],
    explanation: 'During raster scanning, after tracing one horizontal scan line from left to right, the beam intensity is blanked (turned off) and rapidly deflected back to the left edge of the next scan line — this is called horizontal retrace.',
    conceptSummary: 'Horizontal retrace = right-to-left return after each scan line; Vertical retrace = bottom-right to top-left return after each frame.',
    example: 'On a 480-line progressive display, there are ~480 horizontal retraces for every 1 vertical retrace.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Horizontal and Vertical Retrace',
  });

  add(SUB2, {
    questionText: 'At the end of scanning an entire frame on a raster-scan CRT, the return of the electron beam from the bottom-right corner to the top-left corner is called:',
    correctText: 'Vertical retrace',
    distractors: [
      { text: 'Horizontal retrace', whyWrong: 'Horizontal retrace occurs at the end of each individual scan line.' },
      { text: 'Scan conversion', whyWrong: 'Scan conversion is the algorithmic process of converting geometric primitives into pixel positions.' },
      { text: 'Raster blanking pitch', whyWrong: 'This is not a standard CRT scanning term.' },
    ],
    explanation: 'Once the electron beam finishes the bottom scan line of a frame (or field), it is blanked and deflected from the bottom-right back to the top-left to begin the next refresh cycle — known as vertical retrace (typically taking ~1–2 ms).',
    conceptSummary: 'Vertical retrace returns the beam from bottom-right to top-left at the end of every frame/field; buffer swaps occur during this blanking interval.',
    example: 'V-Sync waits for the vertical retrace interval (VBLANK) before swapping front and back frame buffers to prevent screen tearing.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Horizontal and Vertical Retrace',
  });

  add(SUB2, {
    questionText: 'What is the primary purpose of Interlaced scanning in raster-scan displays (such as traditional NTSC/PAL television)?',
    correctText: 'To display a full frame in two alternating passes (odd and even scan lines), doubling the perceived refresh rate and reducing flicker without doubling video bandwidth.',
    distractors: [
      { text: 'To double the number of physical pixels on the monitor screen.', whyWrong: 'Interlacing does not increase the physical pixel count; it changes the order in which existing scan lines are refreshed.' },
      { text: 'To eliminate the need for a frame buffer completely.', whyWrong: 'Raster displays still rely on a frame buffer or video signal; interlacing only alters scan-line traversal.' },
      { text: 'To enable beam-penetration color generation on monochrome tubes.', whyWrong: 'Interlacing is a scanning timing technique unrelated to beam-penetration phosphors.' },
    ],
    explanation: 'Interlacing divides each frame into two fields: the first pass scans all odd-numbered scan lines (1, 3, 5, ...) and the second pass scans all even-numbered scan lines (2, 4, 6, ...). At 30 full frames/sec, the screen is swept top-to-bottom 60 times/sec (60 fields/sec), reducing perceived flicker while keeping bandwidth low.',
    conceptSummary: 'Interlacing scans odd lines then even lines in two passes (fields), halving flicker perception at a given frame rate.',
    example: '1080i video refreshes 60 half-frame fields per second (30 complete frames per second).',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Interlaced vs Progressive Scan',
  });

  add(SUB2, {
    questionText: 'Which color CRT method uses a single electron gun and two layers of phosphor (typically red on the outside and green on the inside) to produce only four colors?',
    correctText: 'Beam-penetration method',
    distractors: [
      { text: 'Shadow-mask method', whyWrong: 'Shadow-mask CRTs use three electron guns (R, G, B) and a perforated metal mask to produce millions of colors.' },
      { text: 'Active-matrix TFT method', whyWrong: 'Active-matrix TFT is a flat-panel LCD technology, not a CRT electron-beam method.' },
      { text: 'Direct View Storage Tube (DVST) method', whyWrong: 'DVST stores charge patterns on a storage grid and is typically monochrome (green), not a 4-color beam-penetration display.' },
    ],
    explanation: 'The beam-penetration CRT coats the screen with two phosphor layers (outer red, inner green). Slow electrons excite only the outer red layer; fast electrons penetrate to the inner green layer; intermediate beam speeds produce combinations (orange and yellow). It yields only 4 colors and is used in random-scan monitors.',
    conceptSummary: 'Beam-penetration CRT: 1 electron gun + 2 phosphor layers (red/green) -> 4 colors (red, orange, yellow, green); used in random-scan.',
    example: 'Varying the beam acceleration voltage selects red (low), orange/yellow (medium), or green (high) on a vector monitor.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Beam-Penetration CRT',
  });

  add(SUB2, {
    questionText: 'In a Shadow-Mask color CRT, how many electron guns are used and what is the role of the shadow mask?',
    correctText: 'Three electron guns (Red, Green, Blue); the perforated shadow mask aligns each beam so it strikes only its matching color phosphor dot in every triad.',
    distractors: [
      { text: 'One electron gun; the shadow mask splits the single beam into three wavelengths using a prism.', whyWrong: 'A shadow-mask CRT uses three separate electron guns, not a prism.' },
      { text: 'Two electron guns; the shadow mask slows down electrons to switch between red and green layers.', whyWrong: 'Slowing electrons between red and green layers describes beam-penetration, not shadow-mask.' },
      { text: 'Four electron guns (C, M, Y, K); the shadow mask filters out ambient room light.', whyWrong: 'CRTs are additive RGB light-emitting displays with 3 guns, not subtractive CMYK.' },
    ],
    explanation: 'A shadow-mask CRT contains three electron guns (one each for Red, Green, and Blue) and phosphor dot triads (or stripes) on the screen. Just behind the phosphor screen sits a metal plate with tiny holes (shadow mask) positioned so the three beams converge through each hole and strike only their corresponding R, G, or B phosphor dots.',
    conceptSummary: 'Shadow-mask CRT: 3 RGB electron guns + perforated metal mask + RGB phosphor triads -> wide true-color gamut in raster displays.',
    example: 'Varying the intensities of the R, G, and B beams through each shadow-mask hole produces up to 16.7 million perceived colors.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Shadow-Mask CRT',
  });

  add(SUB2, {
    questionText: 'Compare Shadow-Mask CRTs and Beam-Penetration CRTs: which statement is TRUE?',
    correctText: 'Shadow-mask CRTs produce a much wider range of colors and are used in raster-scan systems, whereas beam-penetration CRTs produce only 4 colors and are used in random-scan systems.',
    distractors: [
      { text: 'Beam-penetration CRTs produce millions of colors, whereas shadow-mask CRTs are limited to 4 colors.', whyWrong: 'This reverses the two technologies.' },
      { text: 'Shadow-mask CRTs are cheaper and simpler because they require only one electron gun.', whyWrong: 'Shadow-mask CRTs require 3 guns and precise convergence calibration, making them more complex than 1-gun beam-penetration CRTs.' },
      { text: 'Beam-penetration CRTs are used in modern TV sets, whereas shadow-mask CRTs are used exclusively in oscilloscopes.', whyWrong: 'Color TV sets used shadow-mask CRTs; random-scan CAD/vector monitors used beam-penetration CRTs.' },
    ],
    explanation: 'Shadow-mask CRTs combine three independent RGB guns to generate full-color imagery for raster displays (TVs, monitors). Beam-penetration CRTs vary acceleration voltage of one gun across two phosphor layers, giving only 4 colors (red, orange, yellow, green) suitable for random-scan line drawings.',
    conceptSummary: 'Shadow-mask = 3 guns, full color, raster-scan. Beam-penetration = 1 gun, 4 colors, random-scan.',
    example: 'Color television receivers used shadow-mask CRTs, while early vector air-traffic displays used beam-penetration CRTs.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Shadow-Mask vs Beam-Penetration',
  });

  add(SUB2, {
    questionText: 'What is the main advantage and main disadvantage of a Direct View Storage Tube (DVST)?',
    correctText: 'Advantage: Complex pictures are displayed without flicker and without refreshing. Disadvantage: Individual parts of the picture cannot be selectively erased — the entire screen must be erased and redrawn.',
    distractors: [
      { text: 'Advantage: Supports 16.7 million colors. Disadvantage: Requires a 120 Hz refresh rate.', whyWrong: 'DVSTs generally do not display full color and do not require refreshing at all.' },
      { text: 'Advantage: Ideal for high-speed 3D animation. Disadvantage: Cannot draw straight lines.', whyWrong: 'Because DVST requires full-screen erasure to modify anything, it is unsuitable for animation.' },
      { text: 'Advantage: Zero power consumption. Disadvantage: Works only with raster frame buffers.', whyWrong: 'DVST is a CRT variant using primary and flood electron guns, not a zero-power raster buffer.' },
    ],
    explanation: 'A DVST stores the picture pattern as a positive charge distribution on a fine-wire storage grid behind the phosphor screen, continuously illuminated by a slow flood gun. Thus complex scenes never flicker and need no refresh memory, but modifying even one line requires erasing the whole screen (causing a visible flash), making animation impractical.',
    conceptSummary: 'DVST: No refresh/flicker via storage grid + flood gun, but no selective erase and unsuitable for animation or color.',
    example: 'Tektronix 4010 graphics terminals used DVSTs to render dense static engineering plots cleanly.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Direct View Storage Tube',
  });

  add(SUB2, {
    questionText: 'Which of the following flat-panel display technologies is classified as a NON-EMISSIVE display?',
    correctText: 'LCD (Liquid Crystal Display)',
    distractors: [
      { text: 'OLED (Organic Light-Emitting Diode)', whyWrong: 'OLED pixels emit their own light directly when current passes through organic electroluminescent layers (emissive).' },
      { text: 'Plasma Display Panel (PDP)', whyWrong: 'Plasma panels ionize neon-xenon gas cells to emit UV light that excites phosphors (emissive).' },
      { text: 'LED (Light-Emitting Diode) display matrix', whyWrong: 'Direct LED displays generate light directly from semiconductor diodes (emissive).' },
    ],
    explanation: 'Emissive displays (CRTs, Plasma, LED, OLED, Thin-Film Electroluminescent) convert electrical energy directly into light. Non-emissive displays (such as LCDs) use optical effects (polarizing light via nematic liquid crystals) to modulate light from an external source or backlight.',
    conceptSummary: 'Emissive displays generate light (Plasma, LED, OLED, CRT); Non-emissive displays modulate light (LCD).',
    example: 'An LCD laptop screen requires a white LED backlight behind its polarizing filters and liquid-crystal layer.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Emissive vs Non-Emissive Displays',
  });

  add(SUB2, {
    questionText: 'Why do OLED displays achieve virtually infinite contrast ratios ("true black") compared to traditional backlit LCD displays?',
    correctText: 'Each OLED pixel is self-emissive and can be turned completely off independently, whereas an LCD relies on a backlight that leaks slightly even through closed liquid crystals.',
    distractors: [
      { text: 'OLED displays use a shadow mask that blocks ambient sunlight completely.', whyWrong: 'Shadow masks belong to CRTs, not OLED flat-panel displays.' },
      { text: 'OLED displays operate at a lower resolution, making dark gaps between pixels larger.', whyWrong: 'OLEDs achieve very high PPI resolutions (e.g., 400–500+ PPI on smartphones); true black comes from per-pixel emission control.' },
      { text: 'LCD displays cannot display the color black because they lack a blue subpixel.', whyWrong: 'LCDs have R, G, and B subpixels; their blacks appear dark gray only due to slight backlight bleed.' },
    ],
    explanation: 'In an OLED panel, every subpixel emits its own light when voltage is applied and emits zero light when switched off, yielding true black and ultra-high contrast. Traditional LCDs illuminate a constant backlight behind liquid crystal shutters, allowing small amounts of light leakage on black pixels.',
    conceptSummary: 'OLED pixels are individually self-emissive (zero light = true black); backlit LCDs suffer minor backlight bleed.',
    example: 'Displaying white text on a pure black background on an OLED smartphone saves battery because black pixels draw no emission current.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'OLED vs LCD',
  });

  add(SUB2, {
    questionText: 'What is the "Aspect Ratio" of a display monitor with a resolution of 1920 × 1080 (assuming square pixels)?',
    correctText: '16:9',
    distractors: [
      { text: '4:3', whyWrong: '4:3 corresponds to resolutions like 640×480, 800×600, or 1024×768 (1920/1080 = 1.778 ≠ 1.333).' },
      { text: '16:10', whyWrong: '16:10 corresponds to 1920×1200 or 1280×800, not 1920×1080.' },
      { text: '3:2', whyWrong: '3:2 corresponds to resolutions like 2160×1440 (ratio 1.5), not 1920×1080 (1.778).' },
    ],
    explanation: 'Aspect ratio is the ratio of horizontal width (number of pixel columns) to vertical height (number of pixel rows) for square pixels. Dividing both 1920 and 1080 by their GCD (120) gives 1920/120 : 1080/120 = 16:9.',
    conceptSummary: 'Aspect ratio = Width : Height (in lowest terms). 1920:1080 = 16:9; 1024:768 = 4:3.',
    example: 'A 1280 × 720 HD display also reduces by GCD 80 to 16:9.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Aspect Ratio',
  });

  add(SUB2, {
    questionText: 'A display has a resolution of 1024 × 768 pixels. What is its aspect ratio (width : height) assuming square pixels?',
    correctText: '4:3',
    distractors: [
      { text: '16:9', whyWrong: '16:9 equals 1.778, whereas 1024 / 768 = 1.333.' },
      { text: '5:4', whyWrong: '5:4 corresponds to 1280 × 1024 (1.25), not 1024 × 768 (1.333).' },
      { text: '3:4', whyWrong: 'Aspect ratio is conventionally stated as Width : Height (horizontal to vertical), so 1024:768 is 4:3, not 3:4.' },
    ],
    explanation: 'The GCD of 1024 and 768 is 256. Dividing both by 256 gives 1024/256 = 4 and 768/256 = 3, yielding the classic XGA 4:3 aspect ratio.',
    conceptSummary: 'Aspect ratio (W:H) for 1024×768 = 4:3; for 1280×1024 = 5:4; for 1920×1080 = 16:9.',
    example: 'Drawing a 100×100 pixel square on a non-square-pixel display without aspect correction would appear stretched into a rectangle.',
    difficulty: 'Easy',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Aspect Ratio',
  });

  add(SUB2, {
    questionText: 'What is the minimum refresh rate generally required on a standard CRT raster display to avoid visible flicker to the human eye?',
    correctText: '60 Hz (60 frames per second)',
    distractors: [
      { text: '15 Hz', whyWrong: 'At 15 Hz the phosphor fades noticeably between refreshes, causing severe flicker.' },
      { text: '24 Hz', whyWrong: '24 fps is cinema film projection (where shutters flash each frame 2–3 times to reach 48–72 Hz), too slow for raw CRT refresh without flicker.' },
      { text: '10 Hz', whyWrong: '10 Hz is far below the human critical flicker fusion threshold (~50–60 Hz).' },
    ],
    explanation: 'Because of human visual persistence (critical flicker fusion frequency), refreshing a CRT screen at 60 Hz or higher (commonly 60–80 Hz) ensures each phosphor spot is re-excited before its intensity noticeably decays, eliminating visible flicker.',
    conceptSummary: 'Refresh rates of 60–80 Hz exceed human flicker fusion frequency and prevent CRT screen flicker.',
    example: 'Setting a CRT monitor to 75 Hz reduces eye strain compared to 50 Hz.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Refresh Rate and Flicker',
  });

  add(SUB2, {
    questionText: 'In an Active-Matrix LCD (TFT-LCD), what component is placed at each pixel location to maintain pixel voltage cleanly and eliminate crosstalk?',
    correctText: 'A Thin-Film Transistor (TFT) and storage capacitor',
    distractors: [
      { text: 'A miniature electron gun and shadow mask', whyWrong: 'Electron guns and shadow masks exist only in CRTs, not LCD panels.' },
      { text: 'A pressurized neon-xenon gas discharge chamber', whyWrong: 'Gas discharge cells are used in Plasma Display Panels (PDPs), not LCDs.' },
      { text: 'A magnetic deflection coil', whyWrong: 'Magnetic deflection coils steer CRT electron beams and are absent in flat panels.' },
    ],
    explanation: 'Unlike passive-matrix LCDs (which suffer from slow response and crosstalk along row/column grids), active-matrix LCDs place a dedicated Thin-Film Transistor (TFT) switch at every subpixel to hold its charge state precisely between refreshes, enabling sharp, fast video.',
    conceptSummary: 'Active-matrix LCDs place a Thin-Film Transistor (TFT) at each subpixel for crisp contrast and fast switching.',
    example: 'Modern IPS, VA, and TN LCD monitors are all active-matrix TFT-LCD technologies.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Active-Matrix TFT LCD',
  });

  add(SUB2, {
    questionText: 'How does a Plasma Display Panel (PDP) produce visible color light?',
    correctText: 'Applying voltage across neon-xenon gas cells creates plasma that emits ultraviolet (UV) photons, which strike R, G, and B phosphor coatings to produce visible light.',
    distractors: [
      { text: 'A single cathode ray sweeps across a liquid crystal matrix.', whyWrong: 'Plasma displays have no cathode ray gun and no liquid crystals.' },
      { text: 'Organic carbon polymers emit visible light directly without any gas or phosphors.', whyWrong: 'That describes OLED displays, not plasma panels.' },
      { text: 'White LED backlights shine through rotating color wheels.', whyWrong: 'Rotating color wheels are used in single-chip DLP projectors, not plasma displays.' },
    ],
    explanation: 'Each subpixel in a plasma panel is a tiny sealed cell filled with inert gas (neon/xenon). Electrical discharge ionizes the gas into plasma, releasing UV radiation that excites red, green, or blue phosphor coatings inside the cell — just like tiny fluorescent lamps.',
    conceptSummary: 'Plasma panels ionize neon-xenon gas -> UV photons -> excite R/G/B phosphors to emit visible light.',
    example: 'Large-screen plasma TVs were prized for wide viewing angles and fast response before OLED replaced them.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Plasma Display Panel',
  });

  add(SUB2, {
    questionText: 'In CRT display specifications, what does "resolution" technically denote according to Hearn & Baker?',
    correctText: 'The maximum number of distinguishable points (pixels or lines) that can be plotted without overlap per unit length (or across the screen width and height).',
    distractors: [
      { text: 'The total number of distinct colors a monitor can display simultaneously.', whyWrong: 'The number of simultaneous colors is determined by color depth (bits per pixel), not spatial resolution.' },
      { text: 'The number of times per second the entire screen is redrawn.', whyWrong: 'That is the refresh rate (in Hz), not resolution.' },
      { text: 'The physical diagonal measurement of the monitor glass in inches.', whyWrong: 'Screen size is physical diagonal length; resolution measures addressable/distinguishable pixel density.' },
    ],
    explanation: 'Resolution is formally the maximum number of points that can be displayed without overlap on a CRT (often expressed as pixels per inch or total horizontal × vertical addressable pixels such as 1920 × 1080). It depends on phosphor type, intensity, and focusing/deflection precision.',
    conceptSummary: 'Resolution measures the maximum number of non-overlapping distinguishable points/pixels on a display.',
    example: 'A 4K UHD monitor has a spatial resolution of 3840 × 2160 pixels.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Display Resolution',
  });

  add(SUB2, {
    questionText: 'What is "dot pitch" on a color CRT or flat-panel monitor, and how does a smaller dot pitch affect image quality?',
    correctText: 'Dot pitch is the center-to-center distance between adjacent phosphor dots (or pixels) of the same color; a smaller dot pitch yields a sharper image.',
    distractors: [
      { text: 'Dot pitch is the angle of the CRT deflection coils; a larger dot pitch yields a sharper image.', whyWrong: 'Dot pitch is a linear spatial distance (typically 0.22–0.28 mm), not an angle, and smaller is sharper.' },
      { text: 'Dot pitch is the refresh frequency of the electron gun; a larger dot pitch reduces flicker.', whyWrong: 'Refresh frequency is measured in Hz; dot pitch is measured in millimeters.' },
      { text: 'Dot pitch is the thickness of the glass faceplate; a thicker faceplate increases brightness.', whyWrong: 'Dot pitch measures pixel/phosphor spacing, not glass thickness.' },
    ],
    explanation: 'Dot pitch (typically ~0.24 mm to 0.28 mm on quality CRTs) is the physical distance between neighboring phosphor dots of the same color (e.g., red-to-red). Smaller dot pitch packs more dots per inch, producing sharper text and finer image detail.',
    conceptSummary: 'Dot pitch = distance between same-color dots (in mm); smaller dot pitch = higher sharpness.',
    example: 'A monitor with 0.24 mm dot pitch renders crisper fine lines than one with 0.31 mm dot pitch.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Dot Pitch',
  });

  add(SUB2, {
    questionText: 'Which type of deflection system is typically used in large-screen television and computer CRT monitors because it allows wider deflection angles and shorter tube lengths?',
    correctText: 'Magnetic deflection (external deflection yoke coils mounted around the CRT neck)',
    distractors: [
      { text: 'Electrostatic deflection (internal metal plates)', whyWrong: 'Electrostatic deflection plates are used in small fast oscilloscopes, where deflection angles are narrow and tubes are long.' },
      { text: 'Optical mirror deflection', whyWrong: 'CRTs steer charged electrons with electric or magnetic fields, not optical mirrors.' },
      { text: 'Acoustic wave deflection', whyWrong: 'Acoustic waves do not deflect electron beams in vacuum CRTs.' },
    ],
    explanation: 'Most computer monitors and TV CRTs use magnetic deflection coils (two orthogonal pairs for horizontal and vertical deflection) mounted around the outside of the CRT neck. Magnetic deflection achieves much wider beam deflection angles, keeping tubes shorter, whereas electrostatic plates are used in fast oscilloscopes.',
    conceptSummary: 'Magnetic deflection coils = wide angle, shorter CRT (TVs/monitors); Electrostatic plates = faster, narrower angle (oscilloscopes).',
    example: 'Two pairs of copper coils wrapped around the neck of a CRT television form the magnetic deflection yoke.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'CRT Deflection Systems',
  });

  add(SUB2, {
    questionText: 'Why do diagonal lines appear jagged ("staircase effect") on a Raster-Scan display but appear completely smooth on a Random-Scan display?',
    correctText: 'Raster displays approximate continuous lines onto a discrete fixed grid of pixels, whereas random-scan displays steer the beam continuously from endpoint to endpoint.',
    distractors: [
      { text: 'Random-scan displays always run at 8K pixel resolution.', whyWrong: 'Random-scan displays are not grid-based pixel displays at all; they draw continuous vector strokes.' },
      { text: 'Raster displays cannot draw lines with slopes other than 0° or 90°.', whyWrong: 'Raster displays draw lines at any slope, but sampling onto integer pixel coordinates introduces staircasing (aliasing).' },
      { text: 'Random-scan displays use LCD panels that physically rotate pixels to match line slopes.', whyWrong: 'Random-scan displays are CRT vector systems, not rotating LCD panels.' },
    ],
    explanation: 'A raster display can illuminate only discrete pixel positions arranged in rows and columns, causing diagonal lines to exhibit staircasing (spatial aliasing). A random-scan CRT smoothly deflects the analog electron beam straight between endpoints, producing crisp continuous lines.',
    conceptSummary: 'Raster displays suffer discrete-grid aliasing (jaggies); random-scan displays draw smooth continuous vector strokes.',
    example: 'A 30° line on a low-resolution raster screen steps up one row every ~1.73 pixels, creating visible steps unless anti-aliased.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Raster vs Random Scan Lines',
  });

  add(SUB2, {
    questionText: 'Which of the following correctly compares the memory structures used by Raster-Scan and Random-Scan displays?',
    correctText: 'Raster-scan displays use a Frame Buffer storing pixel intensity values; Random-scan displays use a Refresh Display File (Display List) storing line-drawing commands.',
    distractors: [
      { text: 'Raster-scan displays use a Display List; Random-scan displays use a Frame Buffer.', whyWrong: 'This reverses the two memory structures.' },
      { text: 'Both Raster-scan and Random-scan displays store only ASCII text characters in memory.', whyWrong: 'Graphics displays store pixel color arrays (raster) or vector drawing commands (random-scan), not just ASCII text.' },
      { text: 'Neither display type requires dedicated refresh memory.', whyWrong: 'Both CRT display architectures require continuous refreshing from memory (except DVST).' },
    ],
    explanation: 'A raster-scan system continuously reads pixel color/intensity values from a frame buffer (refresh buffer). A random-scan system repeatedly executes a sequence of geometric line-drawing commands stored in a refresh display file (display buffer / display list).',
    conceptSummary: 'Raster-scan -> Frame Buffer (pixels); Random-scan -> Refresh Display File (vector commands).',
    example: 'To draw a triangle, a display file stores 3 `DRAW_LINE` commands (~24 bytes), while a frame buffer stores the full screen pixel array.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Display Memory Architectures',
  });

  add(SUB2, {
    questionText: 'In a CRT electron gun, what is the role of the "Aquadag" (graphite) coating on the inside of the funnel-shaped glass envelope?',
    correctText: 'It serves as an accelerating anode and collects secondary electrons emitted from the phosphor screen to complete the electrical circuit.',
    distractors: [
      { text: 'It emits red, green, and blue visible light when struck by electrons.', whyWrong: 'The phosphor coating on the front faceplate emits visible light, not the graphite funnel coating.' },
      { text: 'It acts as a liquid crystal polarizer to reduce glare.', whyWrong: 'Liquid crystal polarizers belong to LCD panels, not CRTs.' },
      { text: 'It lowers the vacuum pressure inside the tube during operation.', whyWrong: 'Vacuum is created during manufacturing and maintained by a getter; Aquadag is a conductive coating.' },
    ],
    explanation: 'The conductive graphite coating (Aquadag) inside the CRT glass cone connects to the high-voltage accelerating anode. It accelerates electrons toward the screen and absorbs secondary electrons rebounding from the phosphor, preventing charge buildup on the faceplate.',
    conceptSummary: 'Aquadag conductive coating accelerates electrons and drains secondary electrons from the phosphor faceplate.',
    example: 'Without Aquadag return paths, negative charge would accumulate on the phosphor screen and repel incoming electrons.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Low',
    conceptTag: 'CRT Aquadag Coating',
  });

  add(SUB2, {
    questionText: 'An interlaced raster monitor operates at 30 full frames per second with 525 total scan lines per frame. How many fields per second does it sweep, and approximately how many scan lines are traced in each field?',
    correctText: '60 fields per second, with 262.5 scan lines per field',
    distractors: [
      { text: '30 fields per second, with 525 scan lines per field', whyWrong: '30 passes of 525 lines would be progressive scanning (30p), not interlaced scanning.' },
      { text: '60 fields per second, with 525 scan lines per field', whyWrong: '60 passes of all 525 lines would be 60 full frames per second (60p), doubling the frame rate.' },
      { text: '15 fields per second, with 1050 scan lines per field', whyWrong: 'Interlacing splits a frame into two half-fields at double the field rate, not half.' },
    ],
    explanation: 'In 2:1 interlacing (such as standard NTSC 525-line video), each frame is divided into two fields (odd and even). Therefore, 30 frames/sec produces 30 × 2 = 60 fields/sec, and each field contains 525 / 2 = 262.5 scan lines (the half-line offset naturally interleaves the two fields).',
    conceptSummary: '2:1 Interlacing: Field rate = 2 × Frame rate; Lines per field = Total lines / 2.',
    example: 'NTSC broadcasts 525 lines at ~29.97 fps as ~59.94 fields/sec of 262.5 lines each.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Interlacing Numerical',
  });

  add(SUB2, {
    questionText: 'Which of the following is TRUE about a "Progressive Scan" display (e.g., 1080p) compared to an "Interlaced Scan" display (e.g., 1080i)?',
    correctText: 'Progressive scan draws every scan line sequentially from top to bottom in a single pass per frame, avoiding interlace combing artifacts on fast motion.',
    distractors: [
      { text: 'Progressive scan draws only odd scan lines and skips even lines permanently.', whyWrong: 'Progressive scan draws ALL scan lines (1, 2, 3, ..., N) on every single frame.' },
      { text: 'Progressive scan requires half the video bandwidth of interlaced scan at the same frame rate.', whyWrong: 'At the same refresh frequency (e.g., 60p vs 60i), progressive transmits twice as many lines per second and requires more bandwidth.' },
      { text: 'Progressive scan only works on CRT displays and cannot be used on LCD or OLED monitors.', whyWrong: 'Modern LCD and OLED monitors are inherently progressive-scan displays.' },
    ],
    explanation: 'Progressive scan refreshes all scan lines in numerical sequence (1, 2, 3, ..., 1080) in every refresh cycle. Because all lines represent the same instant in time, fast-moving objects remain crisp without the horizontal "combing" artifacts seen in interlaced video.',
    conceptSummary: 'Progressive scan renders all lines sequentially per frame — sharper motion and no combing artifacts.',
    example: 'Computer monitors and 1080p/4K streaming videos use progressive scan for crisp text and smooth motion.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: 'Progressive vs Interlaced',
  });

  // =========================================================================
  // SUBCHAPTER 3: Frame Buffer and Video Controller (24 Qs: Q49 - Q72)
  // =========================================================================
  const SUB3 = 'Frame Buffer and Video Controller';

  add(SUB3, {
    questionText: 'What is the minimum Frame Buffer size (in KB, where 1 KB = 1024 bytes) required for a raster display with resolution 640 × 480 and a color depth of 8 bits per pixel?',
    correctText: '300 KB',
    distractors: [
      { text: '600 KB', whyWrong: '600 KB would correspond to 16 bits per pixel (2 bytes/pixel), not 8 bits per pixel.' },
      { text: '150 KB', whyWrong: '150 KB would correspond to 4 bits per pixel (16 colors), not 8 bits per pixel.' },
      { text: '2,400 KB', whyWrong: '2,400 KB forgets to divide total bits (2,457,600) by 8 bits per byte.' },
    ],
    explanation: 'Total pixels = 640 × 480 = 307,200 pixels. At 8 bits (1 byte) per pixel, memory required = 307,200 bytes. Converting to KB: 307,200 / 1024 = 300 KB.',
    conceptSummary: 'Frame Buffer Size (bytes) = (Width × Height × bpp) / 8; divide by 1024 for KB and by 1024² for MB.',
    example: 'Classic VGA 640×480 at 256 colors (8 bpp) needed 300 KB of video RAM (fitting inside a 512 KB card).',
    difficulty: 'Easy',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Frame Buffer Size Numerical',
  });

  add(SUB3, {
    questionText: 'Calculate the Frame Buffer size (in MB, where 1 MB = 1024 × 1024 bytes) required for a 1024 × 768 display supporting 24-bit True Color.',
    correctText: '2.25 MB',
    distractors: [
      { text: '0.75 MB', whyWrong: '0.75 MB is for 8 bits per pixel (1 byte/pixel), not 24-bit True Color (3 bytes/pixel).' },
      { text: '1.50 MB', whyWrong: '1.50 MB corresponds to 16 bits per pixel (2 bytes/pixel).' },
      { text: '3.00 MB', whyWrong: '3.00 MB corresponds to 32 bits per pixel (4 bytes/pixel) at 1024 × 768.' },
    ],
    explanation: '24 bits per pixel = 3 bytes per pixel. Total bytes = 1024 × 768 × 3 = 2,359,296 bytes. Dividing by 1024 × 1024 (1,048,576) gives (1024 × 768 × 3) / (1024 × 1024) = (768 × 3) / 1024 = 2304 / 1024 = 2.25 MB.',
    conceptSummary: 'At 24 bpp (3 bytes/pixel), 1024×768 requires (768 × 3) / 1024 = 2.25 MB.',
    example: 'With double buffering at 1024×768 True Color, total VRAM needed is 2 × 2.25 MB = 4.5 MB.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Frame Buffer Size Numerical',
  });

  add(SUB3, {
    questionText: 'How much frame buffer memory (in KB, 1 KB = 1024 bytes) is required to store a 1280 × 1024 raster image with 16 bits per pixel (High Color)?',
    correctText: '2,560 KB (2.5 MB)',
    distractors: [
      { text: '1,280 KB (1.25 MB)', whyWrong: '1,280 KB corresponds to 8 bits per pixel (1 byte/pixel), not 16 bits per pixel.' },
      { text: '3,840 KB (3.75 MB)', whyWrong: '3,840 KB corresponds to 24 bits per pixel (3 bytes/pixel).' },
      { text: '5,120 KB (5.0 MB)', whyWrong: '5,120 KB corresponds to 32 bits per pixel (4 bytes/pixel).' },
    ],
    explanation: '16 bits per pixel = 2 bytes per pixel. Total bytes = 1280 × 1024 × 2. Dividing by 1024 bytes/KB gives 1280 × 2 = 2,560 KB. Dividing by 1024 KB/MB gives 2.5 MB.',
    conceptSummary: 'Notice the shortcut when height = 1024: Size in KB = Width × (bpp / 8). Here 1280 × 2 = 2,560 KB.',
    example: '1280×1024 at 16 bpp uses 2,560 KB = 2.5 MB of frame buffer memory.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Frame Buffer Size Numerical',
  });

  add(SUB3, {
    questionText: 'A raster system has a resolution of 512 × 512 pixels and 12 bit planes per pixel. What is the exact size of its frame buffer in KB (1 KB = 1024 bytes)?',
    correctText: '384 KB',
    distractors: [
      { text: '256 KB', whyWrong: '256 KB corresponds to 8 bit planes (1 byte/pixel) at 512 × 512.' },
      { text: '512 KB', whyWrong: '512 KB corresponds to 16 bit planes (2 bytes/pixel) at 512 × 512.' },
      { text: '768 KB', whyWrong: '768 KB corresponds to 24 bit planes (3 bytes/pixel) at 512 × 512.' },
    ],
    explanation: 'Total bits = 512 × 512 × 12 = 3,145,728 bits. In bytes: 3,145,728 / 8 = 393,216 bytes. In KB: 393,216 / 1024 = 384 KB (equivalently, 512 × 512 / 1024 = 256 K pixels × 1.5 bytes/pixel = 384 KB).',
    conceptSummary: 'Bit planes equal bits per pixel: 12 bit planes = 1.5 bytes per pixel.',
    example: '512×512 with 12 bit planes stores 2¹² = 4,096 colors in 384 KB.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Frame Buffer Size Numerical',
  });

  add(SUB3, {
    questionText: 'A 1920 × 1080 Full HD frame buffer uses 32 bits per pixel (RGBA). What is its exact size in bytes?',
    correctText: '8,294,400 bytes',
    distractors: [
      { text: '6,220,800 bytes', whyWrong: '6,220,800 bytes is for 24 bits per pixel (3 bytes/pixel), not 32 bpp (4 bytes/pixel).' },
      { text: '2,073,600 bytes', whyWrong: '2,073,600 is the total number of pixels (1 byte/pixel = 8 bpp), not 32 bpp.' },
      { text: '4,147,200 bytes', whyWrong: '4,147,200 bytes corresponds to 16 bits per pixel (2 bytes/pixel).' },
    ],
    explanation: 'Total pixels = 1920 × 1080 = 2,073,600 pixels. At 32 bits per pixel (4 bytes per pixel for R, G, B, Alpha), total size = 2,073,600 × 4 = 8,294,400 bytes (= 8,100 KB ≈ 7.91 MB).',
    conceptSummary: '1920 × 1080 × 4 bytes = 8,294,400 bytes (~7.91 MB per single 32-bit Full HD buffer).',
    example: 'Triple-buffered 1080p 32-bit color requires 3 × 8,294,400 ≈ 23.73 MB of GPU memory.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Frame Buffer Size Numerical',
  });

  add(SUB3, {
    questionText: 'A graphics card allocates exactly 1 MB (1024 × 1024 bytes) for a single frame buffer supporting a 1024 × 1024 pixel display. What is the maximum number of simultaneous colors that can be displayed?',
    correctText: '256 colors (8 bits per pixel)',
    distractors: [
      { text: '16 colors (4 bits per pixel)', whyWrong: '4 bpp would only use 512 KB, leaving half the 1 MB frame buffer unused.' },
      { text: '65,536 colors (16 bits per pixel)', whyWrong: '16 bpp at 1024 × 1024 requires 2 MB, exceeding the available 1 MB.' },
      { text: '16,777,216 colors (24 bits per pixel)', whyWrong: '24 bpp at 1024 × 1024 requires 3 MB of VRAM.' },
    ],
    explanation: 'Total pixels = 1024 × 1024 = 1,048,576 pixels. Available memory = 1 MB = 1,048,576 bytes. Thus bytes per pixel = 1,048,576 / 1,048,576 = 1 byte = 8 bits per pixel. With 8 bits, the maximum simultaneous colors = 2⁸ = 256 colors.',
    conceptSummary: 'bpp = (Frame Buffer Bytes × 8) / (Width × Height); Max simultaneous colors = 2^bpp.',
    example: 'If VRAM doubles to 2 MB at 1024×1024, bpp becomes 16, allowing 2¹⁶ = 65,536 colors.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Color Depth from VRAM',
  });

  add(SUB3, {
    questionText: 'In a raster system with resolution 1024 × 1024 refreshed at 60 frames per second (ignoring retrace intervals), approximately how much time is available to access and display each pixel?',
    correctText: '15.9 nanoseconds',
    distractors: [
      { text: '15.9 microseconds', whyWrong: '15.9 microseconds is 1,000 times too slow — at 15.9 µs per pixel, 1024×1024 pixels would take over 16 seconds per frame!' },
      { text: '60 nanoseconds', whyWrong: '60 ns per pixel would only allow ~16.6 million pixels/sec, whereas 1024×1024×60 requires ~62.9 million pixels/sec.' },
      { text: '1.59 nanoseconds', whyWrong: '1.59 ns is 10 times faster than required (corresponding to ~600 Hz refresh).' },
    ],
    explanation: 'Pixels scanned per second = 1024 × 1024 × 60 = 62,914,560 pixels/sec. Time per pixel = 1 / 62,914,560 ≈ 1.5895 × 10⁻⁸ seconds ≈ 15.9 nanoseconds.',
    conceptSummary: 'Pixel access time (ignoring retrace) = 1 / (Width × Height × Refresh Rate).',
    example: 'Because 15.9 ns is faster than older DRAM cycle times, video controllers fetch multiple pixels in parallel from VRAM.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Pixel Access Time Numerical',
  });

  add(SUB3, {
    questionText: 'In computer graphics, a frame buffer with exactly 1 bit per pixel (black and white only) is traditionally called a:',
    correctText: 'Bitmap',
    distractors: [
      { text: 'Pixmap', whyWrong: 'A pixmap (pixel map) refers to a frame buffer with multiple bits per pixel (for grayscale or color).' },
      { text: 'Mipmap', whyWrong: 'A mipmap is a pre-filtered pyramid of scaled-down texture images used in 3D texture mapping.' },
      { text: 'Z-map', whyWrong: 'A Z-map (depth buffer) stores per-pixel depth (z) values for hidden surface removal.' },
    ],
    explanation: 'According to Hearn & Baker, on a simple black-and-white system with 1 bit per pixel, the frame buffer is called a bitmap. For systems with multiple bits per pixel (grayscale or color), the frame buffer is called a pixmap.',
    conceptSummary: '1 bit/pixel frame buffer = Bitmap; Multi-bit/pixel frame buffer = Pixmap.',
    example: 'Early monochrome Macintosh screens used a 1-bit bitmap where 0 = white and 1 = black.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bitmap vs Pixmap',
  });

  add(SUB3, {
    questionText: 'A color system uses an 8-bit frame buffer connected to a Color Lookup Table (LUT / Palette) where each LUT entry is 24 bits wide (8 bits each for R, G, B). How many colors can be displayed simultaneously on screen, and from how large a total palette?',
    correctText: '256 simultaneous colors chosen from a palette of 16,777,216 (2²⁴) colors',
    distractors: [
      { text: '16,777,216 simultaneous colors chosen from a palette of 256 colors', whyWrong: 'This reverses the frame-buffer index limit (2⁸ = 256) and the LUT width limit (2²⁴ = 16.7 million).' },
      { text: '24 simultaneous colors chosen from a palette of 8 colors', whyWrong: '8 bits yields 2⁸ = 256 entries, and 24 bits yields 2²⁴ colors, not 24 and 8.' },
      { text: '256 simultaneous colors chosen from a palette of 4,096 colors', whyWrong: '4,096 colors corresponds to a 12-bit LUT entry (4 bits per channel), not a 24-bit LUT entry.' },
    ],
    explanation: 'Each pixel in the 8-bit frame buffer stores an index from 0 to 255, so at most 2⁸ = 256 distinct colors can appear simultaneously. Each of those 256 table slots holds a 24-bit RGB value, meaning each slot can be chosen from 2²⁴ = 16,777,216 possible colors — saving two-thirds of the VRAM compared to a direct 24-bit frame buffer!',
    conceptSummary: 'With b-bit frame buffer and w-bit LUT entries: 2^b simultaneous colors from 2^w total palette colors.',
    example: 'A 1024×768 8-bit LUT system uses 768 KB + 768 bytes (LUT) instead of 2,304 KB for direct 24-bit color.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Color Lookup Table (LUT)',
  });

  add(SUB3, {
    questionText: 'What is the primary advantage of using a Color Lookup Table (CLUT / Palette) in a raster graphics system?',
    correctText: 'It significantly reduces frame buffer memory requirements while still offering a wide selectable range of colors and fast palette-based color cycling.',
    distractors: [
      { text: 'It allows every pixel on screen to display a different 24-bit color simultaneously using only 8 bits per pixel.', whyWrong: 'An 8-bit frame buffer can only index 256 distinct colors at once, even with a 24-bit LUT.' },
      { text: 'It eliminates the need for Digital-to-Analog Converters (DACs) on CRT monitors.', whyWrong: 'The RGB values read from the LUT still feed into three DACs to drive the CRT electron guns.' },
      { text: 'It increases the spatial resolution of the monitor without changing the CRT.', whyWrong: 'A LUT affects color indexing and memory footprint, not physical spatial resolution.' },
    ],
    explanation: 'By storing small color indices (e.g., 8 bits) per pixel instead of full 24-bit RGB triples, a CLUT cuts frame buffer memory by 3× while still letting artists choose 256 colors from 16.7 million shades. Changing one LUT entry instantly recolors all matching pixels (useful for palette animation).',
    conceptSummary: 'CLUT saves VRAM by storing small pixel indices that map to wider RGB color entries in a fast hardware table.',
    example: 'Classic 256-color games animated waterfalls by cycling 4 blue entries inside the LUT without modifying frame buffer pixels.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Color Lookup Table (LUT)',
  });

  add(SUB3, {
    questionText: 'In a raster-scan system architecture, what is the primary function of the Video Controller (Display Controller)?',
    correctText: 'To continuously read pixel values from the frame buffer using X and Y address registers and generate the synchronized signals that drive the display device.',
    distractors: [
      { text: 'To compile high-level C++ or Python graphics code into machine instructions.', whyWrong: 'Compilation is performed by software compilers on the CPU, not by the video controller.' },
      { text: 'To manage hard disk file systems and virtual memory paging.', whyWrong: 'File systems and virtual memory are managed by the OS and CPU MMU.' },
      { text: 'To perform Ethernet packet routing for networked displays.', whyWrong: 'Network routing is handled by NICs and OS network stacks, not the video controller.' },
    ],
    explanation: 'The Video Controller relieves the CPU of constant display refreshing. It maintains two registers (X and Y pixel coordinates), increments across each scan line and frame, fetches pixel intensities from the frame buffer, passes them through a LUT/DAC, and controls CRT beam intensity and sync pulses.',
    conceptSummary: 'The Video Controller autonomously scans the frame buffer (via X/Y registers) to refresh the monitor at 60+ Hz.',
    example: 'As the beam sweeps scan line y = 100 from x = 0 to 1023, the video controller increments the X register and feeds each pixel to the DAC.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Video Controller Architecture',
  });

  add(SUB3, {
    questionText: 'In an advanced raster architecture with a separate Display Processor (Graphics Controller / GPU), what is the primary responsibility of the Display Processor?',
    correctText: 'To digitize (scan-convert) geometric primitives from application commands into pixel intensities stored in the frame buffer, freeing the main CPU.',
    distractors: [
      { text: 'To replace the power supply unit of the monitor.', whyWrong: 'A display processor is a specialized logic/compute chip, not a power supply.' },
      { text: 'To physically vibrate the CRT shadow mask.', whyWrong: 'Shadow masks are stationary metal plates inside CRTs.' },
      { text: 'To store only keyboard keystrokes before sending them to the CPU.', whyWrong: 'Keyboard buffering is handled by the keyboard controller, not the display processor.' },
    ],
    explanation: 'A Display Processor (modern precursor to the GPU) takes high-level graphics definitions (lines, polygons, characters, curves) from display processor memory and performs scan conversion (rasterization), area filling, transformations, and character generation directly into the frame buffer.',
    conceptSummary: 'Display Processor = scan-converts primitives into the frame buffer; Video Controller = scans frame buffer out to the screen.',
    example: 'Sending a `DRAW_CIRCLE` command lets the display processor write all circle pixels while the CPU handles game physics.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Display Processor',
  });

  add(SUB3, {
    questionText: 'What is "Scan Conversion" (also called Rasterization) in computer graphics?',
    correctText: 'The process of determining which discrete frame buffer pixels best approximate continuous geometric primitives such as lines, circles, and polygons.',
    distractors: [
      { text: 'Converting an analog television broadcast into an MP3 audio stream.', whyWrong: 'Scan conversion deals with converting geometric shapes to raster pixels, not audio encoding.' },
      { text: 'Scanning a paper document on a flatbed optical scanner.', whyWrong: 'Optical scanning digitizes physical paper; scan conversion rasterizes mathematical graphics primitives.' },
      { text: 'Rotating a 3D wireframe around the Z-axis.', whyWrong: 'Rotation is a geometric transformation performed prior to scan conversion.' },
    ],
    explanation: 'Geometric objects are mathematically continuous (lines, circles, polygons), whereas raster monitors consist of discrete pixel grids. Scan conversion (rasterization) computes the exact set of integer pixel coordinates and intensities that represent each primitive in the frame buffer.',
    conceptSummary: 'Scan conversion (rasterization) maps continuous geometric primitives onto discrete frame-buffer pixels.',
    example: 'DDA, Bresenham’s line algorithm, and Midpoint circle algorithm are classic scan-conversion algorithms.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Scan Conversion',
  });

  add(SUB3, {
    questionText: 'What hardware component sits between the digital frame buffer (or LUT) and an analog CRT monitor to convert discrete pixel intensity numbers into continuous voltage levels?',
    correctText: 'Digital-to-Analog Converter (DAC)',
    distractors: [
      { text: 'Analog-to-Digital Converter (ADC)', whyWrong: 'An ADC converts analog signals (like microphone/camera voltage) into digital bits — the opposite direction.' },
      { text: 'Arithmetic Logic Unit (ALU)', whyWrong: 'An ALU performs integer arithmetic/logic inside a CPU, not digital-to-analog video signal conversion.' },
      { text: 'Direct Memory Access (DMA) controller', whyWrong: 'DMA transfers digital data blocks between memory and peripherals without converting them to analog voltage.' },
    ],
    explanation: 'A RAMDAC (Random Access Memory Digital-to-Analog Converter) combines the Color Lookup Table with three high-speed DACs (one each for Red, Green, and Blue) that convert 8-bit digital channel values (0–255) into analog voltages driving the three CRT electron guns.',
    conceptSummary: 'Three DACs (R, G, B) translate digital frame-buffer/LUT values into analog voltages for CRT guns.',
    example: 'An 8-bit DAC converts digital red = 255 to maximum beam voltage (~0.7 V) and 0 to beam cutoff.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'DAC / RAMDAC',
  });

  add(SUB3, {
    questionText: 'What is "Double Buffering" in interactive computer graphics, and what visual defect does it prevent?',
    correctText: 'Using two frame buffers (a front buffer displayed on screen and a back buffer where the next frame is drawn) and swapping them during vertical retrace to prevent flickering and screen tearing.',
    distractors: [
      { text: 'Storing every pixel twice at double the brightness to improve outdoor visibility.', whyWrong: 'Double buffering does not double pixel brightness; it separates drawing from displaying.' },
      { text: 'Using two monitors side by side to double horizontal screen resolution.', whyWrong: 'Dual-monitor setups expand desktop area; double buffering operates on a single display’s frame memory.' },
      { text: 'Compressing a frame buffer twice using both PNG and JPEG.', whyWrong: 'Frame buffers are live memory areas for rendering, not double-compressed image files.' },
    ],
    explanation: 'If an application draws directly into the single visible frame buffer while the video controller is scanning it, the user sees incomplete frames, flashing objects, or horizontal tears. Double buffering renders the entire next frame invisibly in the back buffer and swaps pointers atomically during vertical blanking.',
    conceptSummary: 'Double buffering draws into a hidden back buffer and swaps with the front buffer at vertical retrace to eliminate flicker/tearing.',
    example: 'OpenGL applications call `glutSwapBuffers()` at the end of each display callback to present the completed frame cleanly.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Double Buffering',
  });

  add(SUB3, {
    questionText: 'In raster graphics, what causes "Aliasing" (jaggies / staircase artifacts), and what signal-processing theorem explains it?',
    correctText: 'Undersampling high-frequency continuous geometry onto a discrete pixel grid — explained by the Nyquist-Shannon Sampling Theorem.',
    distractors: [
      { text: 'Excessive phosphor persistence on CRT tubes — explained by Ohm’s Law.', whyWrong: 'Phosphor persistence causes motion trails/smearing, not geometric staircasing.' },
      { text: 'Overheating of the video controller — explained by Moore’s Law.', whyWrong: 'Aliasing is a mathematical sampling artifact, not a thermal hardware defect.' },
      { text: 'Insufficient bits in the alpha channel — explained by Amdahl’s Law.', whyWrong: 'Alpha channel depth affects transparency smoothness, not spatial jaggedness of diagonal edges.' },
    ],
    explanation: 'By the Nyquist-Shannon Sampling Theorem, a signal must be sampled at strictly more than twice its highest frequency ($f_s > 2 f_{max}$) to avoid aliasing. Sharp geometric edges contain infinite spatial frequencies, so point-sampling them on a finite pixel grid causes staircasing (jaggies).',
    conceptSummary: 'Aliasing = undersampling continuous sharp edges on a discrete pixel grid (Nyquist limit violation).',
    example: 'Thin diagonal lines or fine checkerboard textures in the distance shimmer and break up without anti-aliasing.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Aliasing and Nyquist Theorem',
  });

  add(SUB3, {
    questionText: 'How does "Supersampling" (Post-filtering Anti-aliasing) reduce jagged edges on a raster display?',
    correctText: 'It computes pixel intensities at a higher virtual subpixel resolution (e.g., 3×3 subpixels per pixel) and averages them to assign intermediate shades to boundary pixels.',
    distractors: [
      { text: 'It forces all diagonal lines to snap strictly to horizontal or vertical orientations.', whyWrong: 'Snapping lines to axes would destroy the actual geometry rather than smoothing it.' },
      { text: 'It doubles the CRT refresh rate from 60 Hz to 120 Hz.', whyWrong: 'Higher refresh rate reduces temporal flicker, not spatial staircasing of edges.' },
      { text: 'It reduces the color depth to 1-bit monochrome so edges have maximum contrast.', whyWrong: 'Anti-aliasing requires multi-level intensity/color shading (grayscale/RGB) and cannot work on a 1-bit monochrome display.' },
    ],
    explanation: 'Supersampling evaluates the scene at multiple subpixel positions inside each pixel (e.g., a 3×3 or 4×4 grid) and averages (with equal or weighted filter kernels) the covered subpixels to compute a blended edge color, visually smoothing staircases.',
    conceptSummary: 'Supersampling renders at higher subpixel density and averages samples to produce smooth anti-aliased edge intensities.',
    example: 'If 6 out of 9 subpixels of a boundary pixel lie inside a black line on white background, the pixel gets 6/9 (67%) dark gray intensity.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Anti-Aliasing Supersampling',
  });

  add(SUB3, {
    questionText: 'In "Area Sampling" (Pre-filtering Anti-aliasing), how is the intensity of a boundary pixel determined?',
    correctText: 'Proportional to the exact geometric fraction of the pixel’s area overlapped by the primitive (such as a finite-width line or polygon edge).',
    distractors: [
      { text: 'Always set to 100% if any tiny corner of the primitive touches the pixel.', whyWrong: 'Binary on/off coverage produces hard aliasing rather than smooth anti-aliasing.' },
      { text: 'By randomly turning off half of the pixels along the line.', whyWrong: 'Randomly dropping pixels introduces noise and breaks line continuity.' },
      { text: 'By shifting the entire monitor screen physically by half a millimeter.', whyWrong: 'Area sampling is an analytical pixel-coverage calculation, not physical screen movement.' },
    ],
    explanation: 'Unweighted area sampling computes the exact geometric overlap area between a finite-width primitive and each pixel square, setting pixel intensity proportional to that overlap fraction. Weighted area sampling gives greater weight to overlap near the pixel center.',
    conceptSummary: 'Area sampling sets edge pixel intensity proportional to the fractional pixel area covered by the primitive.',
    example: 'A pixel 40% covered by a bright foreground line and 60% by background is shaded with 0.4 × Foreground + 0.6 × Background.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Area Sampling Anti-Aliasing',
  });

  add(SUB3, {
    questionText: 'What is "Pixel Phasing" as an anti-aliasing technique on specialized CRT raster systems?',
    correctText: 'Hardware-level micro-positioning of the electron beam by fractions of a pixel diameter (e.g., 1/4, 1/2, 3/4) to place dots closer to the true mathematical line.',
    distractors: [
      { text: 'Alternating RGB channels on odd and even frames.', whyWrong: 'Frame-alternating color is temporal color multiplexing, not pixel phasing.' },
      { text: 'Blurring the entire frame buffer using a 5×5 Gaussian filter after rendering.', whyWrong: 'Post-process Gaussian blur softens the whole image rather than shifting sub-pixel beam deflection.' },
      { text: 'Storing pixels in polar coordinates instead of Cartesian coordinates.', whyWrong: 'Pixel phasing shifts analog beam deflection slightly within the standard raster grid.' },
    ],
    explanation: 'Pixel phasing is a hardware anti-aliasing method where the CRT deflection circuitry slightly shifts the electron beam by 1/4, 1/2, or 3/4 of a pixel diameter so displayed spots align closely with the true geometric line path.',
    conceptSummary: 'Pixel phasing shifts CRT beam deflection by sub-pixel fractions (1/4, 1/2, 3/4) to smooth lines in hardware.',
    example: 'Micro-shifting a stepped pixel up by 1/4 pixel diameter reduces the visual staircase gap along a shallow line.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Low',
    conceptTag: 'Pixel Phasing',
  });

  add(SUB3, {
    questionText: 'How many distinct colors can a 16-bit "High Color" frame buffer represent directly (without a lookup table)?',
    correctText: '65,536 colors',
    distractors: [
      { text: '256 colors', whyWrong: '256 = 2⁸ corresponds to 8 bits per pixel, not 16 bpp.' },
      { text: '4,096 colors', whyWrong: '4,096 = 2¹² corresponds to 12 bits per pixel, not 16 bpp.' },
      { text: '16,777,216 colors', whyWrong: '16,777,216 = 2²⁴ corresponds to 24-bit True Color.' },
    ],
    explanation: 'With 16 bits per pixel, the number of distinct directly representable colors is 2¹⁶ = 65,536 (commonly arranged as RGB565: 5 bits Red, 6 bits Green — because human eyes are most sensitive to green — and 5 bits Blue).',
    conceptSummary: '16-bit High Color = 2¹⁶ = 65,536 colors, typically packed in RGB565 format (5R-6G-5B).',
    example: 'Embedded LCD touchscreens often use RGB565 (2 bytes/pixel) to save RAM while preserving smooth color gradients.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Color Depth Powers of Two',
  });

  add(SUB3, {
    questionText: 'In a 16-bit RGB565 frame buffer format, why is the extra 6th bit allocated to the Green channel instead of Red or Blue?',
    correctText: 'The human eye has greater physiological sensitivity to intensity variations in the green wavelength spectrum than in red or blue.',
    distractors: [
      { text: 'Green phosphor decays 10 times faster than red and blue phosphors.', whyWrong: 'RGB565 is used across CRTs, LCDs, and OLEDs due to human vision sensitivity, not phosphor decay.' },
      { text: 'Binary representation requires the middle bitfield to be even.', whyWrong: 'RGB555 (with 1 unused/alpha bit) also exists; RGB565 specifically favors green for perceptual accuracy.' },
      { text: 'Green light has the shortest wavelength in the visible spectrum.', whyWrong: 'Blue/violet has the shortest visible wavelength (~400–450 nm); green is in the middle (~520–560 nm) where human luminance sensitivity peaks.' },
    ],
    explanation: 'Human photopic (daylight) vision peaks in the yellow-green region (~555 nm), making the eye far more sensitive to subtle shading steps in green. Allocating 6 bits (64 levels) to green and 5 bits (32 levels) each to red and blue minimizes visible color banding.',
    conceptSummary: 'RGB565 gives 6 bits to Green (64 shades) and 5 each to Red & Blue (32 shades) because human luminance perception peaks in green.',
    example: 'In grayscale luminance conversion Y ≈ 0.299R + 0.587G + 0.114B, green contributes nearly 59% of perceived brightness.',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'Medium',
    conceptTag: 'RGB565 Perceptual Allocation',
  });

  add(SUB3, {
    questionText: 'What is the purpose of the extra 8 bits in a 32-bit RGBA frame buffer compared to a 24-bit RGB True Color frame buffer?',
    correctText: 'They store the Alpha channel (opacity/transparency value from 0 to 255) or padding for 32-bit word alignment.',
    distractors: [
      { text: 'They increase the number of visible RGB colors from 16.7 million to 4.29 billion.', whyWrong: 'RGB still uses 8+8+8 = 24 bits (16.7 million colors); the 4th byte is Alpha (transparency), not additional color gamut.' },
      { text: 'They store the pixel’s horizontal X coordinate inside the frame buffer.', whyWrong: 'Pixel coordinates are implicit from the memory address offset, not stored inside pixel bytes.' },
      { text: 'They store audio waveform samples synchronized with the video.', whyWrong: 'Frame buffers store visual/compositing data, never audio samples.' },
    ],
    explanation: 'A 32-bit RGBA pixel uses 8 bits each for Red, Green, and Blue (24 bits of color = 16.7 million colors) plus 8 bits for Alpha (0 = fully transparent, 255 = fully opaque) for blending/compositing, which also aligns each pixel cleanly on 4-byte memory boundaries for fast GPU access.',
    conceptSummary: '32-bit RGBA = 24-bit RGB color (16.7M colors) + 8-bit Alpha transparency (and 4-byte memory alignment).',
    example: 'Alpha blending computes C_out = α · C_src + (1 − α) · C_dst for semi-transparent glass windows.',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_FV,
    priority: 'High',
    conceptTag: '32-bit RGBA Alpha Channel',
  });

  add(SUB3, {
    questionText: 'In a raster system with a frame buffer stored in row-major order starting at base address 0, where width = W pixels and each pixel occupies B bytes, what is the byte offset of pixel (x, y) (with 0 ≤ x < W and 0 ≤ y < H)?',
    correctText: '(y × W + x) × B',
    distractors: [
      { text: '(x × W + y) × B', whyWrong: 'Multiplying x by W swaps row and column indices (and would match column-major order with height H, not width W).' },
      { text: '(y × H + x) × B', whyWrong: 'Each horizontal row has W pixels (width), not H pixels (height).' },
      { text: '(x + y) × W × B', whyWrong: 'Multiplying x by W skips an entire scan line for every single horizontal pixel step.' },
    ],
    explanation: 'In row-major frame buffer organization, each scan line y contains W pixels (taking W × B bytes). To reach row y and column x, we skip y complete rows (y × W pixels) and advance x pixels along row y, then multiply by B bytes per pixel: offset = (y × W + x) × B.',
    conceptSummary: 'Row-major frame buffer byte offset for pixel (x, y) = (y × Width + x) × BytesPerPixel.',
    example: 'In a 640×480 32-bit (B = 4) buffer, pixel (10, 2) starts at byte (2 × 640 + 10) × 4 = 5,160.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Frame Buffer Addressing',
  });

  add(SUB3, {
    questionText: 'In a 24-bit RGB frame buffer, what visual color is represented by the hexadecimal triplet `#FF00FF` (R = 255, G = 0, B = 255)?',
    correctText: 'Magenta',
    distractors: [
      { text: 'Yellow', whyWrong: 'Yellow is Red + Green (`#FFFF00`), not Red + Blue.' },
      { text: 'Cyan', whyWrong: 'Cyan is Green + Blue (`#00FFFF`), not Red + Blue.' },
      { text: 'White', whyWrong: 'White requires all three channels at maximum (`#FFFFFF`).' },
    ],
    explanation: 'In the additive RGB color model used by emissive displays: Red + Green = Yellow (`#FFFF00`), Green + Blue = Cyan (`#00FFFF`), Red + Blue = Magenta (`#FF00FF`), and Red + Green + Blue = White (`#FFFFFF`).',
    conceptSummary: 'Additive RGB combinations: R+G=Yellow, G+B=Cyan, R+B=Magenta, R+G+B=White, 0+0+0=Black.',
    example: 'Setting `(255, 0, 255)` lights the red and blue subpixels at full intensity and turns green off, producing bright magenta.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Additive RGB Triplets',
  });

  // =========================================================================
  // SUBCHAPTER 4: Line and Circle Generating Algorithms (28 Qs: Q73 - Q100)
  // =========================================================================
  const SUB4 = 'Line and Circle Generating Algorithms';

  add(SUB4, {
    questionText: 'In the DDA (Digital Differential Analyzer) line-drawing algorithm between endpoints (x0, y0) and (x1, y1), how is the number of `steps` determined?',
    correctText: 'steps = max(|x1 − x0|, |y1 − y0|)',
    distractors: [
      { text: 'steps = min(|x1 − x0|, |y1 − y0|)', whyWrong: 'Using min would take steps larger than 1 pixel along the dominant axis, leaving gaps in the line.' },
      { text: 'steps = |x1 − x0| + |y1 − y0|', whyWrong: 'Summing dx and dy over-samples pixels and causes redundant plots on diagonal lines.' },
      { text: 'steps = (x1 − x0) × (y1 − y0)', whyWrong: 'The product gives area, not the linear step count along the line.' },
    ],
    explanation: 'DDA samples at unit intervals along the coordinate axis with the greater displacement (`|dx|` if `|m| ≤ 1`, or `|dy|` if `|m| > 1`). Setting `steps = max(|dx|, |dy|)` ensures that either `|xInc| = 1` or `|yInc| = 1` and the other increment is ≤ 1, preventing gaps.',
    conceptSummary: 'DDA: steps = max(|dx|, |dy|), xInc = dx / steps, yInc = dy / steps.',
    example: 'For (2, 3) to (6, 5), |dx| = 4 and |dy| = 2, so steps = max(4, 2) = 4, xInc = 1, yInc = 0.5.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'DDA Line Algorithm',
  });

  add(SUB4, {
    questionText: 'Using the DDA line algorithm from (2, 3) to (6, 5), what are the exact `steps`, `xInc`, `yInc`, and the third plotted pixel (after (2,3) and (3,4))?',
    correctText: 'steps = 4, xInc = 1, yInc = 0.5; third pixel = (4, 4)',
    distractors: [
      { text: 'steps = 2, xInc = 2, yInc = 1; third pixel = (6, 5)', whyWrong: 'steps must be max(|dx|, |dy|) = max(4, 2) = 4, not min(4, 2) = 2.' },
      { text: 'steps = 4, xInc = 0.5, yInc = 1; third pixel = (3, 5)', whyWrong: 'This swaps xInc and yInc: dx = 4 so xInc = 4/4 = 1, and dy = 2 so yInc = 2/4 = 0.5.' },
      { text: 'steps = 4, xInc = 1, yInc = 0.5; third pixel = (4, 5)', whyWrong: 'At k = 2: x = 2 + 2(1) = 4 and y = 3 + 2(0.5) = 4.0, which rounds to (4, 4), not (4, 5).' },
    ],
    explanation: 'Here dx = 6 − 2 = 4, dy = 5 − 3 = 2. Thus steps = max(4, 2) = 4, xInc = 4/4 = 1, yInc = 2/4 = 0.5. Tracing (x, y) -> rounded: k=0: (2, 3) -> (2, 3); k=1: (3, 3.5) -> (3, 4); k=2: (4, 4.0) -> (4, 4); k=3: (5, 4.5) -> (5, 5); k=4: (6, 5) -> (6, 5).',
    conceptSummary: 'DDA accumulates floating-point x += xInc and y += yInc, plotting (round(x), round(y)) at each step.',
    example: 'From (2, 3) to (6, 5), all 5 plotted pixels are (2,3), (3,4), (4,4), (5,5), (6,5).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'DDA Numerical Trace',
  });

  add(SUB4, {
    questionText: 'Apply the DDA line algorithm to a steep line from (1, 2) to (4, 8). What are the values of `steps`, `xInc`, and `yInc`?',
    correctText: 'steps = 6, xInc = 0.5, yInc = 1',
    distractors: [
      { text: 'steps = 3, xInc = 1, yInc = 2', whyWrong: 'Stepping by yInc = 2 skips every other scan line, leaving visible vertical gaps in the steep line.' },
      { text: 'steps = 6, xInc = 1, yInc = 0.5', whyWrong: 'Since dy = 6 > dx = 3, y increments by 1 and x increments by 3/6 = 0.5, not vice versa.' },
      { text: 'steps = 9, xInc = 0.33, yInc = 0.67', whyWrong: 'steps = max(3, 6) = 6, not dx + dy = 9.' },
    ],
    explanation: 'Here dx = 4 − 1 = 3 and dy = 8 − 2 = 6. Because |dy| > |dx| (slope m = 2 > 1), steps = max(3, 6) = 6. Therefore xInc = 3/6 = 0.5 and yInc = 6/6 = 1.',
    conceptSummary: 'For steep lines (|m| > 1), DDA steps y by ±1 and increments x by ±(1/m).',
    example: 'Plotted pixels from (1,2) to (4,8): (1,2), (2,3), (2,4), (3,5), (3,6), (4,7), (4,8).',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'DDA Steep Slope Numerical',
  });

  add(SUB4, {
    questionText: 'What are the two major drawbacks of the DDA line-drawing algorithm compared to Bresenham’s line algorithm?',
    correctText: 'It uses slow floating-point arithmetic/rounding operations, and cumulative floating-point round-off errors can cause long lines to drift from the true path.',
    distractors: [
      { text: 'It can only draw horizontal lines and fails completely on lines with slope > 1.', whyWrong: 'DDA handles all slopes by using steps = max(|dx|, |dy|).' },
      { text: 'It requires O(N²) time complexity for an N-pixel line.', whyWrong: 'Both DDA and Bresenham run in linear O(N) time.' },
      { text: 'It cannot be implemented on raster displays.', whyWrong: 'DDA is specifically a raster scan-conversion algorithm.' },
    ],
    explanation: 'While DDA avoids explicit multiplication in `y = mx + b`, it still relies on floating-point division (for increments), floating-point addition, and rounding (`round()`), which are slower in hardware/firmware than integer arithmetic and accumulate floating-point drift over long line segments.',
    conceptSummary: 'DDA drawbacks: floating-point arithmetic + rounding overhead + cumulative round-off drift on long lines.',
    example: 'Adding `1/3 = 0.333333` thousands of times accumulates truncation error, whereas Bresenham uses exact integer arithmetic.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'DDA Drawbacks',
  });

  add(SUB4, {
    questionText: 'Why is Bresenham’s Line Drawing Algorithm faster and more accurate than DDA for hardware and raster implementation?',
    correctText: 'It uses only integer addition, subtraction, and multiplication by 2 (bit shifts), completely avoiding floating-point arithmetic and rounding.',
    distractors: [
      { text: 'It plots two lines simultaneously using complex numbers.', whyWrong: 'Bresenham uses real integer decision parameters, not complex numbers.' },
      { text: 'It evaluates trigonometric `sin()` and `cos()` functions at every pixel.', whyWrong: 'Trigonometric calls are far slower than DDA; Bresenham avoids them entirely.' },
      { text: 'It skips every second pixel to double drawing speed.', whyWrong: 'Bresenham plots every connected pixel along the dominant axis with zero gaps.' },
    ],
    explanation: 'Bresenham’s algorithm tracks the sign of an exact integer decision parameter `p_k` representing the scaled difference between distances to the upper and lower candidate pixels. All updates use only integer addition/subtraction and bit-shifting (`2Δy`, `2Δy − 2Δx`), making it ideal for hardware/ASICs.',
    conceptSummary: 'Bresenham’s line algorithm uses purely incremental integer arithmetic (add/subtract/shift) with zero rounding error.',
    example: 'Computing `2*dy` in hardware is a single left bit-shift (`dy << 1`), vastly faster than floating-point division.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bresenham Line Advantages',
  });

  add(SUB4, {
    questionText: 'In Bresenham’s line algorithm for a line with slope 0 < m < 1 (where Δx > Δy > 0), what is the initial decision parameter p₀ and the two update rules?',
    correctText: 'p₀ = 2Δy − Δx; if pₖ < 0 then pₖ₊₁ = pₖ + 2Δy, else pₖ₊₁ = pₖ + 2Δy − 2Δx',
    distractors: [
      { text: 'p₀ = 2Δx − Δy; if pₖ < 0 then pₖ₊₁ = pₖ + 2Δx, else pₖ₊₁ = pₖ + 2Δx − 2Δy', whyWrong: 'Those formulas apply to steep lines (m > 1) where x and y roles are swapped, not 0 < m < 1.' },
      { text: 'p₀ = Δy − 2Δx; if pₖ < 0 then pₖ₊₁ = pₖ + Δy, else pₖ₊₁ = pₖ − Δx', whyWrong: 'The factor of 2 is required to eliminate the 1/2 midpoint fraction.' },
      { text: 'p₀ = 1 − Δx; if pₖ < 0 then pₖ₊₁ = pₖ + 2x + 1, else pₖ₊₁ = pₖ + 2x − 2y + 1', whyWrong: 'That is the Midpoint Circle algorithm formula, not Bresenham’s line algorithm.' },
    ],
    explanation: 'For 0 < m < 1, Bresenham’s decision parameter starts at `p₀ = 2Δy − Δx`. At each step k: if `pₖ < 0`, the lower pixel `(xₖ + 1, yₖ)` is closer and `pₖ₊₁ = pₖ + 2Δy`; if `pₖ ≥ 0`, the upper pixel `(xₖ + 1, yₖ + 1)` is closer and `pₖ₊₁ = pₖ + 2Δy − 2Δx`.',
    conceptSummary: 'Bresenham (0<m<1): p₀ = 2Δy − Δx; p<0 -> (x+1, y), p += 2Δy; p≥0 -> (x+1, y+1), p += 2Δy − 2Δx.',
    example: 'For Δx = 10, Δy = 8: p₀ = 16 − 10 = 6, 2Δy = 16, and 2Δy − 2Δx = −4.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bresenham Line Formulas',
  });

  add(SUB4, {
    questionText: 'Using Bresenham’s line algorithm to digitize the line from (20, 10) to (30, 18), what are the initial decision parameter p₀ and the first three plotted points after (20, 10)?',
    correctText: 'p₀ = 6; points: (21, 11), (22, 12), (23, 12)',
    distractors: [
      { text: 'p₀ = 6; points: (21, 11), (22, 11), (23, 12)', whyWrong: 'After (21, 11), p₁ = 6 + (−4) = 2 ≥ 0, so y MUST increment again to (22, 12) before p₂ = −2 < 0 keeps y at 12.' },
      { text: 'p₀ = −4; points: (21, 10), (22, 11), (23, 12)', whyWrong: 'Δx = 10, Δy = 8 -> p₀ = 2(8) − 10 = +6, not −4 (−4 is the increment 2Δy − 2Δx).' },
      { text: 'p₀ = 12; points: (21, 11), (22, 12), (23, 13)', whyWrong: 'p₀ = 2Δy − Δx = 16 − 10 = 6, and p₂ = −2 < 0 makes the 3rd point (23, 12), not (23, 13).' },
    ],
    explanation: 'Δx = 30 − 20 = 10, Δy = 18 − 10 = 8. Constants: 2Δy = 16, 2Δy − 2Δx = −4, p₀ = 2(8) − 10 = 6.\n• k=0: p₀ = 6 ≥ 0 -> plot (21, 11), p₁ = 6 − 4 = 2.\n• k=1: p₁ = 2 ≥ 0 -> plot (22, 12), p₂ = 2 − 4 = −2.\n• k=2: p₂ = −2 < 0 -> plot (23, 12), p₃ = −2 + 16 = 14.',
    conceptSummary: 'Trace pₖ carefully: increment y whenever pₖ ≥ 0 (add 2Δy−2Δx); hold y whenever pₖ < 0 (add 2Δy).',
    example: 'This exact (20,10)->(30,18) problem is the classic Hearn & Baker worked example.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bresenham Line Numerical',
  });

  add(SUB4, {
    questionText: 'Using Bresenham’s line algorithm from (0, 0) to (8, 3), what are p₀, the first pixel after (0, 0), and p₁?',
    correctText: 'p₀ = −2, first pixel = (1, 0), p₁ = 4',
    distractors: [
      { text: 'p₀ = −2, first pixel = (1, 1), p₁ = −12', whyWrong: 'Because p₀ = −2 < 0, y does NOT increment; we plot (1, 0) and add 2Δy = 6.' },
      { text: 'p₀ = 2, first pixel = (1, 1), p₁ = −8', whyWrong: 'Δx = 8, Δy = 3 -> p₀ = 2(3) − 8 = −2, not +2.' },
      { text: 'p₀ = −2, first pixel = (1, 0), p₁ = 1', whyWrong: 'When p₀ < 0, p₁ = p₀ + 2Δy = −2 + 6 = 4 (not −2 + Δy = 1).' },
    ],
    explanation: 'Here Δx = 8, Δy = 3. Thus 2Δy = 6 and 2Δy − 2Δx = −10. Initial p₀ = 2(3) − 8 = −2. Since p₀ < 0, we keep y unchanged -> plot (1, 0), and update p₁ = p₀ + 2Δy = −2 + 6 = 4 (next step p₁ ≥ 0 will plot (2, 1)).',
    conceptSummary: 'When p₀ < 0, Bresenham advances x only -> (x₀+1, y₀) and adds 2Δy.',
    example: 'For (0,0)->(8,3), the next step has p₁ = 4 ≥ 0, plotting (2, 1) with p₂ = 4 − 10 = −6.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bresenham Line Numerical',
  });

  add(SUB4, {
    questionText: 'In Bresenham’s line algorithm, if the slope satisfies m > 1 (steep positive slope, Δy > Δx > 0), what is the initial decision parameter p₀?',
    correctText: 'p₀ = 2Δx − Δy',
    distractors: [
      { text: 'p₀ = 2Δy − Δx', whyWrong: '2Δy − Δx is used for gentle slopes (0 < m < 1) when stepping along x.' },
      { text: 'p₀ = Δx − 2Δy', whyWrong: 'Swapping x and y in `2Δy − Δx` yields `2Δx − Δy`, not `Δx − 2Δy`.' },
      { text: 'p₀ = Δx + Δy', whyWrong: 'The decision parameter measures the difference between candidate distances, not their sum.' },
    ],
    explanation: 'For steep slopes (|m| > 1), y becomes the fast (unit-stepped) axis and x becomes the dependent axis. By symmetry with the 0 < m < 1 case, swapping Δx and Δy gives p₀ = 2Δx − Δy, with updates +2Δx (when p < 0) and +2Δx − 2Δy (when p ≥ 0).',
    conceptSummary: 'For |m| > 1, swap x and y roles in Bresenham: step y by 1, p₀ = 2Δx − Δy.',
    example: 'From (0,0) to (3,8): Δx=3, Δy=8 -> p₀ = 2(3) − 8 = −2; first step plots (0, 1).',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Bresenham Steep Slope',
  });

  add(SUB4, {
    questionText: 'Why is the Midpoint Circle Algorithm able to generate an entire circle by computing pixels only in a single 45° arc (one octant)?',
    correctText: 'A circle exhibits 8-way symmetry across the x-axis, y-axis, and the lines y = x and y = −x.',
    distractors: [
      { text: 'A circle has only 4-way symmetry, so the algorithm copies each pixel four times.', whyWrong: 'Ellipses have 4-way symmetry; circles have 8-way symmetry because rx = ry.' },
      { text: 'The frame buffer hardware automatically mirrors any plotted pixel 8 times.', whyWrong: '8-way symmetry is exploited explicitly by the algorithm plotting all 8 symmetric points per iteration.' },
      { text: 'Polar angle increments of 45° exactly cover all pixels on any circle.', whyWrong: 'Computing every pixel along 45° (from x = 0 to x = y) and reflecting 8 ways covers the full 360°.' },
    ],
    explanation: 'If `(x, y)` lies on a circle centered at `(0, 0)`, then by 8-way symmetry all 8 points `(±x, ±y)` and `(±y, ±x)` also lie on the circle. Computing only the octant from `(0, r)` to `x = y` (45°) reduces computation by a factor of 8.',
    conceptSummary: 'Circle 8-way symmetry: compute 1 octant (0 ≤ x ≤ y), plot `(±x, ±y)` and `(±y, ±x)` shifted by `(xc, yc)`.',
    example: 'For `(x, y) = (3, 7)` around origin, the 8 points are (±3, ±7) and (±7, ±3).',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Circle 8-Way Symmetry',
  });

  add(SUB4, {
    questionText: 'A circle is centered at (xc, yc) = (2, 5). If the Midpoint Circle Algorithm computes a first-octant offset `(x, y) = (3, 7)`, which of the following is NOT one of the 8 symmetric points on this circle?',
    correctText: '(7, 3)',
    distractors: [
      { text: '(5, 12)', whyWrong: '(xc + x, yc + y) = (2 + 3, 5 + 7) = (5, 12) IS on the circle.' },
      { text: '(9, 8)', whyWrong: '(xc + y, yc + x) = (2 + 7, 5 + 3) = (9, 8) IS on the circle.' },
      { text: '(−5, 2)', whyWrong: '(xc − y, yc − x) = (2 − 7, 5 − 3) = (−5, 2) IS on the circle.' },
    ],
    explanation: 'The 8 symmetric points around `(xc, yc) = (2, 5)` for `(x, y) = (3, 7)` are `(2±3, 5±7)` = `(5,12), (5,-2), (-1,12), (-1,-2)` and `(2±7, 5±3)` = `(9,8), (9,2), (-5,8), (-5,2)`. The point `(7, 3)` forgot to add the center `(2, 5)` (its squared distance to (2,5) is 25 + 4 = 29 ≠ 3² + 7² = 58).',
    conceptSummary: 'Always add the center `(xc, yc)` to all 8 offsets `(±x, ±y)` and `(±y, ±x)` after computing around the origin.',
    example: 'Checking `(9, 8)`: `(9−2)² + (8−5)² = 49 + 9 = 58 = 3² + 7²`.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Circle Symmetry Offset Numerical',
  });

  add(SUB4, {
    questionText: 'In the Midpoint Circle Algorithm starting at (0, r) for an integer radius r, what is the exact initial decision parameter p₀ and its standard integer approximation?',
    correctText: 'Exact p₀ = 5/4 − r, rounded to integer p₀ = 1 − r',
    distractors: [
      { text: 'Exact p₀ = 1/4 − r, rounded to integer p₀ = −r', whyWrong: 'Evaluating f_circle(1, r − 1/2) = 1² + (r − 1/2)² − r² = 1 − r + 1/4 = 5/4 − r, not 1/4 − r.' },
      { text: 'Exact p₀ = 3 − 2r, rounded to integer p₀ = 3 − 2r', whyWrong: '3 − 2r is Bresenham’s circle initial parameter (scaled by 2), whereas Midpoint Circle uses 5/4 − r ≈ 1 − r.' },
      { text: 'Exact p₀ = r² − 1, rounded to integer p₀ = r − 1', whyWrong: 'p₀ is linear in r (negative for r > 1), not quadratic.' },
    ],
    explanation: 'The circle function is `f(x, y) = x² + y² − r²`. Starting at `(0, r)`, the first midpoint is `(1, r − 1/2)`. Substituting gives `p₀ = 1² + (r − 1/2)² − r² = 1 + r² − r + 1/4 − r² = 5/4 − r`. Because all increments (`2x+1`, `−2y`) are integers, comparing `p < 0` with `p₀ = 1 − r` gives identical integer decisions for integer `r`.',
    conceptSummary: 'Midpoint Circle starting at (0, r): exact p₀ = 5/4 − r -> integer p₀ = 1 − r (for integer radius r).',
    example: 'For r = 10, p₀ = 1 − 10 = −9.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Circle Initial Parameter',
  });

  add(SUB4, {
    questionText: 'Using the Midpoint Circle Algorithm for a circle centered at (0, 0) with radius r = 10, what are the initial decision parameter p₀ and the first four computed pixels after (0, 10)?',
    correctText: 'p₀ = −9; pixels: (1, 10), (2, 10), (3, 10), (4, 9)',
    distractors: [
      { text: 'p₀ = −9; pixels: (1, 10), (2, 10), (3, 9), (4, 9)', whyWrong: 'Before step 3, p₂ = −1 < 0, so y stays 10 at x = 3 -> (3, 10), and only becomes positive (p₃ = +6) afterwards.' },
      { text: 'p₀ = −10; pixels: (1, 9), (2, 9), (3, 8), (4, 8)', whyWrong: 'p₀ = 1 − 10 = −9 < 0, and negative p keeps y unchanged (not decremented).' },
      { text: 'p₀ = 9; pixels: (1, 9), (2, 8), (3, 7), (4, 6)', whyWrong: 'p₀ = 1 − r = −9, not +9.' },
    ],
    explanation: 'Start: (0, 10), p₀ = 1 − 10 = −9.\n• k=0: p₀ = −9 < 0 -> (1, 10), p₁ = −9 + 2(1) + 1 = −6.\n• k=1: p₁ = −6 < 0 -> (2, 10), p₂ = −6 + 2(2) + 1 = −1.\n• k=2: p₂ = −1 < 0 -> (3, 10), p₃ = −1 + 2(3) + 1 = +6.\n• k=3: p₃ = +6 ≥ 0 -> (4, 9), p₄ = 6 + 2(4) + 1 − 2(9) = −3.',
    conceptSummary: 'Midpoint Circle update: x += 1; if p < 0: p += 2x + 1; else: y -= 1, p += 2x + 1 − 2y.',
    example: 'This r = 10 trace is the classic Hearn & Baker worked Midpoint Circle example.',
    difficulty: 'Difficult',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Circle Numerical',
  });

  add(SUB4, {
    questionText: 'In the Midpoint Circle Algorithm for radius r = 8 centered at the origin, what are p₀, the first pixel plotted after (0, 8), and p₁?',
    correctText: 'p₀ = −7, pixel = (1, 8), p₁ = −4',
    distractors: [
      { text: 'p₀ = −7, pixel = (1, 7), p₁ = −18', whyWrong: 'Because p₀ = −7 < 0, the midpoint is inside the circle, so y remains 8 -> (1, 8).' },
      { text: 'p₀ = −8, pixel = (1, 8), p₁ = −5', whyWrong: 'p₀ = 1 − r = 1 − 8 = −7, not −8.' },
      { text: 'p₀ = −7, pixel = (1, 8), p₁ = −5', whyWrong: 'p₁ = p₀ + 2x₁ + 1 = −7 + 2(1) + 1 = −4, not −5.' },
    ],
    explanation: 'For r = 8: p₀ = 1 − 8 = −7. Since p₀ < 0, increment x to 1 and keep y = 8 -> pixel (1, 8). Update p₁ = p₀ + 2(1) + 1 = −7 + 3 = −4.',
    conceptSummary: 'At the first step from (0, r) with r > 1, p₀ = 1 − r < 0 always yields (1, r) and p₁ = 4 − r.',
    example: 'Check: for r = 8, p₁ = 4 − 8 = −4; for r = 10, p₁ = 4 − 10 = −6.',
    difficulty: 'Moderate',
    category: 'Expected Examination',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Circle Numerical',
  });

  add(SUB4, {
    questionText: 'What is the loop termination condition for the Midpoint Circle Algorithm when tracing the octant starting at (0, r)?',
    correctText: 'Stop when x ≥ y (continue while x < y)',
    distractors: [
      { text: 'Stop when y = 0', whyWrong: 'Stopping at y = 0 traces an entire 90° quadrant (2 octants), doing twice the necessary work.' },
      { text: 'Stop when x = r', whyWrong: 'x reaches r at (r, 0), which is a full 90° quadrant rather than one 45° octant.' },
      { text: 'Stop when pₖ ≥ 0 for the first time', whyWrong: 'pₖ changes sign multiple times along the octant; it is not the loop stopping condition.' },
    ],
    explanation: 'Starting at `(0, r)` (angle 90°) and incrementing `x` while decrementing `y`, the algorithm reaches the 45° octant boundary when `x = y`. Once `x ≥ y`, the entire first octant has been computed and 8-way symmetry covers the full circle.',
    conceptSummary: 'Midpoint Circle loops while `x < y` (covering 90° down to 45°).',
    example: 'For r = 10, the octant ends at (7, 7) since 7² + 7² = 98 ≈ 100.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Circle Termination',
  });

  add(SUB4, {
    questionText: 'Why is the straightforward Cartesian equation $y = \\pm\\sqrt{r^2 - x^2}$ NOT used in practice to scan-convert circles?',
    correctText: 'It requires expensive square-root calculations at each step AND produces uneven pixel spacing (large vertical gaps near x = ±r where slope becomes steep).',
    distractors: [
      { text: 'It only draws ellipses and cannot represent a true circle.', whyWrong: 'Mathematically it represents a true circle; the issues are computational cost and nonuniform sampling.' },
      { text: 'It fails to work for integer radii.', whyWrong: 'The equation holds for any positive radius, integer or real.' },
      { text: 'It violates 4-way symmetry.', whyWrong: 'The ± sign explicitly reflects across the x-axis; the flaw is uneven spacing and slow square roots.' },
    ],
    explanation: 'Stepping x by 1 unit and computing $y = \\sqrt{r^2 - x^2}$ requires slow floating-point multiplications and square roots, and because the circle becomes nearly vertical near `x = ±r`, adjacent pixels separate vertically into visible gaps.',
    conceptSummary: 'Direct Cartesian circle plotting suffers from expensive `sqrt()` calls and severe vertical gaps near x = ±r.',
    example: 'For r = 10, at x = 9 -> y = 4.36 and at x = 10 -> y = 0, leaving a 4-pixel vertical gap!',
    difficulty: 'Easy',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Circle Algorithm Comparison',
  });

  add(SUB4, {
    questionText: 'Why does the Midpoint Ellipse Algorithm use 4-way symmetry instead of 8-way symmetry (for $r_x \\neq r_y$)?',
    correctText: 'An axis-aligned ellipse is symmetric across the x-axis and y-axis, but NOT symmetric across the diagonal lines y = x and y = −x when $r_x \\neq r_y$.',
    distractors: [
      { text: 'Because ellipses have 4 focal points.', whyWrong: 'An ellipse has 2 foci, not 4; symmetry comes from even powers x² and y².' },
      { text: 'Because ellipses cannot be centered at the origin.', whyWrong: 'Standard ellipses are computed centered at the origin and translated to (xc, yc).' },
      { text: 'Because the Midpoint algorithm only works in integer quadrants.', whyWrong: 'The Midpoint Circle algorithm uses octants; ellipses lack diagonal symmetry whenever semi-axes differ.' },
    ],
    explanation: 'In $\\frac{x^2}{r_x^2} + \\frac{y^2}{r_y^2} = 1$, replacing $(x, y)$ with $(\\pm x, \\pm y)$ preserves the equation (4-way quadrant symmetry), but swapping $x$ and $y$ does NOT preserve it unless $r_x = r_y$. Hence an entire first quadrant must be traced.',
    conceptSummary: 'Axis-aligned ellipses have 4-way quadrant symmetry `(±x, ±y)`, NOT 8-way symmetry.',
    example: 'If (4, 0) lies on an ellipse with rx = 4, ry = 2, then (0, 4) does NOT lie on the ellipse.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Ellipse Symmetry',
  });

  add(SUB4, {
    questionText: 'In the Midpoint Ellipse Algorithm, the first quadrant is split into Region 1 and Region 2. What exact condition marks the transition from Region 1 to Region 2?',
    correctText: 'The slope reaches −1, which occurs when $2 r_y^2 x \\ge 2 r_x^2 y$',
    distractors: [
      { text: 'When x = y (45° line)', whyWrong: 'The slope of an ellipse at x = y is NOT −1 when $r_x \\neq r_y$; slope is $-\\frac{r_y^2 x}{r_x^2 y}$.' },
      { text: 'When x = r_x / 2', whyWrong: 'The slope −1 point depends on both $r_x$ and $r_y$, specifically where $r_y^2 x = r_x^2 y$.' },
      { text: 'When y = 0', whyWrong: 'y = 0 is the end of Region 2, not the boundary between Region 1 and Region 2.' },
    ],
    explanation: 'For $f(x, y) = r_y^2 x^2 + r_x^2 y^2 - r_x^2 r_y^2 = 0$, the tangent slope is $\\frac{dy}{dx} = -\\frac{2 r_y^2 x}{2 r_x^2 y}$. In Region 1, $|\\text{slope}| < 1$ (unit steps in x) while $2r_y^2 x < 2r_x^2 y$. Once $2r_y^2 x \\ge 2r_x^2 y$, $|\\text{slope}| \\ge 1$, switching to Region 2 (unit steps in y).',
    conceptSummary: 'Midpoint Ellipse switches from Region 1 (step x) to Region 2 (step y) when $2 r_y^2 x \\ge 2 r_x^2 y$ (slope = −1).',
    example: 'For rx = 8, ry = 6, Region 1 continues while 72x < 128y (i.e., 9x < 16y).',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Midpoint Ellipse Regions',
  });

  add(SUB4, {
    questionText: 'What is the initial decision parameter $p_{1,0}$ for Region 1 (starting at $(0, r_y)$) in the Midpoint Ellipse Algorithm?',
    correctText: '$p_{1,0} = r_y^2 - r_x^2 r_y + \\frac{1}{4} r_x^2$',
    distractors: [
      { text: '$p_{1,0} = r_x^2 - r_y^2 r_x + \\frac{1}{4} r_y^2$', whyWrong: 'This swaps $r_x$ and $r_y$; starting at $(0, r_y)$ evaluates $f(1, r_y - 1/2)$.' },
      { text: '$p_{1,0} = 1 - r_x - r_y$', whyWrong: 'This confuses the linear circle parameter $1 - r$ with the quadratic ellipse function.' },
      { text: '$p_{1,0} = 2 r_y - r_x$', whyWrong: 'This resembles Bresenham’s line formula rather than the ellipse decision parameter.' },
    ],
    explanation: 'Substituting the first Region-1 midpoint $(1, r_y - 1/2)$ into $f_{ellipse}(x, y) = r_y^2 x^2 + r_x^2 y^2 - r_x^2 r_y^2$ gives: $r_y^2(1) + r_x^2(r_y^2 - r_y + 1/4) - r_x^2 r_y^2 = r_y^2 - r_x^2 r_y + \\frac{1}{4} r_x^2$.',
    conceptSummary: 'Midpoint Ellipse Region 1 starts at $(0, r_y)$ with $p_{1,0} = r_y^2 - r_x^2 r_y + 0.25 r_x^2$.',
    example: 'For rx = 8, ry = 6: $p_{1,0} = 36 - 64(6) + 16 = 36 - 384 + 16 = -332$.',
    difficulty: 'Difficult',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Midpoint Ellipse Parameter',
  });

  add(SUB4, {
    questionText: 'In the Scan-Line Polygon Fill algorithm, what are the two primary data structures used to avoid checking every polygon edge on every scan line?',
    correctText: 'Sorted Edge Table (ET / Bucket-Sorted Edge Table) and Active Edge Table (AET)',
    distractors: [
      { text: 'Priority Heap and Adjacency Matrix', whyWrong: 'Adjacency matrices represent general graphs, not scan-line y-bucketed edge intersections.' },
      { text: 'Binary Space Partition (BSP) Tree and Z-Buffer', whyWrong: 'BSP trees and Z-buffers are 3D hidden-surface removal structures, not 2D scan-line polygon fill tables.' },
      { text: 'Color Lookup Table (LUT) and Display List', whyWrong: 'LUT maps colors and display lists store vector commands; scan-line fill relies on ET and AET.' },
    ],
    explanation: 'The Edge Table (ET) groups non-horizontal polygon edges into buckets indexed by their minimum y-coordinate (`y_min`), storing `y_max`, `x_of_ymin`, and inverse slope `1/m`. As the scan line moves upward, edges entering at `y` move into the Active Edge Table (AET), sorted by `x`, and edges reaching `y_max` are removed.',
    conceptSummary: 'Scan-Line Polygon Fill uses Edge Table (ET, bucketed by y_min) and Active Edge Table (AET, sorted by current x).',
    example: 'For each scan line, pairs of sorted x-intersections in the AET define horizontal interior spans to fill.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Scan-Line Polygon Fill',
  });

  add(SUB4, {
    questionText: 'In the Scan-Line Polygon Fill algorithm, how is the x-intersection of an active edge updated from scan line $y_k$ to the next scan line $y_{k+1} = y_k + 1$ using edge coherence?',
    correctText: '$x_{k+1} = x_k + \\frac{1}{m}$ (where $m = \\frac{\\Delta y}{\\Delta x}$ is the edge slope)',
    distractors: [
      { text: '$x_{k+1} = x_k + m$', whyWrong: 'Since $\\Delta y = 1$, $\\Delta x = \\Delta y / m = 1/m$, NOT $m$.' },
      { text: '$x_{k+1} = x_k \\times m$', whyWrong: 'Edge coherence is an additive increment by inverse slope $1/m$, not multiplication.' },
      { text: '$x_{k+1} = x_k - m$', whyWrong: 'Adding inverse slope $1/m = \\Delta x / \\Delta y$ works for both positive and negative slopes.' },
    ],
    explanation: 'From the line equation $y_{k+1} - y_k = m(x_{k+1} - x_k)$ with $y_{k+1} - y_k = 1$, we get $x_{k+1} = x_k + 1/m$. This incremental update (edge coherence) eliminates solving line intersection equations from scratch on every scan line.',
    conceptSummary: 'Scan-line edge coherence: increment each AET edge’s x-intercept by `1/m = dx/dy` per scan line.',
    example: 'An edge with dx = 2, dy = 4 has 1/m = 0.5, so its x-intercept increases by 0.5 on each upward scan line.',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Scan-Line Edge Coherence',
  });

  add(SUB4, {
    questionText: 'In Scan-Line Polygon Filling, why are horizontal edges excluded from the Edge Table (ET), and how are shared vertices between two monotonically increasing/decreasing edges handled?',
    correctText: 'Horizontal edges are ignored (their endpoints are already covered by adjacent edges), and at a monotonic vertex the lower edge’s y_max is shortened by 1 so the vertex is counted once instead of twice.',
    distractors: [
      { text: 'Horizontal edges are stored twice in the ET, and all vertices are counted twice.', whyWrong: 'Horizontal edges have slope 0 (1/m = ∞) and cannot be stored in ET; counting monotonic vertices twice breaks odd-even fill parity!' },
      { text: 'Horizontal edges are tilted by 1 degree, and local minimum/maximum vertices are deleted.', whyWrong: 'Tilting edges distorts geometry; local extrema (V-shaped/Λ-shaped vertices) MUST be counted twice (even parity) while monotonic vertices are counted once.' },
      { text: 'Only horizontal edges are stored in the AET, while vertical edges are ignored.', whyWrong: 'Vertical edges have 1/m = 0 and ARE stored in the ET/AET; horizontal edges are skipped.' },
    ],
    explanation: 'Horizontal edges have `1/m = ∞` and are excluded from ET. At a shared vertex: if both incident edges lie on the SAME side of the scan line (local min/max like a V or Λ), counting 2 intersections preserves even parity. If one edge goes up and the other goes down (monotonic), counting 2 would invert parity, so the lower edge is shortened by 1 scan line (`y_max − 1`).',
    conceptSummary: 'Ignore horizontal edges; count local extrema twice (2 intersections) and shorten lower edge by 1 at monotonic vertices (1 intersection).',
    example: 'At the side vertex of a diamond, one edge goes below and one goes above (monotonic), so shortening the lower edge yields 1 clean crossing.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Scan-Line Vertex Parity',
  });

  add(SUB4, {
    questionText: 'How does the Odd-Even (Parity) rule determine whether a point P lies inside a polygon?',
    correctText: 'Draw a ray from P to infinity in any direction (not passing through a vertex): if it crosses an ODD number of polygon edges, P is inside; if EVEN, P is outside.',
    distractors: [
      { text: 'If the ray crosses an EVEN number of edges, P is inside; if ODD, P is outside.', whyWrong: 'Zero crossings is even and obviously outside; 1 crossing is odd and inside.' },
      { text: 'Sum the interior angles of all vertices; if odd, P is inside.', whyWrong: 'Odd-Even rule counts ray-edge intersections, not vertex angles.' },
      { text: 'Check whether x + y of point P is an odd integer.', whyWrong: 'Pixel coordinate parity has nothing to do with polygon containment.' },
    ],
    explanation: 'The Odd-Even (or Parity / Jordan Curve) rule shoots a ray from test point P to a distant outside point. Each crossing toggles between outside and inside, so an odd crossing count means P is interior and an even count means P is exterior.',
    conceptSummary: 'Odd-Even rule: odd ray-edge crossings -> inside; even crossings -> outside.',
    example: 'For a 5-pointed self-intersecting star, the central pentagon crosses 2 edges to the outside (even), so Odd-Even classifies the center as OUTSIDE.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Odd-Even Inside-Outside Test',
  });

  add(SUB4, {
    questionText: 'For a standard 5-pointed self-intersecting star polygon, how do the Odd-Even rule and the Non-Zero Winding Number rule differ at the central pentagonal region?',
    correctText: 'Odd-Even classifies the center as OUTSIDE (2 crossings = even), whereas Non-Zero Winding Number classifies the center as INSIDE (winding number = ±2 ≠ 0).',
    distractors: [
      { text: 'Both rules classify the central pentagon as OUTSIDE.', whyWrong: 'With consistent edge direction around the star, both crossed edges have the same direction, giving winding number +2 (or −2) ≠ 0 -> INSIDE.' },
      { text: 'Odd-Even classifies the center as INSIDE, whereas Non-Zero Winding classifies it as OUTSIDE.', whyWrong: 'This reverses the two rules: 2 is even (outside for Odd-Even) and non-zero (inside for Winding Number).' },
      { text: 'Neither rule can be applied to self-intersecting polygons.', whyWrong: 'Distinguishing interior regions of self-intersecting polygons is the exact reason both rules are defined.' },
    ],
    explanation: 'A ray from the center of a 5-pointed star crosses two directed edges moving in the same cross-direction. Odd-Even sees 2 crossings (even -> exterior, leaving a hollow center). Non-Zero Winding adds +1 + 1 = +2 ≠ 0 (interior, filling the entire star solidly).',
    conceptSummary: 'Self-intersecting 5-point star center: Odd-Even -> Outside (hollow); Non-Zero Winding -> Inside (solid).',
    example: 'SVG `fill-rule="evenodd"` leaves the star center hollow, while `fill-rule="nonzero"` fills it solid.',
    difficulty: 'Difficult',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Winding Number vs Odd-Even',
  });

  add(SUB4, {
    questionText: 'What is the fundamental difference between the Boundary-Fill algorithm and the Flood-Fill algorithm?',
    correctText: 'Boundary-Fill fills an area until it hits a single specified boundary color, whereas Flood-Fill replaces a contiguous region of a specified interior (old) color regardless of how many colors form the boundary.',
    distractors: [
      { text: 'Boundary-Fill works only on 3D spheres, whereas Flood-Fill works only on 2D rectangles.', whyWrong: 'Both are 2D raster seed-fill algorithms for arbitrary closed regions.' },
      { text: 'Flood-Fill cannot use 4-connected neighborhoods, whereas Boundary-Fill can.', whyWrong: 'Both Boundary-Fill and Flood-Fill have 4-connected and 8-connected versions.' },
      { text: 'Boundary-Fill never uses recursion or a stack, whereas Flood-Fill always requires a GPU.', whyWrong: 'Both are classically implemented recursively or with an explicit pixel stack on a CPU.' },
    ],
    explanation: 'Boundary-Fill starts at a seed pixel and paints neighbors until it encounters a single uniform `boundaryColor`. If a polygon’s edges have multiple different colors, Boundary-Fill leaks out; Flood-Fill solves this by replacing all contiguous pixels matching `oldInteriorColor` with `newFillColor`.',
    conceptSummary: 'Boundary-Fill stops at ONE `boundaryColor`; Flood-Fill replaces contiguous `oldColor` (handles multi-colored boundaries).',
    example: 'The paint-bucket tool in MS Paint uses Flood-Fill so it stops cleanly against edges of any color.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Boundary-Fill vs Flood-Fill',
  });

  add(SUB4, {
    questionText: 'What happens if an 8-connected Boundary-Fill algorithm is used to fill a region whose boundary is only 4-connected (with diagonally touching corner pixels and no overlapping horizontal/vertical pixels)?',
    correctText: 'The 8-connected fill can leak diagonally outside the boundary; conversely, a 4-connected fill may fail to fill narrow diagonal corners inside the region.',
    distractors: [
      { text: 'The 8-connected fill always stops safely inside any single-pixel boundary.', whyWrong: 'Because 8-connected checks diagonal neighbors `(x±1, y±1)`, it jumps straight across a purely diagonal boundary gap.' },
      { text: 'The 4-connected fill leaks through diagonal gaps, whereas 8-connected never leaks.', whyWrong: '4-connected only steps N/S/E/W, so it CANNOT jump across a diagonal gap; 8-connected CAN leak through it.' },
      { text: 'Neither 4-connected nor 8-connected checks the seed pixel.', whyWrong: 'Both algorithms begin at the interior seed pixel (x, y).' },
    ],
    explanation: 'A 4-connected algorithm checks only `(x±1, y)` and `(x, y±1)`, so it stays trapped inside a thin diagonal boundary but may leave diagonally pinched interior pockets unfilled. An 8-connected algorithm also checks `(x±1, y±1)`, filling diagonal corners cleanly but leaking out if the boundary only touches diagonally.',
    conceptSummary: '4-connected = N/S/E/W (safe against diagonal leaks, may miss diagonal pockets); 8-connected = includes diagonals (fills pockets, may leak across thin diagonal edges).',
    example: 'If boundary pixels sit at (5,6) and (6,5), an 8-connected fill at (5,5) jumps diagonally straight to (6,6) outside!',
    difficulty: 'Moderate',
    category: 'Conceptual',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: '4-Connected vs 8-Connected Fill',
  });

  add(SUB4, {
    questionText: 'Why can naive recursive implementations of Boundary-Fill and Flood-Fill crash on large regions, and how is this fixed in practice?',
    correctText: 'Deep per-pixel recursion causes Call Stack Overflow; it is fixed by using an explicit heap stack/queue or horizontal scan-line seed-fill spans.',
    distractors: [
      { text: 'Recursion causes floating-point division by zero; fixed by using Bresenham’s algorithm.', whyWrong: 'Seed fill uses only integer pixel coordinates and color comparisons, never division.' },
      { text: 'Recursion cannot visit negative coordinates; fixed by converting to polar coordinates.', whyWrong: 'Raster screen coordinates are non-negative integers; the issue is stack depth proportional to pixel count.' },
      { text: 'Recursion works only on 1-bit bitmaps; fixed by adding a LUT.', whyWrong: 'Recursion works on any color depth; the practical limit is stack memory.' },
    ],
    explanation: 'Filling a 1000 × 1000 region recursively can push up to 1,000,000 stack frames onto the call stack, immediately triggering a stack overflow. Scan-line seed fill fills entire horizontal spans at once and pushes only one seed per adjacent span onto an explicit stack, slashing memory usage dramatically.',
    conceptSummary: 'Recursive pixel seed-fill risks stack overflow -> use iterative scan-line seed fill with an explicit stack.',
    example: 'Filling a 500×500 square needs up to 250,000 recursive calls, whereas scan-line seed fill pushes fewer than 500 span seeds.',
    difficulty: 'Moderate',
    category: 'Application-Based',
    sourceReference: SRC_HB,
    priority: 'Medium',
    conceptTag: 'Seed Fill Stack Overflow',
  });

  add(SUB4, {
    questionText: 'Which of the following correctly defines a Convex Polygon versus a Concave Polygon in computer graphics?',
    correctText: 'In a convex polygon, all interior angles are ≤ 180° and any line segment joining two interior points lies entirely inside; a concave polygon has at least one interior angle > 180°.',
    distractors: [
      { text: 'A convex polygon always has an even number of vertices, whereas a concave polygon always has an odd number.', whyWrong: 'A triangle (3 vertices) is convex, and a 4-vertex arrowhead is concave — vertex parity is irrelevant.' },
      { text: 'A concave polygon has all interior angles < 90°, whereas a convex polygon has angles > 180°.', whyWrong: 'This reverses the angle property; convex polygons have all interior angles ≤ 180°.' },
      { text: 'A scan line can intersect a convex polygon at four or more edges simultaneously.', whyWrong: 'A scan line intersects a convex polygon at most twice (one span); intersecting 4+ edges happens only in concave polygons.' },
    ],
    explanation: 'In a convex polygon, every interior angle is ≤ 180°, every line segment connecting any two interior points stays completely inside, and cross products of consecutive edge vectors all have the same sign. A concave polygon has at least one reflex angle (> 180°), causing sign reversals in consecutive edge cross products.',
    conceptSummary: 'Convex: all interior angles ≤ 180° (same cross-product sign for all consecutive edges). Concave: ≥ 1 interior angle > 180°.',
    example: 'Triangles and rectangles are always convex; a Pac-Man or star shape is concave and is often tessellated into convex triangles for rendering.',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: SRC_HB,
    priority: 'High',
    conceptTag: 'Convex vs Concave Polygons',
  });

  assert.equal(qs.length, 100, `Expected 100 questions in ch13-part1, got ${qs.length}`);
  return qs;
}
