import { BiText } from '../types';

export interface RealmLore {
  id: 'overworld' | 'market' | 'citadel' | 'codelab' | 'grade6' | 'chapter2';
  name: BiText;
  tagline: BiText;
  loreStory: BiText;
  guardian: BiText;
  accent: string;
  badgeColor: string;
  questIds: string[];
}

export const REALM_LORE: RealmLore[] = [
  {
    id: 'overworld',
    name: { sv: 'Rike 1: Övervärlden', en: 'Realm 1: Overworld Builders' },
    tagline: {
      sv: 'De svävande skogsöarna där broar och baser byggs av ren geometri.',
      en: 'The floating forest islands where bridges and bases are forged from pure geometry.',
    },
    loreStory: {
      sv: 'När Glitch-stormen slog till försvann staketen runt bybornas baser och F3-kompassen tappade sina koordinater. Återställ de 3 geometrikristallerna för att säkra Övervärlden!',
      en: 'When the Glitch Storm struck, village fences vanished and F3 compasses lost their coordinates. Restore all 3 Geometry Crystals to rebuild the Overworld!',
    },
    guardian: { sv: 'Väktare: Byggmästare Ek', en: 'Guardian: Master Builder Oak' },
    accent: 'emerald',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
    questIds: ['base-builder', 'world-coords', 'mirror-angles'],
  },
  {
    id: 'market',
    name: { sv: 'Rike 2: Marknadsdalen', en: 'Realm 2: Market Marshes' },
    tagline: {
      sv: 'Gyllene handelsöar med mystiska vågar, stackar av 64 och tärningsgrottor.',
      en: 'Golden trading islands of mystery scales, stacks of 64, and dice caverns.',
    },
    loreStory: {
      sv: 'Handelsbyborna i Marknadsdalen kan inte längre balansera sina vågar eller räkna ut rättvist byte i kistorna. Hjälp dem med bråk, ekvationer och sannolikhet!',
      en: 'The traders of Market Marshes can no longer balance their scales or pack fair loot chests. Help them with fractions, equations, stacks, and probability!',
    },
    guardian: { sv: 'Väktare: Handlaren Luna', en: 'Guardian: Merchant Luna' },
    accent: 'amber',
    badgeColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    questIds: ['chest-fractions', 'stack-master', 'trading-scale', 'clock-and-scales', 'loot-probability'],
  },
  {
    id: 'citadel',
    name: { sv: 'Rike 3: Redstone-citadellet', en: 'Realm 3: Redstone Citadel' },
    tagline: {
      sv: 'Högt över molnen pulserar binära lampor, gruvvagnar och mönstermaskiner.',
      en: 'High above the clouds, binary lamps, minecart tracks, and pattern engines hum.',
    },
    loreStory: {
      sv: 'Citadellets redstone-portar har låst sig i mörker och gruvvagnarna har stannat på spåren. Tänd de binära kretsarna och lås upp farten!',
      en: 'The Citadel’s redstone gates have locked in darkness and the minecarts froze on the rails. Power the binary circuits and master speed & patterns!',
    },
    guardian: { sv: 'Väktare: Gnist-ingenjör Kip', en: 'Guardian: Spark Engineer Kip' },
    accent: 'sky',
    badgeColor: 'text-sky-300 bg-sky-500/15 border-sky-400/30',
    questIds: ['redstone-logic', 'speedrun-decimals', 'decimal-forge', 'pattern-crafter'],
  },
  {
    id: 'codelab',
    name: { sv: 'Rike 4: Kodlabbet', en: 'Realm 4: Code Lab' },
    tagline: {
      sv: 'En svävande satellitstation där riktiga algoritmer, if/else och variabler väcks till liv.',
      en: 'An orbiting satellite station where real algorithms, if/else logic, and variables come alive.',
    },
    loreStory: {
      sv: 'Högst uppe i omloppsbana väntar Kodroboten på dina instruktioner. Lär dig skriva sekvenser, loopar och spåra riktig spelkod för att besegra Glitchen för gott!',
      en: 'High in orbit, the Code Agent awaits your instructions. Master sequences, loops, conditionals, and variable tracing to defeat the Glitch for good!',
    },
    guardian: { sv: 'Väktare: Kodroboten Byte', en: 'Guardian: Code Agent Byte' },
    accent: 'violet',
    badgeColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
    questIds: ['agent-coder', 'if-else-crafter', 'variable-lab', 'bug-hunter-spec'],
  },
  {
    id: 'grade6',
    name: { sv: 'Rike 5: Mästartoppen (Åk 6)', en: 'Realm 5: Summit Peaks (Grade 6)' },
    tagline: {
      sv: 'De gyllene bergstopparna ovanför molnen för dig som är redo för Årskurs 6!',
      en: 'The golden mountain peaks above the clouds for explorers ready for Grade 6!',
    },
    loreStory: {
      sv: 'Bara de modigaste utforskarna når Mästartoppen. Här väntar tre gyllene mästerkristaller vaktade av tuffa ekvationer, procentrabatter, skala och funktioner!',
      en: 'Only the boldest explorers reach Summit Peaks. Three golden Master Crystals await here, guarded by tougher equations, discounts, map scale, and functions!',
    },
    guardian: { sv: 'Väktare: Mästare Nova', en: 'Guardian: Master Nova' },
    accent: 'amber',
    badgeColor: 'text-amber-300 bg-amber-500/20 border-amber-400/50',
    questIds: ['grade6-algebra', 'grade6-percent-scale', 'written-methods-tower', 'grade6-angles-procode'],
  },
  {
    id: 'chapter2',
    name: { sv: 'Kapitel 2: Den Skenande Loopen', en: 'Chapter 2: The Runaway Loop' },
    tagline: {
      sv: 'Alla väktare samlas för att stoppa Glitchens oändliga while(true)-loop!',
      en: 'All Guardians unite to stop The Glitch’s infinite while(true) loop!',
    },
    loreStory: {
      sv: 'Kip, Luna, Ek och Byte behöver din hjälp med negativa tal, tabeller, median, volym och enheter — innan du möter själva Glitchen i slutstriden!',
      en: 'Kip, Luna, Oak, and Byte need your help with negative numbers, data tables, median, volume, and units — before you face The Glitch itself in the final boss battle!',
    },
    guardian: { sv: 'Slutboss: THE GLITCH (while true)', en: 'Final Boss: THE GLITCH (while true)' },
    accent: 'rose',
    badgeColor: 'text-rose-300 bg-rose-500/20 border-rose-400/50',
    questIds: ['frost-negatives', 'data-vault', 'chart-observatory', 'master-measurements', 'boss-runaway-loop'],
  },
];

export interface StoryScene {
  id: string;
  chapter: BiText;
  title: BiText;
  narration: BiText;
}

export const STORY_SCENES: StoryScene[] = [
  {
    id: 'voxelverse',
    chapter: { sv: 'Kapitel 1 • Voxelvärlden', en: 'Chapter 1 • The Voxelverse' },
    title: {
      sv: 'Fem svävande riken i harmoni',
      en: 'Five Floating Realms in Harmony',
    },
    narration: {
      sv: 'Långt ute i den kosmiska Voxelvärlden hölls fem magiska ö-riken vid liv av den Stora Smaragdfyren — driven av ren matte och kod.',
      en: 'Far out in the cosmic Voxelverse, five floating island realms thrived under the Great Emerald Beacon — powered by pure math and code.',
    },
  },
  {
    id: 'glitch',
    chapter: { sv: 'Kapitel 2 • Glitchen slår till', en: 'Chapter 2 • The Glitch Strikes' },
    title: {
      sv: 'Fyren krossas & Professorn förlorar sina 5 krafter!',
      en: 'The Beacon Breaks & the Professor Loses His 5 Powers!',
    },
    narration: {
      sv: 'En natt slog Glitchen till! Smaragdfyren splittrades över fem riken — och Professor Voxel förlorade sina fem krafter: Byggarskölden, Balansstaven, Redstone-gnistan, Loop-brytaren och Skal-linsen.',
      en: 'One night, The Glitch struck! The Emerald Beacon shattered across five realms — and Professor Voxel lost his five powers: Builder Shield, Balance Beam, Redstone Spark, Loop Breaker, and Scale Lens.',
    },
  },
  {
    id: 'mentor',
    chapter: { sv: 'Kapitel 3 • Professor Voxel', en: 'Chapter 3 • Professor Voxel' },
    title: {
      sv: 'En ny utforskare kallas in',
      en: 'A New Explorer Is Summoned',
    },
    narration: {
      sv: 'Professor Voxel tände sin nödsignal: "Utan mina krafter kan jag inte stoppa Glitchen! Klara varje rike för att ge mig krafterna tillbaka — och träna i Ekvationsgruvan inför slutstriden!"',
      en: 'Professor Voxel lit his distress signal: "Without my powers I cannot stop The Glitch! Finish each realm to restore my powers — and train in the Equation Mine for the final battle!"',
    },
  },
  {
    id: 'mission',
    chapter: { sv: 'Kapitel 4 • Ditt uppdrag', en: 'Chapter 4 • Your Mission' },
    title: {
      sv: 'Återställ alla 5 krafter & besegra Glitchen!',
      en: 'Restore All 5 Powers & Defeat The Glitch!',
    },
    narration: {
      sv: 'Varje rike du klarar ger Professor Voxel en ny kraft som syns direkt på honom. När alla fem krafter är tillbaka och du klarat Ekvationsgruvan nivå 1–4 väntar slutstriden!',
      en: 'Each realm you finish returns one power that appears right on Professor Voxel. Once all five powers are back and you clear Equation Mine units 1–4, the final battle begins!',
    },
  },
];

export const ENDING_SCENES: StoryScene[] = [
  {
    id: 'ending-shatter',
    chapter: { sv: 'Final • Sköldarna faller', en: 'Finale • Shields Shattered' },
    title: {
      sv: 'Glitchen besegras!',
      en: 'The Glitch Is Defeated!',
    },
    narration: {
      sv: 'Alla fem krafter träffade samtidigt — Byggarskölden, Balansstaven, Redstone-gnistan, Loop-brytaren och Skal-linsen! Glitchens fem sköldar sprack och den skenande loopen stannade för gott.',
      en: 'All five powers struck together — Builder Shield, Balance Beam, Redstone Spark, Loop Breaker, and Scale Lens! The Glitch’s five shields shattered and the runaway loop stopped for good.',
    },
  },
  {
    id: 'ending-beacon',
    chapter: { sv: 'Final • Fyren lyser igen', en: 'Finale • Beacon Restored' },
    title: {
      sv: 'Smaragdfyren är återställd!',
      en: 'The Emerald Beacon Is Restored!',
    },
    narration: {
      sv: 'En pelare av smaragd- och diamantljus sköt upp över alla fem riken. Voxelvärlden är räddad — och Professor Voxel bär alla fem krafter med stolthet!',
      en: 'A pillar of emerald and diamond light soared across all five realms. The Voxelverse is saved — and Professor Voxel wears all five restored powers with pride!',
    },
  },
  {
    id: 'ending-forever',
    chapter: { sv: 'Berättelsen klar!', en: 'Story Complete!' },
    title: {
      sv: 'Äventyret fortsätter!',
      en: 'The Adventure Continues!',
    },
    narration: {
      sv: 'Du klarade hela berättelsen! Dagens Uppdrag, Multiplikationsarenan och Djupgruvan i Ekvationsgruvan är alltid öppna när du vill sätta nya rekord.',
      en: 'You completed the entire story! Today’s Mission, the Multiplication Arena, and the Deep Mine in Equation Mine stay open whenever you want to push deeper.',
    },
  },
];
