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
