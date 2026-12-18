export type Category =
  | 'defenses'
  | 'resources'
  | 'army'
  | 'traps'
  | 'heroes'
  | 'laboratory'
  | 'pets'
  | 'walls';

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
  /** Optional subtitle/group tag (e.g. 'merged', 'elixir_troop', 'dark_troop', 'elixir_spell', 'dark_spell', 'siege') */
  subGroup?:
    | 'merged'
    | 'elixir_troop'
    | 'dark_troop'
    | 'elixir_spell'
    | 'dark_spell'
    | 'siege';
  /** Maximum number of instances available at each Town Hall level */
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
  goldPassDiscount: GoldPassDiscount;
  items: Record<number, VillageItemState>;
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
  categories: Record<Category, CategoryProgress>;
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
  buildings?: OfficialExportEntry[];
  traps?: OfficialExportEntry[];
  heroes?: OfficialExportEntry[];
  units?: OfficialExportEntry[];
  spells?: OfficialExportEntry[];
  siege_machines?: OfficialExportEntry[];
  pets?: OfficialExportEntry[];
}

export interface ParsedImportResult {
  tag?: string;
  townHallLevel: number;
  items: Record<number, VillageItemState>;
  recognizedCount: number;
  ignoredCount: number;
  ignoredIds: number[];
  activeTimersCount: number;
}
