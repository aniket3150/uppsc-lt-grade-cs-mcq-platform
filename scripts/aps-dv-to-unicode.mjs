// Deterministic APS-DV-Priyanka / DV-TTSurekh (C-DAC ISM) -> Unicode Devanagari converter.
// Verified directly against all 624 pages of the source PDF (both WinAnsi & MacRoman bold subsets).

function normalizeSubsetVariants(text) {
  return text
    .replace(/\]/g, '')        // invisible kerning spacer inside APS-DV runs (e.g., ef]he&‚p]ce)
    .replace(/\u201A/g, 'â')   // ke‚e -> keâe (का), ke‚es[ -> keâes[ (कोड), He‚e@ce& -> Heâe@ce& (फॉर्म)
    .replace(/\u0178/g, 'Ù')   // efke‚Ÿee -> efkeâÙee (किया), Ÿeespevee -> Ùeespevee (योजना)
    .replace(/\{ÿ\}/g, '{∅}')  // empty set notation
    .replace(/\u00FF/g, 'Ø')   // ÿeMveeW -> ØeMveeW (प्रश्नों), ÿeke‚ej -> Øekeâej (प्रकार)
    .replace(/¤he/g, '™he')    // ¤he -> रूप (before ¤ -> Û)
    .replace(/Æhe/g, '™he')    // Æhe -> रूप
    .replace(/§he/g, '™he')    // yeng§helee -> बहुरूपता
    .replace(/\u00A4/g, 'Û')   // mebj¤evee -> mebjÛevee (संरचना), met¤evee -> metÛevee (सूचना)
    .replace(/\u2044/g, 'Ú')   // ef⁄heer -> efÚheer (छिपी), het⁄s -> hetÚs (पूछे)
    .replace(/Le\u00B4/g, 'Le^') // Le´s[ -> थ्रेड (before ´ -> «)
    .replace(/ye\u00B4/g, 'ye^') // ye´s[ -> ब्रेड, ueeFye´sjer -> लाइब्रेरी
    .replace(/Le«/g, 'Le^')
    .replace(/ye«/g, 'ye^')
    .replace(/\u00B4/g, '«')   // ´eehe‚ -> «eeheâ (ग्राफ), ÿees´eeefcebie -> Øees«eeefcebie (प्रोग्रामिंग)
    .replace(/\u00AF/g, 'ø')   // cesve¯esâce -> cesveøesâce (मेनफ्रेम), ¯eW‚[ -> फ्रेंड
    // ‰ is 'ä' (half-क/फ hook) ONLY directly after ke/he/He/›e/øe (not after '=' like he=‰ = पृष्ठ!)
    .replace(/([khH›ø]e[swWQgtbx]?)\u2030/g, '$1ä')
    .replace(/\u221E/g, '°')   // F∞lece -> F°lece (इष्टतम)
    .replace(/\u2248/g, 'Å')   // G≈ece -> GÅece (उद्यम), Ÿee≈eef¤⁄ke‚ -> ÙeeÅeefÛÚkeâ (यादृच्छिक)
    .replace(/\u00CA/g, 'æ')   // efmeÊevle -> efmeæevle (सिद्धान्त)
    .replace(/\u2019/g, 'Õ')   // efJe’emeveerÙelee -> efJeÕemeveerÙelee (विश्वसनीयता)
    .replace(/\u00DA(?=[ae](?!f))/g, 'ò') // GÚej -> Gòej (उत्तर), GhejesÚeâ -> उपरोक्त, while ÚefJe -> छवि!
    .replace(/Ã\[/g, 'Ì[')     // hesÃ[ -> पेड़, peesÃ[ -> जोड़
    .replace(/Ã\{/g, 'Ì{')     // yeÃ{elee -> बढ़ाता
    .replace(/fles/g, 'ßes')   // flesCeer -> श्रेणी
    .replace(/Š/g, ':')        // DevleŠ -> अंतः
    .replace(/\uF016/g, '');
}

const ORDERED_TOKENS = [
  // Pre-positioned short-i matras (moved AFTER following consonant cluster in post-pass)
  ['ef', '\uE001'], // ि
  ['eE', '\uE003'], // िं (e.g., jeGeEšie -> राउटिंग, DeesJejueeseE[ie -> ओवरलोडिंग)

  // Independent vowels
  ['Deew', 'औ'],
  ['Dees', 'ओ'],
  ['Dee@', 'ऑ'],
  ['DeeW', 'ओं'],
  ['DeeB', 'आँ'],
  ['Dee', 'आ'],
  ['DeW', 'अं'],
  ['DeB', 'अँ'],
  ['De', 'अ'],
  ['F&', 'ई'],
  ['F', 'इ'],
  ['Ss', 'ऐ'],
  ['S', 'ए'],
  ['G', 'उ'],
  ['T', 'ऊ'],
  ['E', 'ऋ'],

  // Nukta consonants (both post- and pre-positioned nukta variants in APS-DV)
  ['Ìkeâ', 'क़'],
  ['Ãkeâ', 'क़'],
  ['keâÌ', 'क़'],
  ['KeÌ', 'ख़'],
  ['ieÌ', 'ग़'],
  ['Ìpe', 'ज़'],
  ['Ãpe', 'ज़'],
  ['peÌ', 'ज़'],
  ['ÌHeâ', 'फ़'],
  ['ÃHeâ', 'फ़'],
  ['Ìheâ', 'फ़'],
  ['Ãheâ', 'फ़'],
  ['ÌHeä', 'फ़्'],
  ['ÃHeä', 'फ़्'],
  ['Ìheä', 'फ़्'],
  ['Ãheä', 'फ़्'],
  ['HeâÌ', 'फ़'],
  ['heâÌ', 'फ़'],
  ['Ì[', 'ड़'],
  ['Ì{', 'ढ़'],

  // Hooked letters (क, फ, क्र, फ्र) with middle matra / anusvara / reph BEFORE â/ä hook!
  // --- क (ke...â) ---
  ['keg&â', 'कु\uE002'],
  ['ke&gâ', 'कु\uE002'],
  ['kegbâ', 'कुं'],
  ['kebgâ', 'कुं'],
  ['kegBâ', 'कुँ'],
  ['ketbâ', 'कूं'],
  ['kesbâ', 'कें'],
  ['kewbâ', 'कैं'],
  ['keb&â', 'कं\uE002'],
  ['ke&bâ', 'कं\uE002'],
  ['kebâ', 'कं'],
  ['keBâ', 'कँ'],
  ['kesâ', 'के'],
  ['kewâ', 'कै'],
  ['keWâ', 'कें'],
  ['keQâ', 'कैं'],
  ['kegâ', 'कु'],
  ['ketâ', 'कू'],
  ['ke=â', 'कृ'],
  ['kexâ', 'के\uE002'],
  ['ke&â', 'क\uE002'],
  ['keâ&', 'क\uE002'],
  ['keâes', 'को'],
  ['keâew', 'कौ'],
  ['keâeW', 'कों'],
  ['keâer', 'की'],
  ['keâeR', 'कीं'],
  ['keâe@', 'कॉ'],
  ['keâe', 'का'],
  ['keâ', 'क'],
  ['keä', 'क्'],

  // --- फ (he...â / He...â) ---
  ['hegbâ', 'फुं'],
  ['hetbâ', 'फूं'],
  ['hesbâ', 'फें'],
  ['hewbâ', 'फैं'],
  ['hebâ', 'फं'],
  ['heBâ', 'फँ'],
  ['hesâ', 'फे'],
  ['hewâ', 'फै'],
  ['heWâ', 'फें'],
  ['heQâ', 'फैं'],
  ['hegâ', 'फु'],
  ['hetâ', 'फू'],
  ['he=â', 'फृ'],
  ['hexâ', 'फे\uE002'],
  ['he&â', 'फ\uE002'],
  ['heâ&', 'फ\uE002'],
  ['heâes', 'फो'],
  ['heâew', 'फौ'],
  ['heâeW', 'फों'],
  ['heâer', 'फी'],
  ['heâe@', 'फॉ'],
  ['heâe', 'फा'],
  ['heâ', 'फ'],
  ['heä', 'फ्'],

  ['Hegbâ', 'फुं'],
  ['Hetbâ', 'फूं'],
  ['Hesbâ', 'फें'],
  ['Hewbâ', 'फैं'],
  ['Hebâ', 'फं'],
  ['HeBâ', 'फँ'],
  ['Hesâ', 'फे'],
  ['Hewâ', 'फै'],
  ['HeWâ', 'फें'],
  ['HeQâ', 'फैं'],
  ['Hegâ', 'फु'],
  ['Hetâ', 'फू'],
  ['He=â', 'फृ'],
  ['Hexâ', 'फे\uE002'],
  ['He&â', 'फ\uE002'],
  ['Heâ&', 'फ\uE002'],
  ['Heâes', 'फो'],
  ['Heâew', 'फौ'],
  ['HeâeW', 'फों'],
  ['Heâer', 'फी'],
  ['Heâe@', 'फॉ'],
  ['Heâe', 'फा'],
  ['Heâ', 'फ'],
  ['Heä', 'फ्'],

  // --- क्र (›e...â) ---
  ['›ebâ', 'क्रं'],
  ['›esâ', 'क्रे'],
  ['›ewâ', 'क्रै'],
  ['›eWâ', 'क्रें'],
  ['›egâ', 'क्रु'],
  ['›etâ', 'क्रू'],
  ['›eâes', 'क्रो'],
  ['›eâew', 'क्रौ'],
  ['›eâer', 'क्री'],
  ['›eâe', 'क्रा'],
  ['›eâ', 'क्र'],
  ['›eä', 'क्र्'],

  // --- फ्र (øe...â) ---
  ['øebâ', 'फ्रं'],
  ['øesâ', 'फ्रे'],
  ['øewâ', 'फ्रै'],
  ['øeWâ', 'फ्रें'],
  ['øeQâ', 'फ्रैं'],
  ['øegâ', 'फ्रु'],
  ['øetâ', 'फ्रू'],
  ['øeâes', 'फ्रो'],
  ['øeâer', 'फ्री'],
  ['øeâe', 'फ्रा'],
  ['øeâ', 'फ्र'],
  ['øeä', 'फ्र्'],

  // Other conjuncts
  ['«e', 'ग्र'],
  ['Øe', 'प्र'],
  ['ße', 'श्र'],
  ['$e', 'त्र'],
  ['#e', 'क्ष'],
  ['%e', 'ज्ञ'],
  ['òeâ', 'क्त'],
  ['òe', 'त्त'],
  ['Ve', 'न्न'],
  ['Æ', 'ट्ट'],
  ['ö', 'द्द'],
  ['æ', 'द्ध'],
  ['Å', 'द्य'],
  ['Õ', 'श्व'],
  ['‰', 'ष्ठ'],
  ['°', 'ष्ट'],
  ['™', 'रू'],
  ['Œ', 'स्त्र'],
  ['œ', 'स्र'],
  ['…', 'द्व'],
  ['Ü', 'द्व'],
  ['É', 'द्व'],
  ['Â', 'दृ'],
  ['Ë', '\uE002ं'],
  ['x', 'े\uE002'],
  ['a', 'ी\uE002'],

  // Standard full consonants (half + 'e')
  // IMPORTANT: In APS-DV-Priyanka, `ke` WITHOUT hook `â` is `व` (e.g., efkeefOe = विधि, vesške& = नेटवर्क, mee@HeäškesÙej = सॉफ्टवेयर)!
  ['ke', 'व'],
  ['Ke', 'ख'],
  ['ie', 'ग'],
  ['Ie', 'घ'],
  ['Ûe', 'च'],
  ['pe', 'ज'],
  ['Pe', 'झ'],
  ['Ce', 'ण'],
  ['le', 'त'],
  ['Le', 'थ'],
  ['Oe', 'ध'],
  ['ve', 'न'],
  ['he', 'प'],
  ['He', 'प'],
  ['ye', 'ब'],
  ['Ye', 'भ'],
  ['ce', 'म'],
  ['Ùe', 'य'],
  ['ue', 'ल'],
  ['Je', 'व'],
  ['Me', 'श'],
  ['<e', 'ष'],
  ['me', 'स'],

  // Standalone full consonants
  ['Ú', 'छ'],
  ['š', 'ट'],
  ['"', 'ठ'],
  ['[', 'ड'],
  ['{', 'ढ'],
  ['o', 'द'],
  ['j', 'र'],
  ['n', 'ह'],
  ['|', 'ळ'],

  // Half consonants
  ['k', 'व्'],
  ['K', 'ख्'],
  ['i', 'ग्'],
  ['I', 'घ्'],
  ['Û', 'च्'],
  ['p', 'ज्'],
  ['P', 'झ्'],
  ['C', 'ण्'],
  ['l', 'त्'],
  ['L', 'थ्'],
  ['O', 'ध्'],
  ['v', 'न्'],
  ['h', 'प्'],
  ['H', 'प्'],
  ['y', 'ब्'],
  ['Y', 'भ्'],
  ['c', 'म्'],
  ['Ù', 'य्'],
  ['u', 'ल्'],
  ['J', 'व्'],
  ['M', 'श्'],
  ['<', 'ष्'],
  ['m', 'स्'],
  ['#', 'क्ष्'],
  ['$', 'त्र्'],
  ['%', 'ज्ञ्'],
  ['ß', 'श्र्'],
  ['V', 'न्न्'],
  ['ò', 'त्त्'],
  ['ø', 'फ्र्'],
  ['›', 'क्र्'],
  ['«', 'ग्र्'],
  ['Ø', 'प्र्'],

  // Vowel signs (matras) & modifiers
  ['ew', 'ौ'],
  ['es', 'ो'],
  ['eW', 'ों'],
  ['e@', 'ॉ'],
  ['eB', 'ाँ'],
  ['er', 'ी'],
  ['eR', 'ीं'],
  ['R', 'ीं'],
  ['ea', 'ी\uE002'],
  ['e', 'ा'],
  ['r', 'ी'],
  ['g', 'ु'],
  ['t', 'ू'],
  ['=', 'ृ'],
  ['s', 'े'],
  ['w', 'ै'],
  ['W', 'ें'],
  ['Q', 'ैं'],
  ['@', 'ॉ'],
  ['b', 'ं'],
  ['B', 'ँ'],
  ['^', '्र'],
  ['Ç', '्र'],
  ['&', '\uE002'],
  ['f', '\uE001'],
  ['~', '।'],
];

const MAX_KEY_LEN = Math.max(...ORDERED_TOKENS.map(([k]) => k.length));
const TOKEN_MAP = new Map(ORDERED_TOKENS);

export function convertApsDvToUnicode(raw) {
  if (!raw) return '';
  const text = normalizeSubsetVariants(raw);

  // Greedy longest-match substitution
  let out = '';
  let i = 0;
  while (i < text.length) {
    let matched = false;
    const maxLen = Math.min(MAX_KEY_LEN, text.length - i);
    for (let len = maxLen; len >= 1; len--) {
      const sub = text.slice(i, i + len);
      if (TOKEN_MAP.has(sub)) {
        out += TOKEN_MAP.get(sub);
        i += len;
        matched = true;
        break;
      }
    }
    if (!matched) {
      out += text[i];
      i++;
    }
  }

  // Fix `ा` + vowel sign combinations & stray halant + aa-matra (which happens when a half consonant is followed by 'e' across split tokens)
  out = out
    .replace(/्ा/g, '')
    .replace(/ाे/g, 'ो')
    .replace(/ाै/g, 'ौ')
    .replace(/ाें/g, 'ों')
    .replace(/ाैं/g, 'ौं')
    .replace(/ाॉ/g, 'ॉ')
    .replace(/अा/g, 'आ')
    .replace(/एे/g, 'ऐ')
    .replace(/इ\uE002/g, 'ई')
    .replace(/ाी/g, 'ी');

  // Step 2: Reposition short-i matra (\uE001 -> ि) and short-i+anusvara (\uE003 -> िं)
  // Place AFTER the following consonant cluster, BEFORE any trailing anusvara (so \uE001 + कं -> किं!)
  const CONS = '[\\u0915-\\u0939\\u0958-\\u095F]\\u093C?';
  const CLUSTER = `(?:${CONS}\\u094D)*${CONS}`;
  out = out.replace(new RegExp(`\\uE001(${CLUSTER})`, 'g'), '$1ि');
  out = out.replace(new RegExp(`\\uE003(${CLUSTER})`, 'g'), '$1िं');
  out = out.replace(/\uE001/g, 'ि');
  out = out.replace(/\uE003/g, 'िं');

  // Step 3: Reposition reph (\uE002) BEFORE the preceding syllable (consonant cluster + matras/anusvara)
  const MATRAS = '[\\u093E-\\u094C\\u0901-\\u0903\\u094D]*';
  out = out.replace(new RegExp(`(${CLUSTER}${MATRAS})\\uE002`, 'g'), 'र्$1');
  out = out.replace(/([\u0904-\u0914][\u0901-\u0903]*)\uE002/g, 'र्$1');
  out = out.replace(/\uE002/g, 'र्');

  // Clean minor spacing & stray hook remnants
  out = out
    .replace(/र्\s+/g, 'र् ')
    .replace(/([क-ह])ा([ोौेैुूृिी])/g, '$1$2')
    .replace(/प्रâै/g, 'फ्रै')
    .replace(/प्रâे/g, 'फ्रे')
    .replace(/प्रâ/g, 'फ्र')
    .replace(/वâौ/g, 'कौ')
    .replace(/कॉâ/g, 'कॉ')
    .replace(/पॉâ/g, 'फॉ')
    .replace(/विंâ/g, 'किं')
    .replace(/(\S) ।/g, '$1।');

  return out;
}
