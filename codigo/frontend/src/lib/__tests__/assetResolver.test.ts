import { describe, expect, it } from 'vitest';
import {
  getBuilderHallSpriteCandidates,
  getHelperSpriteCandidates,
  getSpriteCandidates,
  getTownHallSpriteCandidates,
} from '../assetResolver';

describe('assetResolver', () => {
  it('resolves exact level sprites for leveled Home Village buildings and updates when level changes', () => {
    const lvl13 = getSpriteCandidates('defenses', 'cannon', 13);
    expect(lvl13[0]).toBe('/assets/defenses/cannon/lvl_13.webp');
    expect(lvl13[1]).toBe('/assets/defenses/cannon/lvl_13.png');

    const lvl14 = getSpriteCandidates('defenses', 'cannon', 14);
    expect(lvl14[0]).toBe('/assets/defenses/cannon/lvl_14.webp');
    expect(lvl14[0]).not.toBe(lvl13[0]);
  });

  it('uses level 1 sprite preview when building is at level 0 (unbuilt)', () => {
    const lvl0 = getSpriteCandidates('army', 'blacksmith', 0);
    expect(lvl0[0]).toBe('/assets/army/blacksmith/lvl_1.webp');
  });

  it('resolves single-sprite categories directly to default.webp regardless of level', () => {
    expect(getSpriteCandidates('heroes', 'barbarian_king', 85)[0]).toBe(
      '/assets/heroes/barbarian_king/default.webp'
    );
    expect(getSpriteCandidates('laboratory', 'sky_wagon', 4)[0]).toBe(
      '/assets/laboratory/sky_wagon/default.webp'
    );
    expect(getSpriteCandidates('pets', 'greedy_raven', 10)[0]).toBe(
      '/assets/pets/greedy_raven/default.webp'
    );
    expect(getSpriteCandidates('equipment', 'blizzard_axe', 33)[0]).toBe(
      '/assets/equipment/blizzard_axe/default.webp'
    );
  });

  it('resolves Town Hall and Builder Hall level sprites', () => {
    expect(getTownHallSpriteCandidates(19)[0]).toBe('/assets/town_hall/lvl_19.webp');
    expect(getBuilderHallSpriteCandidates(10)[0]).toBe(
      '/assets/builder_base/builder_hall/lvl_10.webp'
    );
  });

  it('resolves Builder Base leveled buildings under builder_base/', () => {
    expect(getSpriteCandidates('bb_defenses', 'roaster', 10)[0]).toBe(
      '/assets/builder_base/defenses/roaster/lvl_10.webp'
    );
  });

  it('resolves broken (lvl_0) sprites for unbuilt Gem Mine and Clock Tower', () => {
    expect(getSpriteCandidates('bb_resources', 'gem_mine', 0)[0]).toBe(
      '/assets/builder_base/resources/gem_mine/lvl_0.webp'
    );
    expect(getSpriteCandidates('bb_resources', 'gem_mine', 1)[0]).toBe(
      '/assets/builder_base/resources/gem_mine/lvl_1.webp'
    );
    expect(getSpriteCandidates('bb_resources', 'clock_tower', 0)[0]).toBe(
      '/assets/builder_base/resources/clock_tower/lvl_0.webp'
    );
    expect(getSpriteCandidates('bb_resources', 'clock_tower', 1)[0]).toBe(
      '/assets/builder_base/resources/clock_tower/lvl_1.webp'
    );
  });

  it('resolves Village Helper sprites', () => {
    expect(getHelperSpriteCandidates('builder_apprentice')[0]).toBe(
      '/assets/helpers/builder_apprentice/default.webp'
    );
    expect(getHelperSpriteCandidates('lab_assistant')[0]).toBe(
      '/assets/helpers/lab_assistant/default.webp'
    );
    expect(getHelperSpriteCandidates('alchemist')[0]).toBe(
      '/assets/helpers/alchemist/default.webp'
    );
  });
});
