import { describe, expect, it } from 'vitest';
import { SAMPLE_TH11_EXPORT, SAMPLE_TH11_EXPORT_JSON } from '../../data/sampleExport';
import { JsonImportError, parseOfficialGameExport } from '../jsonImportParser';

describe('jsonImportParser', () => {
  it('parses the sample TH11 export JSON string accurately including units, spells, and 4 heroes', () => {
    const result = parseOfficialGameExport(SAMPLE_TH11_EXPORT_JSON);

    expect(result.tag).toBe('#9Q8L2V0P');
    expect(result.townHallLevel).toBe(11);
    expect(result.hasBuilderBase).toBe(true);
    expect(result.builderHallLevel).toBe(7);
    expect(result.activeTimersCount).toBe(6);
    expect(result.ignoredCount).toBe(1);
    expect(result.ignoredIds).toContain(1000093);

    // Builder Base parsed from sample export (BH7) + 2 Gear-Ups auto-detected
    expect(result.gearUpsCompleted).toBe(2);
    expect(result.builderItems[28000003].levels).toEqual([15]); // Battle Machine
    expect(result.builderItems[1000033].levels).toHaveLength(140); // BH7 walls
    expect(result.builderItems[4000031].levels).toEqual([14]); // Raged Barbarian

    // Cannons (ID 1000008): 3x lvl 15, 3x lvl 14, 1x lvl 13 (with timer)
    const cannons = result.items[1000008];
    expect(cannons).toBeDefined();
    expect(cannons.levels).toEqual([15, 15, 15, 14, 14, 14, 13]);
    expect(cannons.timers?.[6]).toBe(145200);

    // Walls (ID 1000010): 140 + 120 + 40 = 300 walls expanded from cnt
    const walls = result.items[1000010];
    expect(walls).toBeDefined();
    expect(walls.levels).toHaveLength(300);
    expect(walls.levels[0]).toBe(12);
    expect(walls.levels[299]).toBe(10);

    // Heroes including Minion Prince (ID 28000006)
    expect(result.items[28000000].levels).toEqual([46]);
    expect(result.items[28000000].timers).toEqual([112000]);
    expect(result.items[28000006].levels).toEqual([24]);

    // Laboratory troops & spells
    expect(result.items[4000059].levels).toEqual([2]); // Electro Dragon
    expect(result.items[26000000].levels).toEqual([8]); // Lightning Spell

    // Hero Equipment & Village Helpers
    expect(result.items[90000000].levels).toEqual([12]); // Barbarian Puppet
    expect(result.items[90000010].levels).toEqual([15]); // Giant Gauntlet (Epic)
    expect(result.helpers).toEqual({
      builderApprentice: 3,
      labAssistant: 4,
      alchemist: 1,
    });
    expect(result.exportTimestamp).toBe(1764940800);
  });

  it('parses TH19 village export with Dragon Duke, Spiky Tower, Firecracker Tower, and Pets', () => {
    const th19Export = {
      tag: '#TITAN19',
      buildings: [
        { data: 1000001, lvl: 19 },
        { data: 1000107, lvl: 2, cnt: 2 }, // Spiky Tower
        { data: 1000108, lvl: 2, cnt: 2 }, // Firecracker Tower
        { data: 1000010, lvl: 20, cnt: 150 },
        { data: 1000010, lvl: 19, cnt: 200 },
      ],
      heroes: [
        { data: 28000000, lvl: 115 },
        { data: 28000007, lvl: 30 }, // Dragon Duke
      ],
      pets: [{ data: 73000017, lvl: 10 }], // Greedy Raven
    };

    const result = parseOfficialGameExport(th19Export, 'en');
    expect(result.townHallLevel).toBe(19);
    expect(result.items[1000107].levels).toEqual([2, 2]);
    expect(result.items[1000108].levels).toEqual([2, 2]);
    expect(result.items[1000010].levels).toHaveLength(350);
    expect(result.items[28000007].levels).toEqual([30]);
    expect(result.items[73000017].levels).toEqual([10]);
  });

  it('pads missing instances with level 0 up to TH limit', () => {
    const partial = {
      buildings: [
        { data: 1000001, lvl: 5 }, // TH5 allows 3 cannons
        { data: 1000008, lvl: 4, cnt: 1 },
      ],
    };

    const result = parseOfficialGameExport(partial);
    expect(result.townHallLevel).toBe(5);
    expect(result.items[1000008].levels).toEqual([4, 0, 0]);
  });

  it('throws JsonImportError on invalid or unrecognized JSON in PT-BR and EN', () => {
    expect(() => parseOfficialGameExport('')).toThrow(JsonImportError);
    expect(() => parseOfficialGameExport('', 'en')).toThrow('JSON input is empty.');
    expect(() => parseOfficialGameExport('{broken json')).toThrow(JsonImportError);
    expect(() => parseOfficialGameExport('{"hello":"world"}')).toThrow(JsonImportError);
  });

  it('auto-detects 3 Gear-Ups from Multi-Gear Tower + Geared-Up Mortar at TH19', () => {
    const th19WithGearUps = {
      buildings: [
        { data: 1000001, lvl: 19 },
        { data: 1000079, lvl: 3 }, // Multi-Gear Tower (proves Cannon + Archer Tower gear-ups)
        { data: 1000013, lvl: 17, gear_up: 1 }, // Geared-Up Mortar
      ],
    };

    const result = parseOfficialGameExport(th19WithGearUps);
    expect(result.gearUpsCompleted).toBe(3);
  });

  it('maps real official Builder Base JSON IDs accurately (Gem Mine 1000058, B.O.B Control 1000065, etc.)', () => {
    const realBh10 = {
      buildings2: [
        { data: 1000034, lvl: 10 }, // Builder Hall
        { data: 1000047, lvl: 1 }, // Non-upgradable builder shack (must NOT overwrite Gem Mine!)
        { data: 1000080, lvl: 1 }, // Battle Copter Altar (must NOT overwrite B.O.B Control!)
        { data: 1000058, lvl: 10 }, // Gem Mine Lv 10
        { data: 1000065, lvl: 5 }, // B.O.B Control Lv 5
        { data: 1000078, lvl: 10 }, // O.T.T.O.'s Outpost Lv 10
        { data: 1000081, lvl: 5 }, // BB X-Bow Lv 5
        { data: 1000082, lvl: 6 }, // Healing Hut Lv 6
        { data: 1000055, lvl: 10, cnt: 2 }, // Crusher
        { data: 1000056, lvl: 10 }, // Roaster
        { data: 1000057, lvl: 10 }, // Giant Cannon
        { data: 1000052, lvl: 10 }, // Mega Tesla
        { data: 1000063, lvl: 10 }, // Lava Launcher
      ],
      traps2: [
        { data: 12000010, lvl: 5, cnt: 6 }, // Spring Trap
        { data: 12000011, lvl: 10, cnt: 5 }, // Push Trap
        { data: 12000013, lvl: 10, cnt: 6 }, // Mine
        { data: 12000014, lvl: 10, cnt: 4 }, // Mega Mine
      ],
      units2: [
        { data: 4000041, lvl: 20 }, // Baby Dragon
        { data: 4000070, lvl: 20 }, // Hog Glider
        { data: 4000106, lvl: 20 }, // Electrofire Wizard
      ],
    };

    const result = parseOfficialGameExport(realBh10);
    expect(result.builderHallLevel).toBe(10);
    expect(result.builderItems[1000058].levels).toEqual([10]);
    expect(result.builderItems[1000065].levels).toEqual([5]);
    expect(result.builderItems[1000078].levels).toEqual([10]);
    expect(result.builderItems[1000081].levels).toEqual([5]);
    expect(result.builderItems[1000082].levels).toEqual([6]);
    expect(result.builderItems[4000041].levels).toEqual([20]);
    expect(result.builderItems[4000106].levels).toEqual([20]);
  });

  it('also accepts already-parsed object input', () => {
    const result = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    expect(result.townHallLevel).toBe(11);
    expect(result.recognizedCount).toBeGreaterThan(330);
  });
});
