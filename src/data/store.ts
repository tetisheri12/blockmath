import { BiText } from '../types';

export type HatId = 'crystal' | 'diamond-helmet' | 'golden-crown' | 'wizard-hat';
export type OutfitId = 'explorer' | 'diamond-armor' | 'cyber-coder' | 'netherite';
export type AuraId = 'none' | 'redstone-sparks' | 'enchanted-glint' | 'mini-companion';

export interface MentorLoadout {
  hat: HatId;
  outfit: OutfitId;
  aura: AuraId;
}

export interface StoreItem {
  id: string;
  slot: 'hat' | 'outfit' | 'aura';
  itemId: HatId | OutfitId | AuraId;
  price: number;
  name: BiText;
  desc: BiText;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export const DEFAULT_LOADOUT: MentorLoadout = {
  hat: 'crystal',
  outfit: 'explorer',
  aura: 'none',
};

export const STORE_ITEMS: StoreItem[] = [
  // HATS
  {
    id: 'hat-crystal',
    slot: 'hat',
    itemId: 'crystal',
    price: 0,
    name: { sv: 'Smaragdkristall', en: 'Emerald Crystal' },
    desc: { sv: 'Professor Voxels klassiska utforskarkristall.', en: 'Professor Voxel’s classic explorer crystal.' },
    rarity: 'common',
  },
  {
    id: 'hat-diamond-helmet',
    slot: 'hat',
    itemId: 'diamond-helmet',
    price: 40,
    name: { sv: 'Diamanthjälm', en: 'Diamond Helmet' },
    desc: { sv: 'Skinande blå voxel-hjälm för tuffa mattegrottor!', en: 'Gleaming cyan voxel helmet for tough math caves!' },
    rarity: 'rare',
  },
  {
    id: 'hat-golden-crown',
    slot: 'hat',
    itemId: 'golden-crown',
    price: 75,
    name: { sv: 'Guldkrona', en: 'King’s Crown' },
    desc: { sv: 'En kunglig guldkrona med rubiner och smaragder.', en: 'A royal golden crown studded with rubies and emeralds.' },
    rarity: 'epic',
  },
  {
    id: 'hat-wizard-hat',
    slot: 'hat',
    itemId: 'wizard-hat',
    price: 100,
    name: { sv: 'Redstone-trollkarlshatt', en: 'Redstone Wizard Hat' },
    desc: { sv: 'Stjärnbeströdd hatt för riktiga mattemagiker.', en: 'Star-dusted wizard hat for true math sorcerers.' },
    rarity: 'legendary',
  },

  // OUTFITS
  {
    id: 'outfit-explorer',
    slot: 'outfit',
    itemId: 'explorer',
    price: 0,
    name: { sv: 'Utforskarsjal', en: 'Explorer Scarf' },
    desc: { sv: 'Skön blå sjal för äventyr i Övervärlden.', en: 'Cozy indigo scarf for Overworld adventures.' },
    rarity: 'common',
  },
  {
    id: 'outfit-diamond-armor',
    slot: 'outfit',
    itemId: 'diamond-armor',
    price: 60,
    name: { sv: 'Diamantrustning', en: 'Diamond Chestplate' },
    desc: { sv: 'Stark rustning smidd av rena diamanter!', en: 'Heavy armor forged from pure diamonds!' },
    rarity: 'rare',
  },
  {
    id: 'outfit-cyber-coder',
    slot: 'outfit',
    itemId: 'cyber-coder',
    price: 90,
    name: { sv: 'Cyber-kodarhoodie', en: 'Cyber Coder Hoodie' },
    desc: { sv: 'Neongrön kodar-look med lysande glasögon!', en: 'Neon matrix-green coder look with glowing visor!' },
    rarity: 'epic',
  },
  {
    id: 'outfit-netherite',
    slot: 'outfit',
    itemId: 'netherite',
    price: 120,
    name: { sv: 'Netherite-rustning', en: 'Netherite Boss Armor' },
    desc: { sv: 'Den mäktigaste rustningen med gulddetaljer!', en: 'The ultimate obsidian-and-gold boss armor!' },
    rarity: 'legendary',
  },

  // AURAS & UPGRADES
  {
    id: 'aura-none',
    slot: 'aura',
    itemId: 'none',
    price: 0,
    name: { sv: 'Standardglöd', en: 'Standard Glow' },
    desc: { sv: 'Lugnt blått ljus runt Professor Voxel.', en: 'Calm sky glow around Professor Voxel.' },
    rarity: 'common',
  },
  {
    id: 'aura-redstone-sparks',
    slot: 'aura',
    itemId: 'redstone-sparks',
    price: 50,
    name: { sv: 'Redstone-gnistor', en: 'Redstone Sparks' },
    desc: { sv: 'Sprakande röd energi som snurrar runt mentorn!', en: 'Crackling redstone energy orbiting your mentor!' },
    rarity: 'rare',
  },
  {
    id: 'aura-enchanted-glint',
    slot: 'aura',
    itemId: 'enchanted-glint',
    price: 85,
    name: { sv: 'Förtrollad glans', en: 'Enchanted Glint' },
    desc: { sv: 'Magiskt lila skimmer precis som förtrollade föremål!', en: 'Shimmering purple glow just like enchanted gear!' },
    rarity: 'epic',
  },
  {
    id: 'aura-mini-companion',
    slot: 'aura',
    itemId: 'mini-companion',
    price: 140,
    name: { sv: 'Svävande Mini-Robot', en: 'Floating Mini-Bot Pet' },
    desc: { sv: 'En gullig svävande kod-robot som följer med överallt!', en: 'An adorable hovering pixel drone that follows you everywhere!' },
    rarity: 'legendary',
  },
];

export function getMentorRank(ownedCount: number): BiText {
  // 3 default items are free, so ownedCount starts at 3
  const unlocked = Math.max(0, ownedCount - 3);
  if (unlocked >= 7) return { sv: 'Stormästare Voxel', en: 'Grandmaster Voxel' };
  if (unlocked >= 4) return { sv: 'Redstone-ingenjör', en: 'Redstone Engineer' };
  if (unlocked >= 2) return { sv: 'Diamantutforskare', en: 'Diamond Explorer' };
  if (unlocked >= 1) return { sv: 'Uppgraderad Mentor', en: 'Upgraded Mentor' };
  return { sv: 'Lärling', en: 'Apprentice' };
}

export type PowerId =
  | 'power-diamond-boost'
  | 'power-time-shield'
  | 'power-emerald-magnet'
  | 'power-super-wings';

export type LoreScrollId =
  | 'lore-origin'
  | 'lore-glitch'
  | 'lore-realm6';

export interface EmeraldPower {
  id: PowerId;
  price: number;
  icon: 'zap' | 'timer' | 'magnet' | 'wings';
  name: BiText;
  desc: BiText;
  effectBadge: BiText;
}

export interface SecretLoreScroll {
  id: LoreScrollId;
  price: number;
  chapterTag: BiText;
  title: BiText;
  teaser: BiText;
  story: BiText;
}

export const EMERALD_POWERS: EmeraldPower[] = [
  {
    id: 'power-diamond-boost',
    price: 120,
    icon: 'zap',
    name: { sv: 'Diamant-Turbo', en: 'Diamond Turbo' },
    desc: {
      sv: 'Professor Voxel förstärker varje uppdrag så att du får +25% extra diamanter!',
      en: 'Professor Voxel boosts every quest so you earn +25% extra diamonds!',
    },
    effectBadge: { sv: '+25% 💎 på uppdrag', en: '+25% 💎 on quests' },
  },
  {
    id: 'power-time-shield',
    price: 150,
    icon: 'timer',
    name: { sv: 'Tidssköld (+15s)', en: 'Time Shield (+15s)' },
    desc: {
      sv: 'Fryser tiden i Multiplikationsarenan! Speedrun blir 75 sekunder istället för 60s.',
      en: 'Slows down time in the Multiplication Arena! Speedrun becomes 75 seconds instead of 60s.',
    },
    effectBadge: { sv: '75s Speedrun', en: '75s Speedrun' },
  },
  {
    id: 'power-emerald-magnet',
    price: 180,
    icon: 'magnet',
    name: { sv: 'Smaragdmagnet', en: 'Emerald Magnet' },
    desc: {
      sv: 'Drar till sig +20 extra smaragder varje gång du klarar ett uppdrag!',
      en: 'Pulls in +20 bonus emeralds every time you finish a quest!',
    },
    effectBadge: { sv: '+20 💚 bonus', en: '+20 💚 bonus' },
  },
  {
    id: 'power-super-wings',
    price: 240,
    icon: 'wings',
    name: { sv: 'Gyllene Energivingar', en: 'Golden Energy Wings' },
    desc: {
      sv: 'Professor Voxel låser upp sin ultimata superkraft — svävande gyllene energivingar!',
      en: 'Professor Voxel unlocks his ultimate superpower — glowing golden energy wings!',
    },
    effectBadge: { sv: 'Super-Voxel form!', en: 'Super-Voxel form!' },
  },
];

export const SECRET_LORE_SCROLLS: SecretLoreScroll[] = [
  {
    id: 'lore-origin',
    price: 80,
    chapterTag: { sv: 'Hemlig rulle #1', en: 'Secret Scroll #1' },
    title: {
      sv: 'Hur Professor Voxel föddes',
      en: 'The Origin of Professor Voxel',
    },
    teaser: {
      sv: 'Var kom Professor Voxel egentligen ifrån innan Voxelvärlden?',
      en: 'Where did Professor Voxel really come from before the Voxelverse?',
    },
    story: {
      sv: 'För hundra spelår sedan föll ett enda förtrollat smaragdblock rakt ner på en aktiv redstone-krets i Övervärlden. Gnistan gav blocket liv — och det första han gjorde var att bygga ett par blå glasögon för att kunna se matematiken bakom varje moln, bro och stjärna. Så föddes Professor Voxel!',
      en: 'A hundred game-years ago, a single enchanted emerald block fell onto a live redstone circuit in the Overworld. The spark brought the block to life — and the very first thing he crafted was a pair of sky-blue goggles to see the math hidden inside every cloud, bridge, and star. That is how Professor Voxel was born!',
    },
  },
  {
    id: 'lore-glitch',
    price: 140,
    chapterTag: { sv: 'Hemlig rulle #2', en: 'Secret Scroll #2' },
    title: {
      sv: 'Sanningen om Glitch-stormen',
      en: 'Who Created the Glitch Storm?',
    },
    teaser: {
      sv: 'Det var inget monster som skapade Glitchen — det var en enda rad kod...',
      en: 'It wasn’t a monster that caused the Glitch — it was a single line of code...',
    },
    story: {
      sv: 'Ingen trodde att en oändlig loop kunde skaka hela himlen. En nyfiken lärling i Redstone-citadellet glömde ett stoppvillkor i sin kod (`while (true)`), och loopen snurrade snabbare och snabbare tills den slog sönder den Stora Smaragdfyren i 16 kristaller! Enda sättet att laga en trasig loop? Riktig matte och smart kod.',
      en: 'Nobody believed an infinite loop could shake the sky. A curious apprentice in the Redstone Citadel forgot a stop condition in their code (`while (true)`), and the loop spun faster and faster until it shattered the Great Emerald Beacon into 16 crystals! The only cure for a runaway loop? Real math and sharp code.',
    },
  },
  {
    id: 'lore-realm6',
    price: 220,
    chapterTag: { sv: 'Hemlig rulle #3', en: 'Secret Scroll #3' },
    title: {
      sv: 'Legenden om det sjätte riket',
      en: 'Legend of the Hidden 6th Realm',
    },
    teaser: {
      sv: 'Bortom Mästartoppen (Åk 6) ryktas det om en hemlig dimension...',
      en: 'Beyond Summit Peaks (Grade 6), whispers tell of a secret dimension...',
    },
    story: {
      sv: 'Långt ovanför Kodlabbets satelliter svävar en osynlig portal kallad Python-dimensionen. Där kan utforskare bygga helt egna spel, tränade AI-hjälpare och 3D-världar med riktig kod. Varje ekvation, vinkel och loop du bemästrar här i BlockMath är en nyckel till den portalen!',
      en: 'Far above the Code Lab satellites floats an invisible portal called the Python Dimension. Inside, explorers build their own games, AI helpers, and 3D worlds from scratch. Every equation, angle, and loop you master in BlockMath is a key that unlocks that portal!',
    },
  },
];
