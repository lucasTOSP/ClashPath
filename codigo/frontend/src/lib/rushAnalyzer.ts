import {
  BUILDER_CATALOG,
  BUILDER_CATEGORIES_ORDER,
  getMaxCountForBh,
} from '../data/builderCatalog';
import {
  CATALOG,
  CATEGORIES_ORDER,
  getMaxCountForTh,
  getMaxLevelForTh,
} from '../data/catalog';
import {
  Category,
  EntityDefinition,
  RushCategoryEstimate,
  RushCheckSummary,
  RushLaggingItem,
  RushStatus,
  VillageMode,
  VillageProfile,
} from '../types/game';
import { getNormalizedInstanceLevels } from './progressCalculator';
import { getPrioritySortWeight } from './upgradePriority';

function getMaxCount(
  entity: EntityDefinition,
  hallLevel: number,
  isBuilder: boolean
): number {
  return isBuilder
    ? getMaxCountForBh(entity, hallLevel)
    : getMaxCountForTh(entity, hallLevel);
}

/**
 * Analyzes how rushed or balanced a village is relative to the previous Hall level (TH - 1 / BH - 1).
 * Hero Equipment is intentionally excluded so Ore-gated gear never falsely flags a base as rushed.
 */
export function analyzeRushStatus(
  village: VillageProfile,
  mode: VillageMode
): RushCheckSummary {
  const isBuilder = mode === 'builder';
  const hallLevel = isBuilder ? village.builderHallLevel : village.townHallLevel;

  if (hallLevel <= 1) {
    return {
      applicable: false,
      hallLevel,
      prevHallLevel: 1,
      overallPrevHallPercent: 100,
      status: 'maxed_or_balanced',
      categoryEstimates: [],
      laggingItems: [],
    };
  }

  const prevHallLevel = hallLevel - 1;
  const catalog = isBuilder ? BUILDER_CATALOG : CATALOG;
  const categoriesOrder = (
    isBuilder ? BUILDER_CATEGORIES_ORDER : CATEGORIES_ORDER
  ).filter((c) => c !== 'equipment');
  const itemsMap = isBuilder ? village.builderItems ?? {} : village.items ?? {};

  let totalPrevRequired = 0;
  let totalPrevAchieved = 0;

  const categoryEstimates: RushCategoryEstimate[] = [];
  const laggingItems: RushLaggingItem[] = [];

  for (const cat of categoriesOrder) {
    const catEntities = catalog.filter((e) => e.category === cat);
    let catPrevReq = 0;
    let catPrevAch = 0;
    let totalInstances = 0;
    let laggingInstances = 0;

    for (const entity of catEntities) {
      const countAtCurrent = getMaxCount(entity, hallLevel, isBuilder);
      const maxAtCurrent = getMaxLevelForTh(entity, hallLevel);
      if (countAtCurrent === 0 || maxAtCurrent === 0) continue;

      totalInstances += countAtCurrent;

      const countAtPrev = Math.min(
        countAtCurrent,
        getMaxCount(entity, prevHallLevel, isBuilder)
      );
      const maxAtPrev = getMaxLevelForTh(entity, prevHallLevel);
      if (countAtPrev === 0 || maxAtPrev === 0) continue;

      const levels = getNormalizedInstanceLevels(
        entity,
        hallLevel,
        itemsMap[entity.id]
      );
      // Sort descending so newly placed TH-current level-0 buildings don't unfairly mask existing high-level ones
      const sortedDesc = [...levels].sort((a, b) => b - a);

      for (let i = 0; i < countAtPrev; i++) {
        const lvl = sortedDesc[i] ?? 0;
        catPrevReq += maxAtPrev;
        catPrevAch += Math.min(lvl, maxAtPrev);

        if (lvl < maxAtPrev) {
          laggingInstances++;
          if (!entity.isGrouped) {
            laggingItems.push({
              entity,
              instanceIndex: i,
              currentLevel: lvl,
              prevHallMaxLevel: maxAtPrev,
              deficitLevels: maxAtPrev - lvl,
            });
          }
        }
      }

      // Add a single grouped lagging entry for Walls if average wall level is below prevHall max
      if (entity.isGrouped && countAtPrev > 0) {
        const avgWall =
          sortedDesc.slice(0, countAtPrev).reduce((sum, v) => sum + v, 0) /
          countAtPrev;
        if (Math.floor(avgWall) < maxAtPrev) {
          laggingItems.push({
            entity,
            instanceIndex: 0,
            currentLevel: Math.floor(avgWall),
            prevHallMaxLevel: maxAtPrev,
            deficitLevels: maxAtPrev - Math.floor(avgWall),
          });
        }
      }
    }

    if (totalInstances === 0) continue;

    totalPrevRequired += catPrevReq;
    totalPrevAchieved += catPrevAch;

    // Estimate equivalent Hall level: highest Hall h in [1..hallLevel] where category reaches >= 90% of h's max
    let equivalentHall = 1;
    for (let h = 1; h <= hallLevel; h++) {
      let reqH = 0;
      let achH = 0;
      for (const entity of catEntities) {
        const cntCur = getMaxCount(entity, hallLevel, isBuilder);
        const cntH = Math.min(cntCur, getMaxCount(entity, h, isBuilder));
        const maxH = getMaxLevelForTh(entity, h);
        if (cntH === 0 || maxH === 0) continue;

        const levels = getNormalizedInstanceLevels(
          entity,
          hallLevel,
          itemsMap[entity.id]
        );
        const sortedDesc = [...levels].sort((a, b) => b - a);
        for (let i = 0; i < cntH; i++) {
          reqH += maxH;
          achH += Math.min(sortedDesc[i] ?? 0, maxH);
        }
      }
      if (reqH > 0 && achH / reqH >= 0.9) {
        equivalentHall = h;
      }
    }

    categoryEstimates.push({
      category: cat as Category,
      equivalentHall,
      prevHallMaturityPercent:
        catPrevReq > 0 ? (catPrevAch / catPrevReq) * 100 : 100,
      totalInstances,
      laggingInstances,
    });
  }

  const overallPrevHallPercent =
    totalPrevRequired > 0 ? (totalPrevAchieved / totalPrevRequired) * 100 : 100;

  let status: RushStatus;
  if (overallPrevHallPercent >= 95) {
    status = 'maxed_or_balanced';
  } else if (overallPrevHallPercent >= 85) {
    status = 'balanced';
  } else if (overallPrevHallPercent >= 65) {
    status = 'slightly_rushed';
  } else {
    status = 'rushed';
  }

  laggingItems.sort((a, b) => {
    if (b.deficitLevels !== a.deficitLevels) {
      return b.deficitLevels - a.deficitLevels;
    }
    return getPrioritySortWeight(a.entity) - getPrioritySortWeight(b.entity);
  });

  return {
    applicable: true,
    hallLevel,
    prevHallLevel,
    overallPrevHallPercent,
    status,
    categoryEstimates,
    laggingItems: laggingItems.slice(0, 15),
  };
}
