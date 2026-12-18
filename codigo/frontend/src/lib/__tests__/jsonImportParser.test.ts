import { describe, expect, it } from 'vitest';
import { SAMPLE_TH11_EXPORT, SAMPLE_TH11_EXPORT_JSON } from '../../data/sampleExport';
import { JsonImportError, parseOfficialGameExport } from '../jsonImportParser';

describe('jsonImportParser', () => {
  it('parses the sample TH11 export JSON string accurately', () => {
    const result = parseOfficialGameExport(SAMPLE_TH11_EXPORT_JSON);

    expect(result.tag).toBe('#9Q8L2V0P');
    expect(result.townHallLevel).toBe(11);
    expect(result.activeTimersCount).toBe(4);
    expect(result.ignoredCount).toBe(5);
    expect(result.ignoredIds).toContain(1000015);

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

    // Barbarian King (ID 28000000): lvl 46 with timer
    const king = result.items[28000000];
    expect(king.levels).toEqual([46]);
    expect(king.timers).toEqual([112000]);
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

  it('throws JsonImportError on invalid or unrecognized JSON', () => {
    expect(() => parseOfficialGameExport('')).toThrow(JsonImportError);
    expect(() => parseOfficialGameExport('{broken json')).toThrow(JsonImportError);
    expect(() => parseOfficialGameExport('{"hello":"world"}')).toThrow(JsonImportError);
  });

  it('also accepts already-parsed object input', () => {
    const result = parseOfficialGameExport(SAMPLE_TH11_EXPORT);
    expect(result.townHallLevel).toBe(11);
    expect(result.recognizedCount).toBeGreaterThan(300);
  });
});
