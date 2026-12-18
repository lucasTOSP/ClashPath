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

    // Defenses
    { data: 1000008, lvl: 15, cnt: 3 },
    { data: 1000008, lvl: 14, cnt: 3 },
    { data: 1000008, lvl: 13, cnt: 1, timer: 145200 },
    { data: 1000009, lvl: 15, cnt: 4 },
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

    // Walls (300 total at TH11)
    { data: 1000010, lvl: 12, cnt: 140 },
    { data: 1000010, lvl: 11, cnt: 120 },
    { data: 1000010, lvl: 10, cnt: 40 },

    // Uncataloged example entry (e.g., Builder Hut) to show graceful ignoring
    { data: 1000015, lvl: 1, cnt: 5 },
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
    { data: 28000002, lvl: 17 },
  ],
};

export const SAMPLE_TH11_EXPORT_JSON = JSON.stringify(SAMPLE_TH11_EXPORT, null, 2);
