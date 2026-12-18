import { Category, EntityDefinition, Language } from '../types/game';

export interface Translations {
  appSubtitle: string;
  thShort: string;
  lvlShort: string;
  villageLabel: string;
  townHallLabel: string;
  goldPassLabel: string;
  goldPassNone: string;
  importJsonButton: string;
  backupButton: string;
  renameVillageTitle: string;
  addVillageTitle: string;
  deleteVillageTitle: string;
  saveNameTitle: string;
  cancelTitle: string;
  switchToLight: string;
  switchToDark: string;
  switchLanguage: string;
  overallProgress: (th: number) => string;
  levelsCompleted: (done: string, total: string) => string;
  discountActive: (discount: number) => string;
  remainingTimeTitle: string;
  totalBuilderTime: string;
  completedLabel: string;
  withFiveBuilders: string;
  allMaxedForTh: string;
  remainingResourcesTitle: string;
  goldLabel: string;
  elixirLabel: string;
  darkElixirLabel: string;
  unlocksLater: string;
  maxedCount: (maxed: number, total: number) => string;
  searchPlaceholder: string;
  onlyPendingButton: string;
  emptyBannerTitle: string;
  emptyBannerDesc: string;
  testSampleButton: string;
  pasteJsonButton: string;
  allCategoryMaxed: (categoryLabel: string, th: number) => string;
  noItemsInCategory: (categoryLabel: string, th: number) => string;
  clearSearch: string;
  showMaxedToo: string;
  maxForThBadge: (th: number) => string;
  maxLevelForTh: (th: number, maxLvl: number) => string;
  maxAllButton: string;
  maxAllTitle: (name: string, maxLvl: number) => string;
  notBuilt: string;
  levelLabel: (lvl: number) => string;
  nextLevelEach: (nextLvl: number) => string;
  eachLabel: string;
  atMaxForTh: (th: number) => string;
  decreaseLevelTitle: string;
  increaseLevelTitle: string;
  setMaxLevelTitle: (maxLvl: number) => string;
  maxShort: string;
  reduceOneWallTitle: string;
  instantLabel: string;
  // Import Modal
  importModalTitle: string;
  importModalSubtitle: string;
  importHowToTitle: string;
  importSteps: [string, string, string, string];
  jsonContentLabel: string;
  loadSampleButton: string;
  validJsonPreviewTitle: string;
  previewTownHall: string;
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
  // Backup Modal
  backupModalTitle: string;
  backupDesc: (count: number) => string;
  exportBackupButton: string;
  restoreBackupButton: string;
  backupDownloadedMsg: string;
  backupRestoredMsg: (count: number) => string;
  backupGenericError: string;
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
  appSubtitle: 'Acompanhe a evolução da sua vila no Clash of Clans (CV 1–19)',
  thShort: 'CV',
  lvlShort: 'Nv.',
  villageLabel: 'Vila:',
  townHallLabel: 'Centro de Vila:',
  goldPassLabel: 'Bilhete Dourado:',
  goldPassNone: 'Sem',
  importJsonButton: 'Importar JSON do Jogo',
  backupButton: 'Backup',
  renameVillageTitle: 'Renomear vila',
  addVillageTitle: 'Adicionar nova vila',
  deleteVillageTitle: 'Excluir vila atual',
  saveNameTitle: 'Salvar nome',
  cancelTitle: 'Cancelar',
  switchToLight: 'Ativar modo claro',
  switchToDark: 'Ativar modo noturno',
  switchLanguage: 'Mudar idioma para Inglês',
  overallProgress: (th) => `Progresso Geral (CV ${th})`,
  levelsCompleted: (done, total) => `${done} de ${total} níveis concluídos`,
  discountActive: (d) => `-${d}% ativo`,
  remainingTimeTitle: 'Tempo Restante',
  totalBuilderTime: 'Total acumulado',
  completedLabel: 'Concluído!',
  withFiveBuilders: 'Com 5 construtores:',
  allMaxedForTh: 'Todos os itens catalogados estão no máximo deste CV.',
  remainingResourcesTitle: 'Recursos Restantes Estimados',
  goldLabel: 'Ouro',
  elixirLabel: 'Elixir',
  darkElixirLabel: 'Negro',
  unlocksLater: 'Desbloqueia depois',
  maxedCount: (maxed, total) => `${maxed}/${total} no máx`,
  searchPlaceholder: 'Buscar item...',
  onlyPendingButton: 'Apenas pendentes',
  emptyBannerTitle: 'Sua vila ainda está zerada!',
  emptyBannerDesc:
    'Cole o JSON exportado direto do Clash of Clans para preencher tudo automaticamente, ou carregue a vila de exemplo (CV 11) em 1 clique.',
  testSampleButton: 'Testar com Vila CV 11',
  pasteJsonButton: 'Colar meu JSON',
  allCategoryMaxed: (cat, th) =>
    `Tudo em ${cat} já está no máximo do CV ${th}!`,
  noItemsInCategory: (cat, th) =>
    `Nenhum item de ${cat} disponível para este filtro no CV ${th}.`,
  clearSearch: 'Limpar busca',
  showMaxedToo: 'Mostrar também maximizados',
  maxForThBadge: (th) => `Máx CV ${th}`,
  maxLevelForTh: (th, maxLvl) => `Máx CV ${th}: Nv. ${maxLvl}`,
  maxAllButton: 'Máx todos',
  maxAllTitle: (name, maxLvl) =>
    `Definir todas as instâncias de ${name} para Nv. ${maxLvl}`,
  notBuilt: 'Não construídos',
  levelLabel: (lvl) => `Nível ${lvl}`,
  nextLevelEach: (nextLvl) => `Próx. Nv. ${nextLvl}:`,
  eachLabel: 'cada',
  atMaxForTh: (th) => `No nível máximo do CV ${th}`,
  decreaseLevelTitle: 'Diminuir nível',
  increaseLevelTitle: 'Aumentar nível',
  setMaxLevelTitle: (maxLvl) => `Definir para o nível máximo (${maxLvl})`,
  maxShort: 'Máx',
  reduceOneWallTitle: 'Reduzir 1 muro deste nível',
  instantLabel: 'Instantâneo',
  importModalTitle: 'Importar JSON Oficial do Jogo',
  importModalSubtitle:
    'Atualize todos os níveis da sua vila automaticamente em segundos',
  importHowToTitle: 'Como copiar o JSON no Clash of Clans:',
  importSteps: [
    'Abra o Clash of Clans e toque em Configurações (engrenagem).',
    'Toque em Mais Configurações.',
    'Role até Exportar dados e toque em Copiar.',
    'Cole o conteúdo abaixo ou teste agora com a vila de exemplo.',
  ],
  jsonContentLabel: 'Conteúdo JSON',
  loadSampleButton: 'Carregar vila de exemplo (CV 11)',
  validJsonPreviewTitle: 'JSON válido! Pré-visualização pronta para importar:',
  previewTownHall: 'Centro de Vila',
  previewTag: 'Tag',
  tagNotProvided: 'Não informada',
  previewRecognized: 'Itens reconhecidos',
  previewActiveTimers: 'Melhorias ativas',
  ignoredNotice: (count) =>
    `Nota: ${count} item(ns) ainda não catalogado(s) foram ignorados com segurança.`,
  updateCurrentVillage: (name) => `Atualizar vila atual (${name})`,
  createNewVillageOption: 'Criar nova vila',
  newVillagePlaceholder: 'Nome da nova vila (ex.: Conta Secundária)',
  cancelButton: 'Cancelar',
  applyImportButton: 'Aplicar Importação',
  genericJsonError: 'Erro ao interpretar o JSON fornecido.',
  backupModalTitle: 'Backup e Restauração (localStorage)',
  backupDesc: (count) =>
    `Seus dados ficam salvos localmente no navegador (${count} ${
      count > 1 ? 'vilas' : 'vila'
    }). Exporte um arquivo .json para guardar com segurança ou transferir para outro dispositivo.`,
  exportBackupButton: 'Exportar Backup (.json)',
  restoreBackupButton: 'Restaurar Backup (.json)',
  backupDownloadedMsg: 'Backup baixado com sucesso!',
  backupRestoredMsg: (count) => `Backup restaurado com ${count} vila(s)!`,
  backupGenericError: 'Erro ao restaurar backup.',
  fanContentPrefix:
    'Este material não é oficial e não é endossado pela Supercell. Para mais informações, consulte a',
  fanContentLinkText: 'Política de Conteúdo de Fãs da Supercell',
  fanContentUrl: 'https://supercell.com/en/fan-content-policy/pt/',
  footerMeta:
    '100% Client-Side • CV 1 ao CV 19 • Dados salvos localmente no navegador • Sprites opcionais em public/assets/',
  subGroups: {
    merged: 'Defesa Fundida',
    elixir_troop: 'Tropa de Elixir',
    dark_troop: 'Tropa Negra',
    elixir_spell: 'Feitiço de Elixir',
    dark_spell: 'Feitiço Sombrio',
    siege: 'Máquina de Cerco',
  },
  categories: {
    defenses: 'Defesas',
    resources: 'Recursos',
    army: 'Exército',
    traps: 'Armadilhas',
    heroes: 'Heróis',
    laboratory: 'Laboratório',
    pets: 'Pets',
    walls: 'Muros',
  },
};

const EN: Translations = {
  appSubtitle: 'Track your Clash of Clans village progression (TH 1–19)',
  thShort: 'TH',
  lvlShort: 'Lv.',
  villageLabel: 'Village:',
  townHallLabel: 'Town Hall:',
  goldPassLabel: 'Gold Pass:',
  goldPassNone: 'None',
  importJsonButton: 'Import Game JSON',
  backupButton: 'Backup',
  renameVillageTitle: 'Rename village',
  addVillageTitle: 'Add new village',
  deleteVillageTitle: 'Delete current village',
  saveNameTitle: 'Save name',
  cancelTitle: 'Cancel',
  switchToLight: 'Switch to light mode',
  switchToDark: 'Switch to dark mode',
  switchLanguage: 'Switch language to Portuguese',
  overallProgress: (th) => `Overall Progress (TH ${th})`,
  levelsCompleted: (done, total) => `${done} of ${total} levels completed`,
  discountActive: (d) => `-${d}% active`,
  remainingTimeTitle: 'Remaining Time',
  totalBuilderTime: 'Total combined',
  completedLabel: 'Maxed!',
  withFiveBuilders: 'With 5 builders:',
  allMaxedForTh: 'All cataloged items are maxed for this Town Hall.',
  remainingResourcesTitle: 'Estimated Remaining Resources',
  goldLabel: 'Gold',
  elixirLabel: 'Elixir',
  darkElixirLabel: 'Dark',
  unlocksLater: 'Unlocks later',
  maxedCount: (maxed, total) => `${maxed}/${total} maxed`,
  searchPlaceholder: 'Search item...',
  onlyPendingButton: 'Pending only',
  emptyBannerTitle: 'Your village is currently empty!',
  emptyBannerDesc:
    'Paste the JSON exported directly from Clash of Clans to populate everything automatically, or load the sample TH 11 village in 1 click.',
  testSampleButton: 'Try Sample TH 11',
  pasteJsonButton: 'Paste My JSON',
  allCategoryMaxed: (cat, th) => `Everything in ${cat} is maxed for TH ${th}!`,
  noItemsInCategory: (cat, th) =>
    `No ${cat} items match this filter at TH ${th}.`,
  clearSearch: 'Clear search',
  showMaxedToo: 'Show maxed items too',
  maxForThBadge: (th) => `Max TH ${th}`,
  maxLevelForTh: (th, maxLvl) => `TH ${th} Max: Lv. ${maxLvl}`,
  maxAllButton: 'Max all',
  maxAllTitle: (name, maxLvl) =>
    `Set all ${name} instances to Lv. ${maxLvl}`,
  notBuilt: 'Not built',
  levelLabel: (lvl) => `Level ${lvl}`,
  nextLevelEach: (nextLvl) => `Next Lv. ${nextLvl}:`,
  eachLabel: 'each',
  atMaxForTh: (th) => `Maxed for TH ${th}`,
  decreaseLevelTitle: 'Decrease level',
  increaseLevelTitle: 'Increase level',
  setMaxLevelTitle: (maxLvl) => `Set to max level (${maxLvl})`,
  maxShort: 'Max',
  reduceOneWallTitle: 'Decrease 1 wall of this level',
  instantLabel: 'Instant',
  importModalTitle: 'Import Official Game JSON',
  importModalSubtitle:
    'Update all your village levels automatically in seconds',
  importHowToTitle: 'How to copy the JSON in Clash of Clans:',
  importSteps: [
    'Open Clash of Clans and tap Settings (gear icon).',
    'Tap More Settings.',
    'Scroll to Data Export and tap Copy.',
    'Paste the content below or test right away with the sample village.',
  ],
  jsonContentLabel: 'JSON Content',
  loadSampleButton: 'Load sample village (TH 11)',
  validJsonPreviewTitle: 'Valid JSON! Preview ready to import:',
  previewTownHall: 'Town Hall',
  previewTag: 'Tag',
  tagNotProvided: 'Not provided',
  previewRecognized: 'Recognized items',
  previewActiveTimers: 'Active upgrades',
  ignoredNotice: (count) =>
    `Note: ${count} uncataloged item(s) were safely ignored.`,
  updateCurrentVillage: (name) => `Update current village (${name})`,
  createNewVillageOption: 'Create new village',
  newVillagePlaceholder: 'New village name (e.g. Mini Account)',
  cancelButton: 'Cancel',
  applyImportButton: 'Apply Import',
  genericJsonError: 'Failed to parse the provided JSON.',
  backupModalTitle: 'Backup & Restore (localStorage)',
  backupDesc: (count) =>
    `Your data is stored locally in your browser (${count} ${
      count > 1 ? 'villages' : 'village'
    }). Export a .json file to keep a safe copy or move to another device.`,
  exportBackupButton: 'Export Backup (.json)',
  restoreBackupButton: 'Restore Backup (.json)',
  backupDownloadedMsg: 'Backup downloaded successfully!',
  backupRestoredMsg: (count) => `Backup restored with ${count} village(s)!`,
  backupGenericError: 'Failed to restore backup.',
  fanContentPrefix:
    'This material is unofficial and is not endorsed by Supercell. For more information see',
  fanContentLinkText: "Supercell's Fan Content Policy",
  fanContentUrl: 'https://supercell.com/en/fan-content-policy/',
  footerMeta:
    '100% Client-Side • TH 1 to TH 19 • Saved locally in your browser • Optional sprites in public/assets/',
  subGroups: {
    merged: 'Merged Defense',
    elixir_troop: 'Elixir Troop',
    dark_troop: 'Dark Troop',
    elixir_spell: 'Elixir Spell',
    dark_spell: 'Dark Spell',
    siege: 'Siege Machine',
  },
  categories: {
    defenses: 'Defenses',
    resources: 'Resources',
    army: 'Army',
    traps: 'Traps',
    heroes: 'Heroes',
    laboratory: 'Laboratory',
    pets: 'Pets',
    walls: 'Walls',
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
