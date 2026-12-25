export type VillageMode = 'home' | 'builder';

export type AppView = 'tracker' | 'planner' | 'analytics' | 'accounts';

export type ProgressTargetMode = 'current_hall' | 'full_max';

export type ProgressMetricMode = 'time' | 'levels';

export type UpgradePriorityTier = 1 | 2 | 3 | 4;

export type PlannerLane = 'builder' | 'laboratory' | 'pet_house';

export type HomeCategory =
  | 'defenses'
  | 'resources'
  | 'army'
  | 'traps'
  | 'heroes'
  | 'laboratory'
  | 'pets'
  | 'equipment'
  | 'walls';

export type BuilderCategory =
  | 'bb_defenses'
  | 'bb_resources'
  | 'bb_army'
  | 'bb_traps'
  | 'bb_heroes'
  | 'bb_laboratory'
  | 'bb_walls';

export type Category = HomeCategory | BuilderCategory;

export type ResourceType = 'gold' | 'elixir' | 'dark_elixir';

export type GoldPassDiscount = 0 | 10 | 15 | 20;

export type HomeBuilderCount = 2 | 3 | 4 | 5 | 6;

export type BuilderBaseBuilderCount = 1 | 2 | 3;

export type ThemeMode = 'dark' | 'light';

export type Language = 'pt-BR' | 'en';

export type SortOption =
  | 'default'
  | 'priority'
  | 'upgrading'
  | 'fastest'
  | 'cheapest'
  | 'closest_max';

export type EquipmentRarity = 'Common' | 'Epic' | 'Legendary';

export type EquipmentHeroKey =
  | 'barbarian_king'
  | 'archer_queen'
  | 'minion_prince'
  | 'grand_warden'
  | 'royal_champion'
  | 'dragon_duke';

export type LabSubGroupFilter =
  | 'all'
  | 'elixir_troop'
  | 'dark_troop'
  | 'elixir_spell'
  | 'dark_spell'
  | 'siege'
  | 'squad';

export interface OreCost {
  shiny: number;
  glowy: number;
  starry: number;
}

export interface UpgradeLevel {
  level: number;
  cost: number;
  resource: ResourceType;
  buildTimeSeconds: number;
  minTh: number;
  /** Optional Ore upgrade cost for Hero Equipment */
  oreCost?: OreCost;
}

export interface EntityDefinition {
  id: number;
  slug: string;
  name: string;
  nameEn: string;
  category: Category;
  /** Optional subtitle/group tag */
  subGroup?:
    | 'merged'
    | 'elixir_troop'
    | 'dark_troop'
    | 'elixir_spell'
    | 'dark_spell'
    | 'siege'
    | 'squad'
    | 'bb_troop'
    | 'common_equipment'
    | 'epic_equipment'
    | 'legendary_equipment';
  /** Hero owner for Hero Equipment */
  heroOwner?: EquipmentHeroKey;
  /** Rarity for Hero Equipment */
  rarity?: EquipmentRarity;
  /** Maximum number of instances available at each Town Hall / Builder Hall level */
  maxCountByTh: Record<number, number>;
  /** Ordered list of upgrade levels starting from level 1 */
  levels: UpgradeLevel[];
  /** Optional flag for entities with many instances (like Walls) */
  isGrouped?: boolean;
}

export interface VillageItemState {
  entityId: number;
  /** Current level of each instance (0 = not built/unlocked yet) */
  levels: number[];
  /** Optional remaining upgrade timer in seconds per instance */
  timers?: (number | null)[];
}

export interface HelpersState {
  /** Builder's Apprentice (ID 93000000, Lv 0..8 — saves lvl hours/day on builders) */
  builderApprentice: number;
  /** Lab Assistant (ID 93000001, Lv 0..12 — saves lvl hours/day on Laboratory) */
  labAssistant: number;
  /** Alchemist (ID 93000002, Lv 0..7 — daily resource converter) */
  alchemist: number;
}

export interface PlannedUpgradeItem {
  id: string;
  entityId: number;
  instanceIndex: number;
  targetLevel: number;
  lane: PlannerLane;
  /** Optional explicit builder slot (0..N-1) for builder lane items */
  builderSlot?: number;
}

export interface ProgressSnapshot {
  /** Calendar date key YYYY-MM-DD */
  date: string;
  timestamp: number;
  townHallLevel: number;
  builderHallLevel: number;
  homePercent: number;
  builderPercent: number;
  homeCompletedLevels: number;
  homeTotalLevels: number;
  categories: Record<string, number>;
}

export type RushStatus =
  | 'maxed_or_balanced'
  | 'balanced'
  | 'slightly_rushed'
  | 'rushed';

export interface RushCategoryEstimate {
  category: Category;
  /** Equivalent Town Hall / Builder Hall level matched by this category */
  equivalentHall: number;
  /** Percentage of previous-hall max levels already reached (0..100) */
  prevHallMaturityPercent: number;
  totalInstances: number;
  laggingInstances: number;
}

export interface RushLaggingItem {
  entity: EntityDefinition;
  instanceIndex: number;
  currentLevel: number;
  prevHallMaxLevel: number;
  deficitLevels: number;
}

export interface RushCheckSummary {
  /** Only applicable when hallLevel >= 2 */
  applicable: boolean;
  hallLevel: number;
  prevHallLevel: number;
  overallPrevHallPercent: number;
  status: RushStatus;
  categoryEstimates: RushCategoryEstimate[];
  laggingItems: RushLaggingItem[];
}

export interface VillageProfile {
  id: string;
  name: string;
  tag?: string;
  townHallLevel: number;
  builderHallLevel: number;
  homeBuilders: HomeBuilderCount;
  builderBaseBuilders: BuilderBaseBuilderCount;
  /** Number of Home Village Gear-Ups completed (0..3) for the 6th Builder (B.O.B.) */
  gearUpsCompleted: number;
  goldPassDiscount: GoldPassDiscount;
  /** Unix timestamp (seconds) from the last imported JSON for live timer countdowns */
  exportTimestamp?: number;
  /** Village Helpers levels (Builder's Apprentice, Lab Assistant, Alchemist) */
  helpers?: HelpersState;
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  /** Locally planned upgrades for the visual Gantt planner */
  plannedUpgrades?: {
    home: PlannedUpgradeItem[];
    builder: PlannedUpgradeItem[];
  };
  /** Daily progress snapshots for evolution chart */
  history?: ProgressSnapshot[];
  updatedAt: string;
}

export interface ActiveUpgradeEntry {
  entity: EntityDefinition;
  instanceIndex: number;
  totalInstances: number;
  fromLevel: number;
  toLevel: number;
  remainingSeconds: number;
  finishTimestampMs: number;
  queue: 'builder' | 'laboratory' | 'pet_house';
}

export interface BobProgressSummary {
  builderHallReady: boolean;
  gearUpsCompleted: number;
  gearUpsReady: boolean;
  maxTroopLevel: number;
  troopReady: boolean;
  maxDefenseLevel: number;
  defenseReady: boolean;
  combinedHeroLevels: number;
  heroesReady: boolean;
  completedTasks: number;
  totalTasks: number;
  isUnlocked: boolean;
}

export interface AppPreferences {
  theme: ThemeMode;
  language: Language;
  progressMetric?: ProgressMetricMode;
}

export interface AppStorageState {
  version: number;
  activeVillageId: string;
  villages: VillageProfile[];
  preferences?: AppPreferences;
}

interface ResourceCostMap {
  gold: number;
  elixir: number;
  dark_elixir: number;
}

export interface CategoryProgress {
  category: Category;
  completedLevels: number;
  totalLevels: number;
  completedTimeSeconds: number;
  totalTimeSeconds: number;
  percentByLevels: number;
  percentByTime: number;
  percent: number;
  remainingTimeSeconds: number;
  remainingCost: ResourceCostMap;
  maxedInstances: number;
  totalInstances: number;
}

export interface VillageProgressSummary {
  metricMode: ProgressMetricMode;
  overallPercent: number;
  overallPercentByLevels: number;
  overallPercentByTime: number;
  completedLevels: number;
  totalLevels: number;
  completedTimeSeconds: number;
  totalTimeSeconds: number;
  remainingTimeSeconds: number;
  /** Remaining upgrade time excluding Laboratory & Pets (for Builder queue estimates) */
  builderTimeSeconds: number;
  /** Remaining upgrade time for Laboratory / Star Lab */
  labTimeSeconds: number;
  /** Remaining upgrade time for Pet House (Home Village only) */
  petTimeSeconds: number;
  /** Total remaining resource cost (buildings + walls) */
  remainingCost: ResourceCostMap;
  /** Remaining resource cost for buildings, heroes, troops, spells, traps (excluding walls) */
  buildingsRemainingCost: ResourceCostMap;
  /** Remaining resource cost for Walls only (upgradeable with Gold or Elixir) */
  wallsRemainingCost: number;
  /** Remaining Ore cost for owned (lvl >= 1) Hero Equipment */
  remainingOreOwned: OreCost;
  /** Remaining Ore cost for all TH-available Hero Equipment */
  remainingOreAll: OreCost;
  categories: Record<string, CategoryProgress>;
}

export interface OfficialExportEntry {
  data: number;
  lvl: number;
  cnt?: number;
  timer?: number;
  gear_up?: number | boolean;
}

export interface OfficialGameExport {
  tag?: string;
  timestamp?: number;
  // Home Village
  buildings?: OfficialExportEntry[];
  traps?: OfficialExportEntry[];
  heroes?: OfficialExportEntry[];
  units?: OfficialExportEntry[];
  spells?: OfficialExportEntry[];
  siege_machines?: OfficialExportEntry[];
  pets?: OfficialExportEntry[];
  equipment?: OfficialExportEntry[];
  hero_equipment?: OfficialExportEntry[];
  helpers?: OfficialExportEntry[];
  // Builder Base
  buildings2?: OfficialExportEntry[];
  traps2?: OfficialExportEntry[];
  heroes2?: OfficialExportEntry[];
  units2?: OfficialExportEntry[];
}

export interface ParsedImportResult {
  tag?: string;
  exportTimestamp: number;
  townHallLevel: number;
  builderHallLevel: number;
  hasBuilderBase: boolean;
  gearUpsCompleted: number;
  helpers: HelpersState;
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  recognizedCount: number;
  ignoredCount: number;
  ignoredIds: number[];
  activeTimersCount: number;
}
