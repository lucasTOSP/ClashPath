import {
  Category,
  EntityDefinition,
  EquipmentHeroKey,
  LabSubGroupFilter,
  Language,
  SortOption,
  VillageMode,
} from '../types/game';

interface Translations {
  homeVillageTab: string;
  builderBaseTab: string;
  thShort: string;
  bhShort: string;
  lvlShort: string;
  villageLabel: string;
  townHallLabel: string;
  builderHallLabel: string;
  buildersLabel: string;
  builderBaseBuildersTooltip: (count: number) => string;
  homeBuildersTooltip: (count: number) => string;
  goldPassLabel: string;
  goldPassNone: string;
  importJsonButton: string;
  renameVillageTitle: string;
  addVillageTitle: string;
  deleteVillageTitle: string;
  saveNameTitle: string;
  cancelTitle: string;
  switchToLight: string;
  switchToDark: string;
  switchLanguage: string;
  overallProgress: (hallLabel: string, level: number) => string;
  levelsCompleted: (done: string, total: string) => string;
  discountActive: (discount: number) => string;
  remainingTimeTitle: string;
  completedLabel: string;
  basedOnBuilders: (count: number, mode: VillageMode) => string;
  allMaxedForHall: (hallLabel: string) => string;
  labQueueLabel: string;
  starLabQueueLabel: string;
  petsQueueLabel: string;
  // Share Progress Modal
  shareProgressButton: string;
  shareModalTitle: string;
  shareModalSubtitle: string;
  copySummaryButton: string;
  copiedSummaryButton: string;
  downloadCardButton: string;
  shareHeroesLabel: string;
  shareBuildersLabel: string;
  shareCategoriesLabel: string;
  // Lab Subfilters
  labFilters: Record<LabSubGroupFilter, string>;
  // B.O.B. 6th Builder Card
  bobCardTitle: string;
  bobCardSubtitle: string;
  bobUnlockedBadge: string;
  bobEnableSixthButton: string;
  bobSixthActiveBadge: string;
  bobTaskBh9: (bh: number) => string;
  bobTaskGearUps: (done: number) => string;
  bobTaskTroop18: (maxLvl: number) => string;
  bobTaskDefense9: (maxLvl: number) => string;
  bobTaskHeroes45: (total: number) => string;
  bobBotoNote: string;
  buildingsResourcesLabel: string;
  wallsResourcesLabel: string;
  wallsResourceHint: string;
  goldLabel: string;
  elixirLabel: string;
  darkElixirLabel: string;
  builderGoldLabel: string;
  builderElixirLabel: string;
  // Active Upgrades Panel
  activeUpgradesTitle: string;
  activeBuildersBadge: (busy: number, total: number) => string;
  activeLabBadge: (busy: number) => string;
  activePetsBadge: (busy: number) => string;
  nextFreeBuilderBadge: (countdown: string) => string;
  freeBuildersBadge: (free: number) => string;
  applyCompletedUpgradeButton: (toLevel: number) => string;
  finishesAt: (dateStr: string) => string;
  upgradeDoneLabel: string;
  showPanelLabel: string;
  hidePanelLabel: string;
  // Village Helpers Bar
  helpersTitle: string;
  helperDailyBoost: (hours: number) => string;
  helperAlchemistDesc: string;
  helperLockedTh: (th: number) => string;
  apprenticeActiveBadge: (hours: number) => string;
  labAssistantActiveBadge: (hours: number, estDuration: string) => string;
  // Hero Equipment & Ores
  oreSummaryTitle: string;
  oreOwnedOnlyLabel: string;
  oreIncludeUnownedLabel: string;
  shinyOreLabel: string;
  glowyOreLabel: string;
  starryOreLabel: string;
  allHeroesFilter: string;
  heroNames: Record<EquipmentHeroKey, string>;
  notUnlockedLabel: string;
  // Sort Options
  sortLabel: string;
  sortOptions: Record<SortOption, string>;
  unlocksLater: string;
  maxedCount: (maxed: number, total: number) => string;
  searchPlaceholder: string;
  onlyPendingButton: string;
  manualEditButton: string;
  manualEditActiveTitle: string;
  manualEditLockedTitle: string;
  emptyBannerTitle: (mode: VillageMode) => string;
  emptyBannerDesc: string;
  testSampleButton: string;
  pasteJsonButton: string;
  allCategoryMaxed: (categoryLabel: string, hallLabel: string, lvl: number) => string;
  noItemsInCategory: (categoryLabel: string, hallLabel: string, lvl: number) => string;
  clearSearch: string;
  showMaxedToo: string;
  maxForHallBadge: (hallLabel: string, lvl: number) => string;
  maxLevelForHall: (hallLabel: string, lvl: number, maxLvl: number) => string;
  maxAllButton: string;
  maxAllTitle: (name: string, maxLvl: number) => string;
  notBuilt: string;
  levelLabel: (lvl: number) => string;
  nextLevelEach: (nextLvl: number) => string;
  eachLabel: string;
  atMaxForHall: (hallLabel: string, lvl: number) => string;
  decreaseLevelTitle: string;
  increaseLevelTitle: string;
  setMaxLevelTitle: (maxLvl: number) => string;
  maxShort: string;
  reduceOneWallTitle: string;
  // Import Modal
  importModalTitle: string;
  importModalSubtitle: string;
  importHowToTitle: string;
  importSteps: [string, string, string, string];
  jsonContentLabel: string;
  loadSampleButton: string;
  validJsonPreviewTitle: string;
  previewTownHall: string;
  previewBuilderHall: string;
  previewTag: string;
  tagNotProvided: string;
  previewRecognized: string;
  previewActiveTimers: string;
  ignoredNotice: (count: number) => string;
  updateCurrentVillage: (name: string) => string;
  createNewVillageOption: string;
  newVillagePlaceholder: string;
  cancelButton: string;
  applyImportButton: string;
  genericJsonError: string;
  // Footer
  fanContentPrefix: string;
  fanContentLinkText: string;
  fanContentUrl: string;
  footerMeta: string;
  // Subgroups
  subGroups: Record<NonNullable<EntityDefinition['subGroup']>, string>;
  // Categories
  categories: Record<Category, string>;
}

const PT_BR: Translations = {
  homeVillageTab: 'Vila Principal',
  builderBaseTab: 'Base do Construtor',
  thShort: 'CV',
  bhShort: 'CC',
  lvlShort: 'Nv.',
  villageLabel: 'Conta:',
  townHallLabel: 'Centro da Vila:',
  builderHallLabel: 'Casa do construtor:',
  buildersLabel: 'Construtores:',
  builderBaseBuildersTooltip: (count) =>
    count === 1
      ? '1 construtor (Mestre Construtor)'
      : count === 2
      ? '2 construtores (Mestre + O.T.T.O. no CC 6+)'
      : '3 construtores (Mestre + O.T.T.O. + B.O.T.O.)',
  homeBuildersTooltip: (count) =>
    count === 6
      ? '6 construtores (5 Cabanas + 6º Construtor B.O.B.)'
      : `${count} construtores`,
  goldPassLabel: 'Bilhete Dourado:',
  goldPassNone: 'Sem',
  importJsonButton: 'Importar JSON do Jogo',
  renameVillageTitle: 'Renomear conta',
  addVillageTitle: 'Adicionar nova conta',
  deleteVillageTitle: 'Excluir conta atual',
  saveNameTitle: 'Salvar nome',
  cancelTitle: 'Cancelar',
  switchToLight: 'Ativar modo claro',
  switchToDark: 'Ativar modo noturno',
  switchLanguage: 'Mudar idioma para Inglês',
  overallProgress: (hall, lvl) => `Progresso Geral (${hall} ${lvl})`,
  levelsCompleted: (done, total) => `${done} de ${total} níveis concluídos`,
  discountActive: (d) => `-${d}% ativo`,
  remainingTimeTitle: 'Tempo Restante',
  completedLabel: 'Concluído!',
  basedOnBuilders: (count, mode) => {
    if (mode === 'builder') {
      if (count === 1) return 'Baseado em 1 construtor (Mestre)';
      if (count === 2) return 'Baseado em 2 construtores (Mestre + O.T.T.O.)';
      return 'Baseado em 3 construtores (Mestre + O.T.T.O. + B.O.T.O.)';
    }
    return count === 6
      ? 'Baseado em 6 construtores (incl. B.O.B.)'
      : `Baseado em ${count} construtores`;
  },
  allMaxedForHall: (hall) =>
    `Todos os itens catalogados estão no máximo deste ${hall}.`,
  labQueueLabel: 'Lab',
  starLabQueueLabel: 'Lab. Estelar',
  petsQueueLabel: 'Pets',
  shareProgressButton: 'Compartilhar',
  shareModalTitle: 'Compartilhar Progresso',
  shareModalSubtitle: 'Copie o resumo para o clã ou baixe o card visual em PNG',
  copySummaryButton: 'Copiar Resumo',
  copiedSummaryButton: 'Copiado!',
  downloadCardButton: 'Baixar Card (.png)',
  shareHeroesLabel: 'Heróis',
  shareBuildersLabel: 'Construtores',
  shareCategoriesLabel: 'Categorias',
  labFilters: {
    all: 'Todos',
    elixir_troop: 'Tropas Elixir',
    dark_troop: 'Tropas Negras',
    elixir_spell: 'Feitiços Elixir',
    dark_spell: 'Feitiços Sombrios',
    siege: 'Cerco',
    squad: 'Equipes',
  },
  bobCardTitle: 'Progresso do 6º Construtor (B.O.B.)',
  bobCardSubtitle:
    'Complete os 4 requisitos na Base do Construtor (CC 9+) para liberar o 6º construtor na Vila Principal',
  bobUnlockedBadge: 'B.O.B. Desbloqueado!',
  bobEnableSixthButton: 'Ativar 6º construtor na Vila Principal',
  bobSixthActiveBadge: '6º construtor ativo',
  bobTaskBh9: (bh) => `Casa do Construtor Nv. 9+ (atual: CC ${bh})`,
  bobTaskGearUps: (done) => `3 Modificações na Vila Principal (${done}/3)`,
  bobTaskTroop18: (maxLvl) => `1 Tropa no Nv. 18+ (máx. atual: ${maxLvl}/18)`,
  bobTaskDefense9: (maxLvl) => `1 Defesa no Nv. 9+ (máx. atual: ${maxLvl}/9)`,
  bobTaskHeroes45: (total) => `Heróis somando 45 níveis (${total}/45)`,
  bobBotoNote:
    'Dica: Na Base do Construtor você pode usar até 3 construtores — Mestre (CC 1), O.T.T.O. (CC 6) e B.O.T.O. (desbloqueável com gemas).',
  buildingsResourcesLabel: 'Construções e Melhorias',
  wallsResourcesLabel: 'Muros (Ouro ou Elixir)',
  wallsResourceHint: 'Sem tempo de construtor',
  goldLabel: 'Ouro',
  elixirLabel: 'Elixir',
  darkElixirLabel: 'Negro',
  builderGoldLabel: 'Ouro do construtor',
  builderElixirLabel: 'Elixir do construtor',
  activeUpgradesTitle: 'Em Melhoria Agora',
  activeBuildersBadge: (busy, total) => `Construtores: ${busy}/${total}`,
  activeLabBadge: (busy) => `Lab: ${busy}/1`,
  activePetsBadge: (busy) => `Pets: ${busy}/1`,
  nextFreeBuilderBadge: (countdown) => `Próximo livre em ${countdown}`,
  freeBuildersBadge: (free) =>
    free === 1 ? '1 construtor livre' : `${free} construtores livres`,
  applyCompletedUpgradeButton: (toLevel) => `Aplicar Nv. ${toLevel}`,
  finishesAt: (dateStr) => `Termina ${dateStr}`,
  upgradeDoneLabel: 'Pronto!',
  showPanelLabel: 'Expandir',
  hidePanelLabel: 'Recolher',
  helpersTitle: 'Ajudantes da Vila',
  helperDailyBoost: (hours) => `+${hours}h/dia`,
  helperAlchemistDesc: 'Conversão diária de recursos',
  helperLockedTh: (th) => `Libera no CV ${th}`,
  apprenticeActiveBadge: (hours) => `+${hours}h/dia Aprendiz`,
  labAssistantActiveBadge: (hours, est) =>
    `Lab: ${est} (+${hours}h/dia Assistente)`,
  oreSummaryTitle: 'Minérios Restantes (Ferreiro)',
  oreOwnedOnlyLabel: 'Apenas desbloqueados',
  oreIncludeUnownedLabel: 'Todos do CV',
  shinyOreLabel: 'Minério azul',
  glowyOreLabel: 'Minério brilhante',
  starryOreLabel: 'Minério estelar',
  allHeroesFilter: 'Todos os Heróis',
  heroNames: {
    barbarian_king: 'Rei Bárbaro',
    archer_queen: 'Rainha Arqueira',
    minion_prince: 'Príncipe Servo',
    grand_warden: 'Grande Guardião',
    royal_champion: 'Campeã Real',
    dragon_duke: 'Duque Dracônico',
  },
  notUnlockedLabel: 'Não desbloqueado',
  sortLabel: 'Ordenar:',
  sortOptions: {
    default: 'Padrão',
    upgrading: 'Em melhoria primeiro',
    fastest: 'Mais rápido',
    cheapest: 'Mais barato',
    closest_max: 'Mais próximo do máx.',
  },
  unlocksLater: 'Desbloqueia depois',
  maxedCount: (maxed, total) => `${maxed}/${total} no máx`,
  searchPlaceholder: 'Buscar item...',
  onlyPendingButton: 'Apenas pendentes',
  manualEditButton: 'Edição manual',
  manualEditActiveTitle: 'Edição manual ativada — clique para travar nos níveis importados',
  manualEditLockedTitle: 'Níveis travados (JSON importado) — clique para editar manualmente',
  emptyBannerTitle: (mode) =>
    mode === 'builder'
      ? 'Sua Base do Construtor ainda está zerada!'
      : 'Sua vila ainda está zerada!',
  emptyBannerDesc:
    'Cole o JSON exportado direto do Clash of Clans para preencher Vila Principal e Base do Construtor automaticamente, ou carregue o exemplo em 1 clique.',
  testSampleButton: 'Testar com Exemplo (CV 11 / CC 7)',
  pasteJsonButton: 'Colar meu JSON',
  allCategoryMaxed: (cat, hall, lvl) =>
    `Tudo em ${cat} já está no máximo do ${hall} ${lvl}!`,
  noItemsInCategory: (cat, hall, lvl) =>
    `Nenhum item de ${cat} disponível para este filtro no ${hall} ${lvl}.`,
  clearSearch: 'Limpar busca',
  showMaxedToo: 'Mostrar também maximizados',
  maxForHallBadge: (hall, lvl) => `Máx ${hall} ${lvl}`,
  maxLevelForHall: (hall, lvl, maxLvl) => `Máx ${hall} ${lvl}: Nv. ${maxLvl}`,
  maxAllButton: 'Máx todos',
  maxAllTitle: (name, maxLvl) =>
    `Definir todas as instâncias de ${name} para Nv. ${maxLvl}`,
  notBuilt: 'Não construídos',
  levelLabel: (lvl) => `Nível ${lvl}`,
  nextLevelEach: (nextLvl) => `Próx. Nv. ${nextLvl}:`,
  eachLabel: 'cada',
  atMaxForHall: (hall, lvl) => `No nível máximo do ${hall} ${lvl}`,
  decreaseLevelTitle: 'Diminuir nível',
  increaseLevelTitle: 'Aumentar nível',
  setMaxLevelTitle: (maxLvl) => `Definir para o nível máximo (${maxLvl})`,
  maxShort: 'Máx',
  reduceOneWallTitle: 'Reduzir 1 muro deste nível',
  importModalTitle: 'Importar JSON Oficial do Jogo',
  importModalSubtitle:
    'Atualiza Vila Principal e Base do Construtor automaticamente em segundos',
  importHowToTitle: 'Como copiar o JSON no Clash of Clans:',
  importSteps: [
    'Abra o Clash of Clans e toque em Configurações (engrenagem).',
    'Toque em Mais Configurações.',
    'Role até Exportar dados e toque em Copiar.',
    'Cole o conteúdo abaixo ou teste agora com a vila de exemplo.',
  ],
  jsonContentLabel: 'Conteúdo JSON',
  loadSampleButton: 'Carregar exemplo (CV 11 + CC 7)',
  validJsonPreviewTitle: 'JSON válido! Pré-visualização pronta para importar:',
  previewTownHall: 'Centro da Vila',
  previewBuilderHall: 'Casa do construtor',
  previewTag: 'Tag',
  tagNotProvided: 'Não informada',
  previewRecognized: 'Itens reconhecidos',
  previewActiveTimers: 'Melhorias ativas',
  ignoredNotice: (count) =>
    `Nota: ${count} item(ns) ainda não catalogado(s) foram ignorados com segurança.`,
  updateCurrentVillage: (name) => `Atualizar conta atual (${name})`,
  createNewVillageOption: 'Criar nova conta',
  newVillagePlaceholder: 'Nome da nova conta (ex.: Conta Secundária)',
  cancelButton: 'Cancelar',
  applyImportButton: 'Aplicar Importação',
  genericJsonError: 'Erro ao interpretar o JSON fornecido.',
  fanContentPrefix:
    'Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a',
  fanContentLinkText: 'Política de Conteúdo de Fãs da Supercell',
  fanContentUrl: 'https://supercell.com/en/fan-content-policy/pt/',
  footerMeta:
    '100% Client-Side • CV 1–19 & CC 1–10 • Dados salvos no navegador • PWA Instalável',
  subGroups: {
    merged: 'Defesa Fundida',
    elixir_troop: 'Tropa de Elixir',
    dark_troop: 'Tropa Negra',
    elixir_spell: 'Feitiço de Elixir',
    dark_spell: 'Feitiço Sombrio',
    siege: 'Máquina de Cerco',
    squad: 'Equipe',
    bb_troop: 'Tropa Constr.',
    common_equipment: 'Comum',
    epic_equipment: 'Épico',
    legendary_equipment: 'Lendário',
  },
  categories: {
    defenses: 'Defesas',
    resources: 'Recursos',
    army: 'Exército',
    traps: 'Armadilhas',
    heroes: 'Heróis',
    laboratory: 'Laboratório',
    pets: 'Pets',
    equipment: 'Equipamentos',
    walls: 'Muros',
    bb_defenses: 'Defesas',
    bb_resources: 'Recursos',
    bb_army: 'Exército',
    bb_traps: 'Armadilhas',
    bb_heroes: 'Heróis',
    bb_laboratory: 'Lab. Estelar',
    bb_walls: 'Muros',
  },
};

const EN: Translations = {
  homeVillageTab: 'Home Village',
  builderBaseTab: 'Builder Base',
  thShort: 'TH',
  bhShort: 'BH',
  lvlShort: 'Lv.',
  villageLabel: 'Account:',
  townHallLabel: 'Town Hall:',
  builderHallLabel: 'Builder Hall:',
  buildersLabel: 'Builders:',
  builderBaseBuildersTooltip: (count) =>
    count === 1
      ? '1 builder (Master Builder)'
      : count === 2
      ? '2 builders (Master Builder + O.T.T.O at BH 6+)'
      : '3 builders (Master Builder + O.T.T.O + B.O.T.O)',
  homeBuildersTooltip: (count) =>
    count === 6
      ? "6 builders (5 Builder's Huts + B.O.B)"
      : `${count} builders`,
  goldPassLabel: 'Gold Pass:',
  goldPassNone: 'None',
  importJsonButton: 'Import Game JSON',
  renameVillageTitle: 'Rename account',
  addVillageTitle: 'Add new account',
  deleteVillageTitle: 'Delete current account',
  saveNameTitle: 'Save name',
  cancelTitle: 'Cancel',
  switchToLight: 'Switch to light mode',
  switchToDark: 'Switch to dark mode',
  switchLanguage: 'Switch language to Portuguese',
  overallProgress: (hall, lvl) => `Overall Progress (${hall} ${lvl})`,
  levelsCompleted: (done, total) => `${done} of ${total} levels completed`,
  discountActive: (d) => `-${d}% active`,
  remainingTimeTitle: 'Remaining Time',
  completedLabel: 'Maxed!',
  basedOnBuilders: (count, mode) => {
    if (mode === 'builder') {
      if (count === 1) return 'Based on 1 builder (Master Builder)';
      if (count === 2) return 'Based on 2 builders (Master Builder + O.T.T.O)';
      return 'Based on 3 builders (Master Builder + O.T.T.O + B.O.T.O)';
    }
    return count === 6
      ? 'Based on 6 builders (incl. B.O.B)'
      : `Based on ${count} builders`;
  },
  allMaxedForHall: (hall) =>
    `All cataloged items are maxed for this ${hall}.`,
  labQueueLabel: 'Lab',
  starLabQueueLabel: 'Star Lab',
  petsQueueLabel: 'Pets',
  shareProgressButton: 'Share',
  shareModalTitle: 'Share Progress',
  shareModalSubtitle: 'Copy a formatted summary for your clan or download a PNG card',
  copySummaryButton: 'Copy Summary',
  copiedSummaryButton: 'Copied!',
  downloadCardButton: 'Download Card (.png)',
  shareHeroesLabel: 'Heroes',
  shareBuildersLabel: 'Builders',
  shareCategoriesLabel: 'Categories',
  labFilters: {
    all: 'All',
    elixir_troop: 'Elixir Troops',
    dark_troop: 'Dark Troops',
    elixir_spell: 'Elixir Spells',
    dark_spell: 'Dark Spells',
    siege: 'Siege',
    squad: 'Squads',
  },
  bobCardTitle: '6th Builder (B.O.B) Unlock Progress',
  bobCardSubtitle:
    'Complete all 4 Builder Base requirements (BH 9+) to unlock B.O.B as the 6th builder in your Home Village',
  bobUnlockedBadge: 'B.O.B Unlocked!',
  bobEnableSixthButton: 'Enable 6th builder in Home Village',
  bobSixthActiveBadge: '6th builder active',
  bobTaskBh9: (bh) => `Builder Hall Lv. 9+ (current: BH ${bh})`,
  bobTaskGearUps: (done) => `3 Home Village Gear-Ups (${done}/3)`,
  bobTaskTroop18: (maxLvl) => `Any 1 Troop to Lv. 18+ (best: ${maxLvl}/18)`,
  bobTaskDefense9: (maxLvl) => `Any 1 Defense to Lv. 9+ (best: ${maxLvl}/9)`,
  bobTaskHeroes45: (total) => `Combined Hero Levels 45+ (${total}/45)`,
  bobBotoNote:
    'Tip: Builder Base supports up to 3 builders — Master Builder (BH 1), O.T.T.O (BH 6), and B.O.T.O (unlockable via gems).',
  buildingsResourcesLabel: 'Buildings & Upgrades',
  wallsResourcesLabel: 'Walls (Gold or Elixir)',
  wallsResourceHint: 'No builder time',
  goldLabel: 'Gold',
  elixirLabel: 'Elixir',
  darkElixirLabel: 'Dark',
  builderGoldLabel: 'Builder Gold',
  builderElixirLabel: 'Builder Elixir',
  activeUpgradesTitle: 'Upgrading Now',
  activeBuildersBadge: (busy, total) => `Builders: ${busy}/${total}`,
  activeLabBadge: (busy) => `Lab: ${busy}/1`,
  activePetsBadge: (busy) => `Pets: ${busy}/1`,
  nextFreeBuilderBadge: (countdown) => `Next free in ${countdown}`,
  freeBuildersBadge: (free) =>
    free === 1 ? '1 free builder' : `${free} free builders`,
  applyCompletedUpgradeButton: (toLevel) => `Apply Lv. ${toLevel}`,
  finishesAt: (dateStr) => `Finishes ${dateStr}`,
  upgradeDoneLabel: 'Done!',
  showPanelLabel: 'Expand',
  hidePanelLabel: 'Collapse',
  helpersTitle: 'Village Helpers',
  helperDailyBoost: (hours) => `+${hours}h/day`,
  helperAlchemistDesc: 'Daily resource conversion',
  helperLockedTh: (th) => `Unlocks at TH ${th}`,
  apprenticeActiveBadge: (hours) => `+${hours}h/day Apprentice`,
  labAssistantActiveBadge: (hours, est) =>
    `Lab: ${est} (+${hours}h/day Assistant)`,
  oreSummaryTitle: 'Remaining Ores (Blacksmith)',
  oreOwnedOnlyLabel: 'Unlocked only',
  oreIncludeUnownedLabel: 'All for TH',
  shinyOreLabel: 'Shiny',
  glowyOreLabel: 'Glowy',
  starryOreLabel: 'Starry',
  allHeroesFilter: 'All Heroes',
  heroNames: {
    barbarian_king: 'Barbarian King',
    archer_queen: 'Archer Queen',
    minion_prince: 'Minion Prince',
    grand_warden: 'Grand Warden',
    royal_champion: 'Royal Champion',
    dragon_duke: 'Dragon Duke',
  },
  notUnlockedLabel: 'Not unlocked',
  sortLabel: 'Sort:',
  sortOptions: {
    default: 'Default',
    upgrading: 'Upgrading first',
    fastest: 'Fastest upgrade',
    cheapest: 'Cheapest upgrade',
    closest_max: 'Closest to max',
  },
  unlocksLater: 'Unlocks later',
  maxedCount: (maxed, total) => `${maxed}/${total} maxed`,
  searchPlaceholder: 'Search item...',
  onlyPendingButton: 'Pending only',
  manualEditButton: 'Manual edit',
  manualEditActiveTitle: 'Manual editing enabled — click to lock to imported JSON levels',
  manualEditLockedTitle: 'Levels locked (imported JSON) — click to edit manually',
  emptyBannerTitle: (mode) =>
    mode === 'builder'
      ? 'Your Builder Base is currently empty!'
      : 'Your village is currently empty!',
  emptyBannerDesc:
    'Paste the JSON exported directly from Clash of Clans to populate both Home Village and Builder Base automatically, or load the sample in 1 click.',
  testSampleButton: 'Try Sample (TH 11 / BH 7)',
  pasteJsonButton: 'Paste My JSON',
  allCategoryMaxed: (cat, hall, lvl) =>
    `Everything in ${cat} is maxed for ${hall} ${lvl}!`,
  noItemsInCategory: (cat, hall, lvl) =>
    `No ${cat} items match this filter at ${hall} ${lvl}.`,
  clearSearch: 'Clear search',
  showMaxedToo: 'Show maxed items too',
  maxForHallBadge: (hall, lvl) => `Max ${hall} ${lvl}`,
  maxLevelForHall: (hall, lvl, maxLvl) => `${hall} ${lvl} Max: Lv. ${maxLvl}`,
  maxAllButton: 'Max all',
  maxAllTitle: (name, maxLvl) =>
    `Set all ${name} instances to Lv. ${maxLvl}`,
  notBuilt: 'Not built',
  levelLabel: (lvl) => `Level ${lvl}`,
  nextLevelEach: (nextLvl) => `Next Lv. ${nextLvl}:`,
  eachLabel: 'each',
  atMaxForHall: (hall, lvl) => `Maxed for ${hall} ${lvl}`,
  decreaseLevelTitle: 'Decrease level',
  increaseLevelTitle: 'Increase level',
  setMaxLevelTitle: (maxLvl) => `Set to max level (${maxLvl})`,
  maxShort: 'Max',
  reduceOneWallTitle: 'Decrease 1 wall of this level',
  importModalTitle: 'Import Official Game JSON',
  importModalSubtitle:
    'Updates both Home Village and Builder Base automatically in seconds',
  importHowToTitle: 'How to copy the JSON in Clash of Clans:',
  importSteps: [
    'Open Clash of Clans and tap Settings (gear icon).',
    'Tap More Settings.',
    'Scroll to Data Export and tap Copy.',
    'Paste the content below or test right away with the sample village.',
  ],
  jsonContentLabel: 'JSON Content',
  loadSampleButton: 'Load sample (TH 11 + BH 7)',
  validJsonPreviewTitle: 'Valid JSON! Preview ready to import:',
  previewTownHall: 'Town Hall',
  previewBuilderHall: 'Builder Hall',
  previewTag: 'Tag',
  tagNotProvided: 'Not provided',
  previewRecognized: 'Recognized items',
  previewActiveTimers: 'Active upgrades',
  ignoredNotice: (count) =>
    `Note: ${count} uncataloged item(s) were safely ignored.`,
  updateCurrentVillage: (name) => `Update current account (${name})`,
  createNewVillageOption: 'Create new account',
  newVillagePlaceholder: 'New account name (e.g. Mini Account)',
  cancelButton: 'Cancel',
  applyImportButton: 'Apply Import',
  genericJsonError: 'Failed to parse the provided JSON.',
  fanContentPrefix:
    'This material is unofficial and is not endorsed by Supercell. For more information see',
  fanContentLinkText: "Supercell's Fan Content Policy",
  fanContentUrl: 'https://supercell.com/en/fan-content-policy/',
  footerMeta:
    '100% Client-Side • TH 1–19 & BH 1–10 • Saved in your browser • Installable PWA',
  subGroups: {
    merged: 'Merged Defense',
    elixir_troop: 'Elixir Troop',
    dark_troop: 'Dark Elixir Troop',
    elixir_spell: 'Elixir Spell',
    dark_spell: 'Dark Spell',
    siege: 'Siege Machine',
    squad: 'Squad',
    bb_troop: 'Builder Base Troop',
    common_equipment: 'Common',
    epic_equipment: 'Epic',
    legendary_equipment: 'Legendary',
  },
  categories: {
    defenses: 'Defenses',
    resources: 'Resources',
    army: 'Army',
    traps: 'Traps',
    heroes: 'Heroes',
    laboratory: 'Laboratory',
    pets: 'Pets',
    equipment: 'Equipment',
    walls: 'Walls',
    bb_defenses: 'Defenses',
    bb_resources: 'Resources',
    bb_army: 'Army',
    bb_traps: 'Traps',
    bb_heroes: 'Heroes',
    bb_laboratory: 'Star Lab',
    bb_walls: 'Walls',
  },
};

export const TRANSLATIONS: Record<Language, Translations> = {
  'pt-BR': PT_BR,
  en: EN,
};

export function getEntityName(
  entity: Pick<EntityDefinition, 'name' | 'nameEn'>,
  language: Language
): string {
  return language === 'en' ? entity.nameEn : entity.name;
}
