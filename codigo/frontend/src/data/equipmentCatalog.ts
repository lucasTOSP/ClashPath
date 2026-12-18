import {
  EntityDefinition,
  EquipmentHeroKey,
  EquipmentRarity,
  UpgradeLevel,
} from '../types/game';
import { countsByTh } from './catalogHelpers';
import rawExtrasData from './officialExtrasData.json';

interface OfficialEquipmentEntry {
  rarity: EquipmentRarity;
  hero: string;
  levels: Array<[number, number, number, number, number]>;
}

const EXTRAS = rawExtrasData as unknown as {
  equipment: Record<string, OfficialEquipmentEntry>;
};

interface EquipmentMeta {
  id: number;
  slug: string;
  name: string;
  nameEn: string;
  heroOwner: EquipmentHeroKey;
}

const EQUIPMENT_LIST: EquipmentMeta[] = [
  // Barbarian King (8)
  { id: 90000000, slug: 'barbarian_puppet', name: 'Marionete de Bárbaros', nameEn: 'Barbarian Puppet', heroOwner: 'barbarian_king' },
  { id: 90000001, slug: 'rage_vial', name: 'Frasco de Fúria', nameEn: 'Rage Vial', heroOwner: 'barbarian_king' },
  { id: 90000008, slug: 'earthquake_boots', name: 'Botas de Terremoto', nameEn: 'Earthquake Boots', heroOwner: 'barbarian_king' },
  { id: 90000011, slug: 'vampstache', name: 'Bigode Vampiresco', nameEn: 'Vampstache', heroOwner: 'barbarian_king' },
  { id: 90000010, slug: 'giant_gauntlet', name: 'Manopla Gigante', nameEn: 'Giant Gauntlet', heroOwner: 'barbarian_king' },
  { id: 90000014, slug: 'spiky_ball', name: 'Bola de Espinhos', nameEn: 'Spiky Ball', heroOwner: 'barbarian_king' },
  { id: 90000032, slug: 'snake_bracelet', name: 'Pulseira de Cobra', nameEn: 'Snake Bracelet', heroOwner: 'barbarian_king' },
  { id: 90000051, slug: 'stick_horse', name: 'Cavalo de Pau', nameEn: 'Stick Horse', heroOwner: 'barbarian_king' },
  { id: 90000063, slug: 'blizzard_axe', name: 'Machado Nevado', nameEn: 'Blizzard Axe', heroOwner: 'barbarian_king' },

  // Archer Queen (8)
  { id: 90000002, slug: 'archer_puppet', name: 'Marionete de Arqueiras', nameEn: 'Archer Puppet', heroOwner: 'archer_queen' },
  { id: 90000003, slug: 'invisibility_vial', name: 'Frasco de Invisibilidade', nameEn: 'Invisibility Vial', heroOwner: 'archer_queen' },
  { id: 90000017, slug: 'giant_arrow', name: 'Flecha Gigante', nameEn: 'Giant Arrow', heroOwner: 'archer_queen' },
  { id: 90000020, slug: 'healer_puppet', name: 'Marionete de Curadoras', nameEn: 'Healer Puppet', heroOwner: 'archer_queen' },
  { id: 90000015, slug: 'frozen_arrow', name: 'Flecha Congelante', nameEn: 'Frozen Arrow', heroOwner: 'archer_queen' },
  { id: 90000039, slug: 'magic_mirror', name: 'Espelho Mágico', nameEn: 'Magic Mirror', heroOwner: 'archer_queen' },
  { id: 90000048, slug: 'action_figure', name: 'Boneco de Ação', nameEn: 'Action Figure', heroOwner: 'archer_queen' },
  { id: 90000016, slug: 'monolith_arrow', name: 'Flecha do Monólito', nameEn: 'Monolith Arrow', heroOwner: 'archer_queen' },

  // Minion Prince (7)
  { id: 90000042, slug: 'henchmen_puppet', name: 'Marionete de Capangas', nameEn: 'Henchmen Puppet', heroOwner: 'minion_prince' },
  { id: 90000043, slug: 'dark_orb', name: 'Orbe Sombrio', nameEn: 'Dark Orb', heroOwner: 'minion_prince' },
  { id: 90000044, slug: 'metal_pants', name: 'Calça de Metal', nameEn: 'Metal Pants', heroOwner: 'minion_prince' },
  { id: 90000047, slug: 'noble_iron', name: 'Ferro Nobre', nameEn: 'Noble Iron', heroOwner: 'minion_prince' },
  { id: 90000035, slug: 'dark_crown', name: 'Coroa Sombria', nameEn: 'Dark Crown', heroOwner: 'minion_prince' },
  { id: 90000049, slug: 'meteor_staff', name: 'Cajado Meteoro', nameEn: 'Meteor Staff', heroOwner: 'minion_prince' },
  { id: 90000061, slug: 'portal_pendant', name: 'Pingente de Portal', nameEn: 'Portal Pendant', heroOwner: 'minion_prince' },

  // Grand Warden (7)
  { id: 90000004, slug: 'eternal_tome', name: 'Tomo Eterno', nameEn: 'Eternal Tome', heroOwner: 'grand_warden' },
  { id: 90000005, slug: 'life_gem', name: 'Gema da Vida', nameEn: 'Life Gem', heroOwner: 'grand_warden' },
  { id: 90000024, slug: 'rage_gem', name: 'Gema da Fúria', nameEn: 'Rage Gem', heroOwner: 'grand_warden' },
  { id: 90000034, slug: 'healing_tome', name: 'Tomo de Cura', nameEn: 'Healing Tome', heroOwner: 'grand_warden' },
  { id: 90000022, slug: 'fireball', name: 'Bola de Fogo', nameEn: 'Fireball', heroOwner: 'grand_warden' },
  { id: 90000041, slug: 'lavaloon_puppet', name: 'Marionete de Lavaloon', nameEn: 'Lavaloon Puppet', heroOwner: 'grand_warden' },
  { id: 90000019, slug: 'heroic_torch', name: 'Tocha Heroica', nameEn: 'Heroic Torch', heroOwner: 'grand_warden' },

  // Royal Champion (7)
  { id: 90000006, slug: 'seeking_shield', name: 'Escudo Guiado', nameEn: 'Seeking Shield', heroOwner: 'royal_champion' },
  { id: 90000007, slug: 'royal_gem', name: 'Gema Real', nameEn: 'Royal Gem', heroOwner: 'royal_champion' },
  { id: 90000009, slug: 'hog_rider_puppet', name: 'Marionete de Corredores', nameEn: 'Hog Rider Puppet', heroOwner: 'royal_champion' },
  { id: 90000012, slug: 'haste_vial', name: 'Frasco de Aceleração', nameEn: 'Haste Vial', heroOwner: 'royal_champion' },
  { id: 90000013, slug: 'rocket_spear', name: 'Lança-Foguete', nameEn: 'Rocket Spear', heroOwner: 'royal_champion' },
  { id: 90000040, slug: 'electro_boots', name: 'Botas Elétricas', nameEn: 'Electro Boots', heroOwner: 'royal_champion' },
  { id: 90000050, slug: 'frost_flake', name: 'Floco Gélido', nameEn: 'Frost Flake', heroOwner: 'royal_champion' },

  // Dragon Duke (6)
  { id: 90000052, slug: 'fire_heart', name: 'Coração de Fogo', nameEn: 'Fire Heart', heroOwner: 'dragon_duke' },
  { id: 90000056, slug: 'stun_blaster', name: 'Canhão Atordoante', nameEn: 'Stun Blaster', heroOwner: 'dragon_duke' },
  { id: 90000057, slug: 'flame_blower', name: 'Soprador de Chamas', nameEn: 'Flame Blower', heroOwner: 'dragon_duke' },
  { id: 90000059, slug: 'electro_fangs', name: 'Presas Elétricas', nameEn: 'Electro Fangs', heroOwner: 'dragon_duke' },
  { id: 90000053, slug: 'rocket_backpack', name: 'Mochila a Jato', nameEn: 'Rocket Backpack', heroOwner: 'dragon_duke' },
  { id: 90000060, slug: 'revenge_deck', name: 'Baralho da Vingança', nameEn: 'Revenge Deck', heroOwner: 'dragon_duke' },
];

function hydrateEquipment(meta: EquipmentMeta): EntityDefinition {
  const official = EXTRAS.equipment[String(meta.id)];
  if (!official) {
    throw new Error(`Missing official equipment data for ID ${meta.id}`);
  }
  const levels: UpgradeLevel[] = official.levels.map(
    ([level, rawMinTh, shiny, glowy, starry]) => ({
      level,
      minTh: rawMinTh,
      cost: 0,
      resource: 'gold',
      buildTimeSeconds: 0,
      oreCost: { shiny, glowy, starry },
    })
  );

  const unlockTh = levels[0]?.minTh ?? 8;

  return {
    id: meta.id,
    slug: meta.slug,
    name: meta.name,
    nameEn: meta.nameEn,
    category: 'equipment',
    subGroup:
      official.rarity === 'Legendary'
        ? 'legendary_equipment'
        : official.rarity === 'Epic'
        ? 'epic_equipment'
        : 'common_equipment',
    heroOwner: meta.heroOwner,
    rarity: official.rarity,
    maxCountByTh: countsByTh([[unlockTh, 1]]),
    levels,
  };
}

export const EQUIPMENT_CATALOG: EntityDefinition[] =
  EQUIPMENT_LIST.map(hydrateEquipment);
