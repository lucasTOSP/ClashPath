# Guia de Imagens — Supercell Fan Kit (`public/assets`) — CV 1 ao CV 19

Este aplicativo já funciona imediatamente com ícones estilizados em fallback, mas você pode adicionar os PNGs oficiais baixados em [fankit.supercell.com](https://fankit.supercell.com/) para exibir os sprites reais de cada nível das construções, heróis, tropas, feitiços e pets.

## Ordem de Carregamento Automático

Para construções, defesas, armadilhas, recursos e muros (que mudam de visual por nível), o frontend tenta carregar automaticamente:

1. `/assets/<categoria>/<slug>/lvl_<nivel>.webp` (e `.png` como fallback — ex.: `codigo/frontend/public/assets/defenses/cannon/lvl_13.webp`)
2. `/assets/<categoria>/<slug>/default.webp` (e `.png` como fallback)
3. Fallback estilizado automático com ícone da categoria + badge do nível (nunca exibe imagem quebrada).

Para itens com visual único entre níveis (**Heróis, Laboratório, Pets e Equipamentos**), o frontend carrega diretamente `default.webp` (ou `default.png`).

## Organização e Otimização Automática (Scripts)

Para otimizar, redimensionar (máx. 256×256 WebP leve para a Vercel), recortar margens transparentes e organizar todas as imagens das pastas `vila_principal/` e `base_do_construtor/`:

```bash
python scripts/importHomeVillageAssets.py
python scripts/importBuilderBaseAssets.py
```

Alternativamente, para organizar arquivos soltos do Supercell Fan Kit sem conversão:

```bash
# 1. Pré-visualizar quais arquivos serão copiados (sem alterar nada)
node scripts/organizeFanKitAssets.mjs "C:\caminho\para\fankit" --dry-run

# 2. Copiar e renomear automaticamente para codigo/frontend/public/assets/
node scripts/organizeFanKitAssets.mjs "C:\caminho\para\fankit"
```

---

## Mapa de Pastas e Slugs (CV 1–19)

### Centro de Vila (`town_hall`)
- `public/assets/town_hall/lvl_1.png` ... `lvl_19.png` (ou `default.png`)

### Defesas & Defesas Fundidas (`defenses`)
- `public/assets/defenses/cannon/` — Canhão (`Cannon`)
- `public/assets/defenses/archer_tower/` — Torre Arqueira (`Archer Tower`)
- `public/assets/defenses/mortar/` — Morteiro (`Mortar`)
- `public/assets/defenses/air_defense/` — Defesa Aérea (`Air Defense`)
- `public/assets/defenses/wizard_tower/` — Torre do Mago (`Wizard Tower`)
- `public/assets/defenses/air_sweeper/` — Dispersor Aéreo (`Air Sweeper`)
- `public/assets/defenses/hidden_tesla/` — Tesla Oculta (`Hidden Tesla`)
- `public/assets/defenses/bomb_tower/` — Torre de Bombas (`Bomb Tower`)
- `public/assets/defenses/x_bow/` — X-Besta (`X-Bow`)
- `public/assets/defenses/inferno_tower/` — Torre Inferno (`Inferno Tower`)
- `public/assets/defenses/eagle_artillery/` — Artilharia Águia (`Eagle Artillery`)
- `public/assets/defenses/scattershot/` — Disseminador (`Scattershot`)
- `public/assets/defenses/builders_hut/` — Cabana do Construtor Armada (`Builder's Hut`)
- `public/assets/defenses/spell_tower/` — Torre de Feitiço (`Spell Tower`)
- `public/assets/defenses/monolith/` — Monólito (`Monolith`)
- `public/assets/defenses/firespitter/` — Cospe-fogo (`Firespitter`)
- `public/assets/defenses/revenge_tower/` — Torre vingativa (`Revenge Tower`)
- `public/assets/defenses/spiky_tower/` — Torre Espinhosa (`Spiky Tower`)
- `public/assets/defenses/ricochet_cannon/` — Canhão Ricochete (`Ricochet Cannon`)
- `public/assets/defenses/multi_archer_tower/` — Torre Multiarqueira (`Multi-Archer Tower`)
- `public/assets/defenses/multi_gear_tower/` — Torre Multifunção (`Multi-Gear Tower`)
- `public/assets/defenses/super_wizard_tower/` — Torre do Supermago (`Super Wizard Tower`)
- `public/assets/defenses/firecracker_tower/` — Torre Pirotécnica (`Firecracker Tower`)

### Recursos (`resources`)
- `public/assets/resources/gold_mine/` — Mina de Ouro
- `public/assets/resources/elixir_collector/` — Coletor de Elixir
- `public/assets/resources/dark_elixir_drill/` — Broca de Elixir Negro
- `public/assets/resources/gold_storage/` — Depósito de Ouro
- `public/assets/resources/elixir_storage/` — Depósito de Elixir
- `public/assets/resources/dark_elixir_storage/` — Depósito de Elixir Negro

### Exército (`army`)
- `public/assets/army/army_camp/` — Acampamento
- `public/assets/army/barracks/` — Quartel
- `public/assets/army/dark_barracks/` — Quartel Negro
- `public/assets/army/laboratory/` — Laboratório
- `public/assets/army/spell_factory/` — Fábrica de Feitiços
- `public/assets/army/dark_spell_factory/` — Fábrica de Feitiços Sombrios
- `public/assets/army/clan_castle/` — Castelo do Clã
- `public/assets/army/hero_hall/` — Salão dos heróis
- `public/assets/army/blacksmith/` — Ferreiro
- `public/assets/army/workshop/` — Oficina
- `public/assets/army/pet_house/` — Casa de animais
- `public/assets/army/squad_barracks/` — Quartel das equipes

### Armadilhas (`traps`)
- `public/assets/traps/bomb/` — Bomba
- `public/assets/traps/spring_trap/` — Armadilha de Mola
- `public/assets/traps/giant_bomb/` — Bomba Gigante
- `public/assets/traps/air_bomb/` — Bomba Aérea
- `public/assets/traps/seeking_air_mine/` — Mina Aérea Guiada
- `public/assets/traps/skeleton_trap/` — Armadilha do Esqueleto
- `public/assets/traps/tornado_trap/` — Tornado Arapuca
- `public/assets/traps/giga_bomb/` — Gigabomba

### Heróis (`heroes`)
- `public/assets/heroes/barbarian_king/` — Rei Bárbaro
- `public/assets/heroes/archer_queen/` — Rainha Arqueira
- `public/assets/heroes/minion_prince/` — Príncipe Servo
- `public/assets/heroes/grand_warden/` — Grande Guardião
- `public/assets/heroes/royal_champion/` — Campeã Real
- `public/assets/heroes/dragon_duke/` — Duque Dracônico

### Laboratório (`laboratory`)
- **Tropas de Elixir:** `barbarian`, `archer`, `giant`, `goblin`, `wall_breaker`, `balloon`, `wizard`, `healer`, `dragon`, `pekka`, `baby_dragon`, `miner`, `electro_dragon`, `yeti`, `dragon_rider`, `electro_titan`, `root_rider`, `thrower`, `meteor_golem`
- **Tropas de Elixir Negro:** `minion`, `hog_rider`, `valkyrie`, `golem`, `witch`, `lava_hound`, `bowler`, `ice_golem`, `headhunter`, `apprentice_warden`, `druid`, `furnace`, `ruin_witch`
- **Feitiços de Elixir:** `lightning_spell`, `healing_spell`, `rage_spell`, `jump_spell`, `freeze_spell`, `clone_spell`, `invisibility_spell`, `recall_spell`, `revive_spell`, `totem_spell`, `heroic_spell`
- **Feitiços Sombrios:** `poison_spell`, `earthquake_spell`, `haste_spell`, `skeleton_spell`, `bat_spell`, `overgrowth_spell`, `ice_block_spell`
- **Máquinas de Cerco:** `wall_wrecker`, `battle_blimp`, `stone_slammer`, `siege_barracks`, `log_launcher`, `flame_flinger`, `battle_drill`, `troop_launcher`, `sky_wagon`
- **Equipes (Squads):** `barch_squad`, `giant_wizard_squad`, `wall_breaker_squad`, `minion_squad`, `balloon_squad`, `golem_witch_squad`, `hog_rider_squad`, `miner_squad`, `healer_squad`, `pekka_titan_squad`, `dragons_squad`, `baby_dragon_squad`

### Pets (`pets`)
- `lassi`, `mighty_yak`, `electro_owl`, `unicorn`, `frosty`, `diggy`, `poison_lizard`, `phoenix`, `spirit_fox`, `angry_jelly`, `sneezy`, `greedy_raven`

### Muros (`walls`)
- `public/assets/walls/wall/` — Muros (`lvl_1.png` ... `lvl_20.png`)


---

## Base do Construtor (`public/assets/builder_base/`) — CC 1 ao CC 10

### Casa do Construtor (`builder_hall`)
- `public/assets/builder_base/builder_hall/lvl_1.png` ... `lvl_10.png`

### Defesas (`builder_base/defenses`)
- `cannon`, `archer_tower`, `double_cannon`, `hidden_tesla`, `firecrackers`, `crusher`, `guard_post`, `air_bombs`, `multi_mortar`, `roaster`, `giant_cannon`, `mega_tesla`, `lava_launcher`, `x_bow`

### Recursos & Especiais (`builder_base/resources`)
- `gold_mine`, `elixir_collector`, `gold_storage`, `elixir_storage`, `gem_mine`, `clock_tower`, `otto_outpost`, `bob_control`

### Exército (`builder_base/army`)
- `builder_barracks`, `star_laboratory`, `army_camp`, `reinforcement_camp`, `healing_hut`

### Armadilhas (`builder_base/traps`)
- `push_trap`, `spring_trap`, `mine`, `mega_mine`

### Heróis (`builder_base/heroes`)
- `battle_machine` (Máquina de batalha), `battle_copter` (Helicóptero de Combate)

### Laboratório Estelar (`builder_base/laboratory`)
- `raged_barbarian`, `sneaky_archer`, `boxer_giant`, `beta_minion`, `bomber`, `baby_dragon`, `cannon_cart`, `night_witch`, `drop_ship`, `power_pekka`, `hog_glider`, `electrofire_wizard`

### Muros (`builder_base/walls`)
- `public/assets/builder_base/walls/wall/lvl_1.png` ... `lvl_10.png`
