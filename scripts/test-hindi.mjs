import { convertApsDvToUnicode } from './aps-dv-to-unicode.mjs';

const tests = [
  'efueS yeeFvejer ke‚es[ efueKeW ~',
  'ke‚e oMeceueJe ke‚es[ 65 nw',
  'efkeâme Øekeâej kesâ keâchÙetšj ceW 8 efyeš keâes[ keâe GheÙeesie efke‚Ÿee peelee nw, efpemes',
  'hetJe& hejer#eeDeeW ceW het⁄s ieŸes ÿeMveeW ke‚e efJeMues<eCeelceke‚',
  'heeF& Ûeeš& SJeb yeej «eeHeâ',
  'GÚej ÿeosMe ueeske‚ mesJee DeeŸeesie Sue.šer. ´es[ –hejer#ee Ùeespevee SJeb hee"Ÿe›eâce',
  'ÿeLece Yeeie – meeceevŸe DeOŸeŸeve – 30 ØeMve (Jemlegefve‰ Øekeâej)',
  'ef…leerŸe Yeeie – cegKŸe efJe<eŸe – 120 ØeMve (Jemlegefve‰ Øekeâej)',
  'keâchÙetšj mebie"ve Deewj Jeemlegkeâuee– me«eefnle keâeÙe&›eâce keâer DeJeOeejCee',
  'meer ÿees´eeefcebie kes‚ ceeOŸece mes mecemŸee nue ke‚jvee',
  'Decesefjke‚ve mšQ[[& keâes[ Heâe@j FvHeâe@cexMeve FbšjÛeWpe',
  'JeieeakeâjCe meceJeleea ef›eâhšes«eeefheâkeâ',
  'cewefš^keäme efmš^bie heâemš hegâefjÙej š^ebmeheâece&',
  'Dee@hejsefšbie efmemšce– heefjYee<ee, ef[peeFve ue#Ùe, ›eâceeiele GVeefle',
];

for (const t of tests) {
  console.log('IN :', t);
  console.log('OUT:', convertApsDvToUnicode(t));
  console.log();
}
