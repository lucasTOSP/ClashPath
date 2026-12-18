export type VillageMode = 'home' | 'builder';

export type HomeCategory =
  | 'defenses'
  | 'resources'
  | 'army'
  | 'traps'
  | 'heroes'
  | 'laboratory'
  | 'pets'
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

export interface UpgradeLevel {
  level: number;
  cost: number;
  resource: ResourceType;
  buildTimeSeconds: number;
  minTh: number;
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
    | 'bb_troop';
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
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  updatedAt: string;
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
}

export interface AppStorageState {
  version: number;
  activeVillageId: string;
  villages: VillageProfile[];
  preferences?: AppPreferences;
}

export interface CategoryProgress {
  category: Category;
  completedLevels: number;
  totalLevels: number;
  percent: number;
  remainingTimeSeconds: number;
  remainingCost: {
    gold: number;
    elixir: number;
    dark_elixir: number;
  };
  maxedInstances: number;
  totalInstances: number;
}

export interface VillageProgressSummary {
  overallPercent: number;
  completedLevels: number;
  totalLevels: number;
  remainingTimeSeconds: number;
  remainingCost: {
    gold: number;
    elixir: number;
    dark_elixir: number;
  };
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
  // Builder Base
  buildings2?: OfficialExportEntry[];
  traps2?: OfficialExportEntry[];
  heroes2?: OfficialExportEntry[];
  units2?: OfficialExportEntry[];
}

export interface ParsedImportResult {
  tag?: string;
  townHallLevel: number;
  builderHallLevel: number;
  hasBuilderBase: boolean;
  gearUpsCompleted: number;
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  recognizedCount: number;
  ignoredCount: number;
  ignoredIds: number[];
  activeTimersCount: number;
}
