import { OfficialGameExport } from '../types/game';

/**
 * Realistic Town Hall 11 village export (matching the official CoC Export JSON format)
 * so users can test the tracker with 1 click before exporting from the game.
 */
export const SAMPLE_TH11_EXPORT: OfficialGameExport = {
  tag: '#9Q8L2V0P',
  timestamp: 1764940800,
  buildings: [
    // Town Hall 11
    { data: 1000001, lvl: 11 },

    // Defenses (includes 2 Geared-Up defenses for B.O.B. progress preview)
    { data: 1000008, lvl: 15, cnt: 1, gear_up: 1 },
    { data: 1000008, lvl: 15, cnt: 2 },
    { data: 1000008, lvl: 14, cnt: 3 },
    { data: 1000008, lvl: 13, cnt: 1, timer: 145200 },
    { data: 1000009, lvl: 15, cnt: 1, gear_up: 1 },
    { data: 1000009, lvl: 15, cnt: 3 },
    { data: 1000009, lvl: 14, cnt: 3 },
    { data: 1000009, lvl: 13, cnt: 1 },
    { data: 1000013, lvl: 10, cnt: 2 },
    { data: 1000013, lvl: 9, cnt: 2 },
    { data: 1000012, lvl: 9, cnt: 3 },
    { data: 1000012, lvl: 8, cnt: 1, timer: 86400 },
    { data: 1000011, lvl: 10, cnt: 3 },
    { data: 1000011, lvl: 9, cnt: 2 },
    { data: 1000028, lvl: 7, cnt: 1 },
    { data: 1000028, lvl: 6, cnt: 1 },
    { data: 1000019, lvl: 9, cnt: 2 },
    { data: 1000019, lvl: 8, cnt: 2 },
    { data: 1000032, lvl: 5, cnt: 2 },
    { data: 1000021, lvl: 5, cnt: 2 },
    { data: 1000021, lvl: 4, cnt: 2 },
    { data: 1000027, lvl: 5, cnt: 1 },
    { data: 1000027, lvl: 4, cnt: 1, timer: 210000 },
    { data: 1000031, lvl: 2, cnt: 1 },

    // Resources
    { data: 1000004, lvl: 14, cnt: 5 },
    { data: 1000004, lvl: 13, cnt: 2 },
    { data: 1000002, lvl: 14, cnt: 6 },
    { data: 1000002, lvl: 12, cnt: 1 },
    { data: 1000023, lvl: 8, cnt: 2 },
    { data: 1000023, lvl: 7, cnt: 1 },
    { data: 1000005, lvl: 12, cnt: 4 },
    { data: 1000003, lvl: 12, cnt: 4 },
    { data: 1000024, lvl: 6, cnt: 1 },

    // Army
    { data: 1000000, lvl: 9, cnt: 3 },
    { data: 1000000, lvl: 8, cnt: 1 },
    { data: 1000006, lvl: 13, cnt: 1 },
    { data: 1000026, lvl: 8, cnt: 1 },
    { data: 1000007, lvl: 9, cnt: 1 },
    { data: 1000020, lvl: 6, cnt: 1 },
    { data: 1000029, lvl: 5, cnt: 1 },
    { data: 1000014, lvl: 7, cnt: 1 },
    { data: 1000071, lvl: 5, cnt: 1 },
    { data: 1000070, lvl: 4, cnt: 1 },
    { data: 1000106, lvl: 4, cnt: 1 },

    // Walls (300 total at TH11)
    { data: 1000010, lvl: 12, cnt: 140 },
    { data: 1000010, lvl: 11, cnt: 120 },
    { data: 1000010, lvl: 10, cnt: 40 },

    // Uncataloged example entry (e.g. Helper Hut) to demonstrate graceful ignoring
    { data: 1000093, lvl: 1, cnt: 1 },
  ],
  traps: [
    { data: 12000000, lvl: 8, cnt: 4 },
    { data: 12000000, lvl: 7, cnt: 2 },
    { data: 12000001, lvl: 5, cnt: 4 },
    { data: 12000001, lvl: 4, cnt: 2 },
    { data: 12000002, lvl: 5, cnt: 3 },
    { data: 12000002, lvl: 4, cnt: 2 },
    { data: 12000005, lvl: 5, cnt: 3 },
    { data: 12000005, lvl: 4, cnt: 2 },
    { data: 12000006, lvl: 3, cnt: 5 },
    { data: 12000008, lvl: 4, cnt: 2 },
    { data: 12000008, lvl: 3, cnt: 1 },
    { data: 12000016, lvl: 2, cnt: 1 },
  ],
  heroes: [
    { data: 28000000, lvl: 46, timer: 112000 },
    { data: 28000001, lvl: 50 },
    { data: 28000006, lvl: 24 },
    { data: 28000002, lvl: 17 },
  ],
  units: [
    { data: 4000000, lvl: 7 },
    { data: 4000001, lvl: 7 },
    { data: 4000003, lvl: 8 },
    { data: 4000002, lvl: 7 },
    { data: 4000004, lvl: 6 },
    { data: 4000005, lvl: 7 },
    { data: 4000006, lvl: 8 },
    { data: 4000007, lvl: 5 },
    { data: 4000008, lvl: 6 },
    { data: 4000009, lvl: 6 },
    { data: 4000023, lvl: 5 },
    { data: 4000024, lvl: 4 },
    { data: 4000059, lvl: 2 },
    { data: 4000010, lvl: 6 },
    { data: 4000011, lvl: 7 },
    { data: 4000012, lvl: 5 },
    { data: 4000013, lvl: 6 },
    { data: 4000015, lvl: 4 },
    { data: 4000017, lvl: 4 },
    { data: 4000022, lvl: 3 },
    { data: 4000058, lvl: 2 },
    { data: 4000195, lvl: 1 },
    { data: 4000196, lvl: 1 },
    { data: 4000197, lvl: 1 },
    { data: 4000198, lvl: 1 },
  ],
  spells: [
    { data: 26000000, lvl: 8 },
    { data: 26000001, lvl: 7 },
    { data: 26000002, lvl: 5 },
    { data: 26000003, lvl: 3 },
    { data: 26000005, lvl: 6 },
    { data: 26000016, lvl: 3 },
    { data: 26000035, lvl: 2 },
    { data: 26000009, lvl: 5 },
    { data: 26000010, lvl: 5 },
    { data: 26000011, lvl: 4 },
    { data: 26000017, lvl: 3 },
    { data: 26000028, lvl: 4 },
  ],
  equipment: [
    { data: 90000000, lvl: 12 }, // Barbarian Puppet
    { data: 90000001, lvl: 12 }, // Rage Vial
    { data: 90000008, lvl: 11 }, // Earthquake Boots
    { data: 90000010, lvl: 15 }, // Giant Gauntlet (Epic)
    { data: 90000002, lvl: 12 }, // Archer Puppet
    { data: 90000003, lvl: 12 }, // Invisibility Vial
    { data: 90000017, lvl: 10 }, // Giant Arrow
    { data: 90000042, lvl: 9 }, // Henchmen Puppet
    { data: 90000043, lvl: 11 }, // Dark Orb
    { data: 90000004, lvl: 12 }, // Eternal Tome
    { data: 90000005, lvl: 9 }, // Life Gem
    { data: 90000024, lvl: 11 }, // Rage Gem
  ],
  helpers: [
    { data: 93000000, lvl: 3 }, // Builder's Apprentice Lv 3 (+3h/day)
    { data: 93000001, lvl: 4 }, // Lab Assistant Lv 4 (+4h/day)
    { data: 93000002, lvl: 1 }, // Alchemist Lv 1
  ],
  // Builder Base (BH 7 — official CoC data IDs)
  buildings2: [
    { data: 1000034, lvl: 7 }, // Builder Hall
    { data: 1000044, lvl: 7, cnt: 2 }, // Cannon
    { data: 1000044, lvl: 6, cnt: 1 },
    { data: 1000048, lvl: 7, cnt: 2 }, // Archer Tower
    { data: 1000048, lvl: 6, cnt: 1 },
    { data: 1000041, lvl: 6, cnt: 2 }, // Double Cannon
    { data: 1000043, lvl: 6, cnt: 3 }, // Hidden Tesla
    { data: 1000050, lvl: 6, cnt: 4 }, // Firecrackers
    { data: 1000055, lvl: 7, cnt: 1 }, // Crusher
    { data: 1000055, lvl: 6, cnt: 1, timer: 64800 },
    { data: 1000051, lvl: 6, cnt: 1 }, // Guard Post
    { data: 1000054, lvl: 6, cnt: 1 }, // Air Bombs
    { data: 1000045, lvl: 7, cnt: 1 }, // Multi Mortar
    { data: 1000056, lvl: 6, cnt: 1 }, // Roaster
    { data: 1000057, lvl: 5, cnt: 1 }, // Giant Cannon
    { data: 1000037, lvl: 7, cnt: 3 }, // Gold Mine
    { data: 1000035, lvl: 7, cnt: 3 }, // Elixir Collector
    { data: 1000038, lvl: 7, cnt: 2 }, // Gold Storage
    { data: 1000036, lvl: 7, cnt: 2 }, // Elixir Storage
    { data: 1000058, lvl: 7, cnt: 1 }, // Gem Mine
    { data: 1000039, lvl: 6, cnt: 1 }, // Clock Tower
    { data: 1000078, lvl: 6, cnt: 1 }, // O.T.T.O.'s Outpost
    { data: 1000040, lvl: 9, cnt: 1 }, // Builder Barracks
    { data: 1000046, lvl: 7, cnt: 1 }, // Star Laboratory
    { data: 1000042, lvl: 1, cnt: 5 }, // Army Camp
    { data: 1000049, lvl: 1, cnt: 1 }, // Reinforcement Camp
    { data: 1000082, lvl: 2, cnt: 1 }, // Healing Hut
    { data: 1000033, lvl: 7, cnt: 60 }, // Walls
    { data: 1000033, lvl: 6, cnt: 80 },
  ],
  traps2: [
    { data: 12000010, lvl: 3, cnt: 5 }, // Spring Trap
    { data: 12000011, lvl: 6, cnt: 3 }, // Push Trap
    { data: 12000013, lvl: 6, cnt: 5 }, // Mine
    { data: 12000014, lvl: 6, cnt: 3 }, // Mega Mine
  ],
  heroes2: [{ data: 28000003, lvl: 15, timer: 43200 }],
  units2: [
    { data: 4000031, lvl: 14 }, // Raged Barbarian
    { data: 4000032, lvl: 12 }, // Sneaky Archer
    { data: 4000034, lvl: 14 }, // Boxer Giant
    { data: 4000033, lvl: 12 }, // Beta Minion
    { data: 4000035, lvl: 12 }, // Bomber
    { data: 4000041, lvl: 14 }, // Baby Dragon
    { data: 4000037, lvl: 14 }, // Cannon Cart
    { data: 4000042, lvl: 12 }, // Night Witch
    { data: 4000038, lvl: 11 }, // Drop Ship
  ],
};

export const SAMPLE_TH11_EXPORT_JSON = JSON.stringify(SAMPLE_TH11_EXPORT, null, 2);

/**
 * Returns a copy of the sample TH11/BH7 export stamped with the current Unix timestamp
 * so active upgrade timers immediately count down live.
 */
export function createFreshSampleExport(): OfficialGameExport {
  return {
    ...SAMPLE_TH11_EXPORT,
    timestamp: Math.floor(Date.now() / 1000),
  };
}
