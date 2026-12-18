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
  goldPassDiscount: GoldPassDiscount;
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  updatedAt: string;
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
  items: Record<number, VillageItemState>;
  builderItems: Record<number, VillageItemState>;
  recognizedCount: number;
  ignoredCount: number;
  ignoredIds: number[];
  activeTimersCount: number;
}
