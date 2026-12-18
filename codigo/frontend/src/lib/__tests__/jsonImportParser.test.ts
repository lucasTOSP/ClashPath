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
  });

  it('parses TH19 village export with Dragon Duke, Spiky Tower, Firecracker Tower, and Pets', () => {
    const th19Export = {
      tag: '#TITAN19',
      buildings: [
        { data: 1000001, lvl: 19 },
        { data: 1000102, lvl: 2, cnt: 2 }, // Spiky Tower
        { data: 1000103, lvl: 2, cnt: 2 }, // Firecracker Tower
        { data: 1000010, lvl: 20, cnt: 150 },
        { data: 1000010, lvl: 19, cnt: 200 },
      ],
      heroes: [
        { data: 28000000, lvl: 115 },
        { data: 28000007, lvl: 30 }, // Dragon Duke
      ],
      pets: [{ data: 73000013, lvl: 15 }], // Greedy Raven
    };

    const result = parseOfficialGameExport(th19Export, 'en');
    expect(result.townHallLevel).toBe(19);
    expect(result.items[1000102].levels).toEqual([2, 2]);
    expect(result.items[1000103].levels).toEqual([2, 2]);
    expect(result.items[1000010].levels).toHaveLength(350);
    expect(result.items[28000007].levels).toEqual([30]);
    expect(result.items[73000013].levels).toEqual([15]);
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
        { data: 1000090, lvl: 3 }, // Multi-Gear Tower (proves Cannon + Archer Tower gear-ups)
        { data: 1000013, lvl: 17, gear_up: 1 }, // Geared-Up Mortar
      ],
    };

    const result = parseOfficialGameExport(th19WithGearUps);
    expect(result.gearUpsCompleted).toBe(3);
  });

  it('also accepts already-parsed object input', () => {
    const result = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    expect(result.townHallLevel).toBe(11);
    expect(result.recognizedCount).toBeGreaterThan(330);
  });
});
