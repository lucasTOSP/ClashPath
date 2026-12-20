import { describe, expect, it } from 'vitest';
import { CATEGORIES_ORDER } from '../../data/catalog';
import { createFreshSampleExport } from '../../data/sampleExport';
import { parseOfficialGameExport } from '../jsonImportParser';
import { calculateVillageProgress } from '../progressCalculator';
import { buildShareSummaryText } from '../shareProgress';
import { createVillageProfile } from '../storage';

describe('shareProgress & petTimeSeconds', () => {
  it('computes petTimeSeconds separately from builder and lab queues', () => {
    const village = createVillageProfile('TH14 Pets', 14, 7);
    const summary = calculateVillageProgress(village, 'home');
    expect(summary.petTimeSeconds).toBeGreaterThan(0);
    expect(summary.labTimeSeconds).toBeGreaterThan(0);
    expect(summary.builderTimeSeconds).toBeGreaterThan(0);
    expect(
      summary.builderTimeSeconds + summary.labTimeSeconds + summary.petTimeSeconds
    ).toBe(summary.remainingTimeSeconds);
  });

  it('formats a clean shareable summary in PT-BR and EN', () => {
    const parsed = parseOfficialGameExport(createFreshSampleExport(), 'pt-BR');
    const village = {
      ...createVillageProfile('Vila Principal', parsed.townHallLevel, parsed.builderHallLevel),
      tag: parsed.tag,
      items: parsed.items,
      builderItems: parsed.builderItems,
      helpers: parsed.helpers,
    };
    const summary = calculateVillageProgress(village, 'home');

    const textPt = buildShareSummaryText({
      village,
      mode: 'home',
      summary,
      categoriesOrder: CATEGORIES_ORDER,
      builderCount: 5,
      language: 'pt-BR',
    });
    expect(textPt).toContain('Vila Principal');
    expect(textPt).toContain('CV 11');
    expect(textPt).toContain('Heróis:');
    expect(textPt).toContain('Construtores (5x):');

    const textEn = buildShareSummaryText({
      village,
      mode: 'home',
      summary,
      categoriesOrder: CATEGORIES_ORDER,
      builderCount: 5,
      language: 'en',
    });
    expect(textEn).toContain('TH 11');
    expect(textEn).toContain('Heroes:');
    expect(textEn).toContain('Builders (5x):');
  });
});
