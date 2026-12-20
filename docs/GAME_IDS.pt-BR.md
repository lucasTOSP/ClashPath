<p align="center">
  <a href="./GAME_IDS.md">🇺🇸 English</a>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <strong>🇧🇷 Português (Brasil)</strong>
</p>

# Clash of Clans — Referência Oficial de IDs do JSON Exportado

Referência completa de todos os **IDs descobertos e mapeados** do JSON oficial exportado pelo Clash of Clans usados no **Clash Tracker** (CV 1–19 e CC 1–10), além dos **IDs identificados fora do rastreamento** e dos **IDs ainda não descobertos / pendentes de confirmação** observados em exportações reais do jogo.

> **Total de IDs mapeados e rastreados:** **234** (2 Centros/Casas + 56 Vila Principal + 83 Laboratório e Pets + 44 Equipamentos de Heróis + 3 Ajudantes + 46 Base do Construtor).

---

## 1. IDs Não Descobertos / Pendentes de Confirmação

Estes IDs apareceram em exportações reais de **dezembro de 2026**, mas ainda **não foram publicados** nos arquivos estáticos públicos (`static_data.json`) ou ainda precisam de mapeamento detalhado no jogo:

| ID | Campo no JSON | Estado Observado | Status / Observações |
| :--- | :--- | :--- | :--- |
| `90000062` | `equipment` | `lvl: 1` (observado em exportação CV 14) | **Não descoberto** — fica entre o Pingente de Portal (`90000061`) e o Machado Nevado (`90000063`). Ainda não consta no `static_data.json`; falta confirmar nome, herói e raridade no jogo. |
| `103000011` – `103000013` | `buildings[].types` (dentro de `1000097`) | Tipos de Defesa Artesanal | **Não mapeado** — variantes sazonais/rotativas de Defesas Artesanais dentro da Estação de Criação (`1000097`). |
| `102000033` – `102000041` | `buildings[].types[].modules` | `lvl: 3–4` (com `timer` ativo) | **Não mapeado** — módulos individuais melhoráveis das Defesas Artesanais dentro de `1000097`. |

---

## 2. IDs Identificados Não Rastreados no Progresso

Estes IDs já foram **identificados** pelos dados da Supercell / exportações reais e são ignorados intencionalmente pelo cálculo de progresso (estruturas sem melhoria, mecânicas temporárias/esquadrões ou cosméticos):

| ID / Faixa | Campo no JSON | Nome (PT-BR) | Nome (EN) | Motivo de Não Rastrear |
| :--- | :--- | :--- | :--- | :--- |
| `1000064` | `buildings` | Cabana do B.O.B | B.O.B's Hut | Não melhorável (apenas Nv. 1; acompanhado no painel do 6º Construtor) |
| `1000093` | `buildings` | Cabana de auxiliar | Helper Hut | Não melhorável (Nv. 1; ajudantes rastreados em `helpers[]`) |
| `1000097` | `buildings` | Estação de Produção | Crafting Station | Container de Defesas Artesanais sazonais (`types` / `modules`) |
| `93000003` | `helpers` | Garimpeiro | Prospector | Ajudante com 0 níveis de melhoria no `static_data.json` (Nv. 1 observado) |
| `1000047` | `buildings2` | Barraca do B.O.T.O | B.O.T.O's Shack | Estrutura fixa Nv. 1 sem melhorias |
| `1000053` | `buildings2` | Máquina de batalha (Altar) | Battle Machine (Altar) | Altar fixo Nv. 1 sem melhorias |
| `1000080` | `buildings2` | Helicóptero de Combate (Altar) | Battle Copter (Altar) | Altar fixo Nv. 1 sem melhorias |
| `8000xxx` | `obstacles` / `obstacles2` | Obstáculos | Obstacles | Árvores, pedras e obstáculos sazonais |
| `18000xxx` | `decos` / `decos2` | Decorações | Decorations | Itens cosméticos da vila |
| `52000xxx` | `skins` / `skins2` | Visuais de Heróis | Hero Skins | Cosméticos de heróis |
| `60000xxx` | `sceneries` / `sceneries2` | Paisagens | Sceneries | Cosméticos de cenário |
| `82000xxx` | `house_parts` | Partes da Casa (Capital do Clã) | Clan Capital House Parts | Cosméticos da Capital do Clã |
| `126000xxx` | `emotes` | Emotes | Emotes | Cosméticos de perfil/chat |

---

## 3. IDs Descobertos e Rastreados — Vila Principal

### 3.1 Centros / Casas Principais
| ID | Nome (PT-BR) | Nome (EN) | Campo no JSON | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000001` | Centro da Vila | Town Hall | `buildings` | 19 |
| `1000034` | Casa do construtor | Builder Hall | `buildings2` | 10 |

### 3.2 Defesas (18)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000008` | Canhão | Cannon | `cannon` | 21 |
| `1000009` | Torre Arqueira | Archer Tower | `archer_tower` | 21 |
| `1000013` | Morteiro | Mortar | `mortar` | 18 |
| `1000012` | Defesa Aérea | Air Defense | `air_defense` | 17 |
| `1000011` | Torre do Mago | Wizard Tower | `wizard_tower` | 17 |
| `1000028` | Dispersor Aéreo | Air Sweeper | `air_sweeper` | 7 |
| `1000019` | Tesla Oculta | Hidden Tesla | `hidden_tesla` | 18 |
| `1000032` | Torre de Bombas | Bomb Tower | `bomb_tower` | 13 |
| `1000021` | X-Besta | X-Bow | `x_bow` | 14 |
| `1000027` | Torre Inferno | Inferno Tower | `inferno_tower` | 12 |
| `1000031` | Artilharia Águia | Eagle Artillery | `eagle_artillery` | 7 |
| `1000067` | Disseminador | Scattershot | `scattershot` | 7 |
| `1000015` | Cabana do Construtor | Builder's Hut | `builders_hut` | 9 |
| `1000072` | Torre de Feitiço | Spell Tower | `spell_tower` | 4 |
| `1000077` | Monólito | Monolith | `monolith` | 5 |
| `1000089` | Cospe-fogo | Firespitter | `firespitter` | 3 |
| `1000086` | Torre vingativa | Revenge Tower | `revenge_tower` | 2 |
| `1000107` | Torre Espinhosa | Spiky Tower | `spiky_tower` | 2 |

### 3.3 Defesas Fundidas (5)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000084` | Torre Multiarqueira | Multi-Archer Tower | `multi_archer_tower` | 5 |
| `1000085` | Canhão Ricochete | Ricochet Cannon | `ricochet_cannon` | 5 |
| `1000079` | Torre Multifunção | Multi-Gear Tower | `multi_gear_tower` | 4 |
| `1000102` | Torre do Supermago | Super Wizard Tower | `super_wizard_tower` | 2 |
| `1000108` | Torre Pirotécnica | Firecracker Tower | `firecracker_tower` | 2 |

### 3.4 Recursos (6)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000004` | Mina de Ouro | Gold Mine | `gold_mine` | 18 |
| `1000002` | Coletor de Elixir | Elixir Collector | `elixir_collector` | 18 |
| `1000023` | Broca de Elixir Negro | Dark Elixir Drill | `dark_elixir_drill` | 12 |
| `1000005` | Depósito de Ouro | Gold Storage | `gold_storage` | 20 |
| `1000003` | Depósito de Elixir | Elixir Storage | `elixir_storage` | 20 |
| `1000024` | Depósito de Elixir Negro | Dark Elixir Storage | `dark_elixir_storage` | 14 |

### 3.5 Exército (12)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000000` | Acampamento | Army Camp | `army_camp` | 14 |
| `1000006` | Quartel | Barracks | `barracks` | 19 |
| `1000026` | Quartel Negro | Dark Barracks | `dark_barracks` | 13 |
| `1000007` | Laboratório | Laboratory | `laboratory` | 17 |
| `1000020` | Fábrica de Feitiços | Spell Factory | `spell_factory` | 10 |
| `1000029` | Fábrica de Feitiços Sombrios | Dark Spell Factory | `dark_spell_factory` | 8 |
| `1000014` | Castelo do Clã | Clan Castle | `clan_castle` | 15 |
| `1000071` | Salão dos heróis | Hero Hall | `hero_hall` | 13 |
| `1000070` | Ferreiro | Blacksmith | `blacksmith` | 10 |
| `1000059` | Oficina | Workshop | `workshop` | 9 |
| `1000068` | Casa de animais | Pet House | `pet_house` | 12 |
| `1000106` | Quartel das equipes | Squad Barracks | `squad_barracks` | 12 |

### 3.6 Armadilhas (8)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `12000000` | Bomba | Bomb | `bomb` | 14 |
| `12000001` | Armadilha de Mola | Spring Trap | `spring_trap` | 14 |
| `12000002` | Bomba Gigante | Giant Bomb | `giant_bomb` | 12 |
| `12000005` | Bomba Aérea | Air Bomb | `air_bomb` | 14 |
| `12000006` | Mina Aérea Guiada | Seeking Air Mine | `seeking_air_mine` | 8 |
| `12000008` | Armadilha do Esqueleto | Skeleton Trap | `skeleton_trap` | 6 |
| `12000016` | Tornado Arapuca | Tornado Trap | `tornado_trap` | 3 |
| `12000020` | Gigabomba | Giga Bomb | `giga_bomb` | 4 |

### 3.7 Heróis (6)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `28000000` | Rei Bárbaro | Barbarian King | `barbarian_king` | 115 |
| `28000001` | Rainha Arqueira | Archer Queen | `archer_queen` | 115 |
| `28000006` | Príncipe Servo | Minion Prince | `minion_prince` | 100 |
| `28000002` | Grande Guardião | Grand Warden | `grand_warden` | 90 |
| `28000004` | Campeã Real | Royal Champion | `royal_champion` | 60 |
| `28000007` | Duque Dracônico | Dragon Duke | `dragon_duke` | 30 |

### 3.8 Muros (1)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000010` | Muro | Wall | `wall` | 20 |

---

## 4. IDs Descobertos e Rastreados — Laboratório e Pets

### 4.1 Tropas de Elixir (19)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `4000000` | Bárbaro | Barbarian | `barbarian` | 14 |
| `4000001` | Arqueira | Archer | `archer` | 15 |
| `4000003` | Gigante | Giant | `giant` | 15 |
| `4000002` | Goblin | Goblin | `goblin` | 11 |
| `4000004` | Destruidor de Muros | Wall Breaker | `wall_breaker` | 15 |
| `4000005` | Balão | Balloon | `balloon` | 14 |
| `4000006` | Mago | Wizard | `wizard` | 15 |
| `4000007` | Curadora | Healer | `healer` | 12 |
| `4000008` | Dragão | Dragon | `dragon` | 14 |
| `4000009` | P.E.K.K.A | P.E.K.K.A | `pekka` | 14 |
| `4000023` | Bebê Dragão | Baby Dragon | `baby_dragon` | 13 |
| `4000024` | Mineiro | Miner | `miner` | 13 |
| `4000059` | Dragão Elétrico | Electro Dragon | `electro_dragon` | 10 |
| `4000053` | Yeti | Yeti | `yeti` | 9 |
| `4000065` | Dragão Dirigível | Dragon Rider | `dragon_rider` | 7 |
| `4000095` | Titã Elétrica | Electro Titan | `electro_titan` | 6 |
| `4000110` | Poderosa Hera | Root Rider | `root_rider` | 5 |
| `4000132` | Ciclope | Thrower | `thrower` | 5 |
| `4000177` | Golem Meteoro | Meteor Golem | `meteor_golem` | 4 |

### 4.2 Tropas de Elixir Negro (13)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `4000010` | Servo | Minion | `minion` | 15 |
| `4000011` | Corredor | Hog Rider | `hog_rider` | 16 |
| `4000012` | Valquíria | Valkyrie | `valkyrie` | 13 |
| `4000013` | Golem | Golem | `golem` | 16 |
| `4000015` | Bruxa | Witch | `witch` | 9 |
| `4000017` | Lava Hound | Lava Hound | `lava_hound` | 9 |
| `4000022` | Lançador | Bowler | `bowler` | 11 |
| `4000058` | Golem de Gelo | Ice Golem | `ice_golem` | 9 |
| `4000082` | Caçadora de Heróis | Headhunter | `headhunter` | 5 |
| `4000097` | Guardião Aprendiz | Apprentice Warden | `apprentice_warden` | 4 |
| `4000123` | Druida | Druid | `druid` | 7 |
| `4000150` | Fornalha | Furnace | `furnace` | 4 |
| `4000109` | Bruxa das Ruínas | Ruin Witch | `ruin_witch` | 5 |

### 4.3 Feitiços de Elixir (11)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `26000000` | Feitiço de Relâmpago | Lightning Spell | `lightning_spell` | 14 |
| `26000001` | Feitiço de Cura | Healing Spell | `healing_spell` | 13 |
| `26000002` | Feitiço de Fúria | Rage Spell | `rage_spell` | 7 |
| `26000003` | Feitiço de Salto | Jump Spell | `jump_spell` | 5 |
| `26000005` | Feitiço de Gelo | Freeze Spell | `freeze_spell` | 8 |
| `26000016` | Feitiço de Clone | Clone Spell | `clone_spell` | 9 |
| `26000035` | Feitiço de Invisibilidade | Invisibility Spell | `invisibility_spell` | 4 |
| `26000053` | Feitiço de Retorno | Recall Spell | `recall_spell` | 7 |
| `26000098` | Feitiço de Reanimação | Revive Spell | `revive_spell` | 5 |
| `26000120` | Feitiço de Totem | Totem Spell | `totem_spell` | 5 |
| `26000153` | Feitiço Heroico | Heroic Spell | `heroic_spell` | 4 |

### 4.4 Feitiços Sombrios (7)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `26000009` | Feitiço de Veneno | Poison Spell | `poison_spell` | 13 |
| `26000010` | Feitiço de Terremoto | Earthquake Spell | `earthquake_spell` | 8 |
| `26000011` | Feitiço de Aceleração | Haste Spell | `haste_spell` | 8 |
| `26000017` | Feitiço de Esqueleto | Skeleton Spell | `skeleton_spell` | 8 |
| `26000028` | Feitiço Morcego | Bat Spell | `bat_spell` | 9 |
| `26000070` | Feitiço de Raízes | Overgrowth Spell | `overgrowth_spell` | 5 |
| `26000109` | Feitiço do Escudo de Gelo | Ice Block Spell | `ice_block_spell` | 6 |

### 4.5 Máquinas de Cerco (9)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `4000051` | Quebra-muros | Wall Wrecker | `wall_wrecker` | 6 |
| `4000052` | Dirigível Bélico | Battle Blimp | `battle_blimp` | 6 |
| `4000062` | Quebradora de Pedras | Stone Slammer | `stone_slammer` | 6 |
| `4000075` | Quartel de Cerco | Siege Barracks | `siege_barracks` | 6 |
| `4000087` | Lançador de Troncos | Log Launcher | `log_launcher` | 6 |
| `4000091` | Trabuco flamejante | Flame Flinger | `flame_flinger` | 6 |
| `4000092` | Escavadeira Bélica | Battle Drill | `battle_drill` | 6 |
| `4000135` | Lança-tropas | Troop Launcher | `troop_launcher` | 4 |
| `4000188` | Aerotáxi | Sky Wagon | `sky_wagon` | 4 |

### 4.6 Equipes (12)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `4000195` | Equipe Barbarqueira | Barch Squad | `barch_squad` | 3 |
| `4000196` | Equipe dos Gigantes e Magos | Giant Wizard Squad | `giant_wizard_squad` | 3 |
| `4000197` | Equipe dos Destruidores de Muros | Wall Breaker Squad | `wall_breaker_squad` | 3 |
| `4000198` | Equipe dos Servos | Minion Squad | `minion_squad` | 3 |
| `4000199` | Equipe dos Balões | Balloon Squad | `balloon_squad` | 3 |
| `4000200` | Equipe dos Golens e Bruxas | Golem Witch Squad | `golem_witch_squad` | 3 |
| `4000201` | Equipe dos Corredores | Hog Rider Squad | `hog_rider_squad` | 3 |
| `4000202` | Equipe dos Mineiros | Miner Squad | `miner_squad` | 3 |
| `4000203` | Equipe das Curadoras | Healer Squad | `healer_squad` | 3 |
| `4000204` | Equipe da P.E.K.K.A e da Titã | P.E.K.K.A Titan Squad | `pekka_titan_squad` | 3 |
| `4000205` | Equipe dos Dragões | Dragons Squad | `dragons_squad` | 3 |
| `4000206` | Equipe dos Bebês Dragões | Baby Dragon Squad | `baby_dragon_squad` | 3 |

### 4.7 Pets dos Heróis (12)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `73000000` | L.A.S.S.I | L.A.S.S.I | `lassi` | 15 |
| `73000001` | Poderoso Iaque | Mighty Yak | `mighty_yak` | 15 |
| `73000002` | Coruja Elétrica | Electro Owl | `electro_owl` | 15 |
| `73000003` | Unicórnio | Unicorn | `unicorn` | 15 |
| `73000009` | Morsa Glacial | Frosty | `frosty` | 15 |
| `73000008` | Pangolim Blindado | Diggy | `diggy` | 15 |
| `73000007` | Peçonha | Poison Lizard | `poison_lizard` | 15 |
| `73000004` | Fênix | Phoenix | `phoenix` | 10 |
| `73000010` | Raposa Espiritual | Spirit Fox | `spirit_fox` | 10 |
| `73000011` | Raiva-Viva | Angry Jelly | `angry_jelly` | 15 |
| `73000016` | Meleca | Sneezy | `sneezy` | 10 |
| `73000017` | Corvo Cobiçoso | Greedy Raven | `greedy_raven` | 10 |

---

## 5. IDs Descobertos e Rastreados — Equipamentos de Heróis (44)

> **Nota:** o ID `90000063` (**Machado Nevado**, Lendário, Nv. Máx. 33) foi confirmado diretamente a partir de uma exportação real de dezembro de 2026.

| ID | Nome (PT-BR) | Nome (EN) | Herói | Raridade | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `90000000` | Boneco de Bárbaro | Barbarian Puppet | Rei Bárbaro | Comum | 18 |
| `90000001` | Frasco de Fúria | Rage Vial | Rei Bárbaro | Comum | 18 |
| `90000008` | Bota Terremoto | Earthquake Boots | Rei Bárbaro | Comum | 18 |
| `90000011` | Bigode Vampiro | Vampstache | Rei Bárbaro | Comum | 18 |
| `90000010` | Manopla Agigantadora | Giant Gauntlet | Rei Bárbaro | Épico | 27 |
| `90000014` | Bola de espinhos | Spiky Ball | Rei Bárbaro | Épico | 27 |
| `90000032` | Bracelete ofídico | Snake Bracelet | Rei Bárbaro | Épico | 27 |
| `90000051` | Cavalo de pau | Stick Horse | Rei Bárbaro | Épico | 27 |
| `90000063` | Machado Nevado | Blizzard Axe | Rei Bárbaro | Lendário | 33 |
| `90000002` | Boneco de Arqueira | Archer Puppet | Rainha Arqueira | Comum | 18 |
| `90000003` | Frasco de Invisibilidade | Invisibility Vial | Rainha Arqueira | Comum | 18 |
| `90000017` | Flecha Gigante | Giant Arrow | Rainha Arqueira | Comum | 18 |
| `90000020` | Boneco de Curadora | Healer Puppet | Rainha Arqueira | Comum | 18 |
| `90000015` | Flecha Congelante | Frozen Arrow | Rainha Arqueira | Épico | 27 |
| `90000039` | Espelho Mágico | Magic Mirror | Rainha Arqueira | Épico | 27 |
| `90000048` | Boneco Gigante | Action Figure | Rainha Arqueira | Épico | 27 |
| `90000016` | Flecha Monolítica | Monolith Arrow | Rainha Arqueira | Épico | 27 |
| `90000042` | Marionete de capanga | Henchmen Puppet | Príncipe Servo | Comum | 18 |
| `90000043` | Orbe sombrio | Dark Orb | Príncipe Servo | Comum | 18 |
| `90000044` | Calça de metal | Metal Pants | Príncipe Servo | Comum | 18 |
| `90000047` | Ferro Nobre | Noble Iron | Príncipe Servo | Comum | 18 |
| `90000035` | Coroa Sombria | Dark Crown | Príncipe Servo | Épico | 27 |
| `90000049` | Bastão de meteoros | Meteor Staff | Príncipe Servo | Épico | 27 |
| `90000061` | Portal Portátil | Portal Pendant | Príncipe Servo | Épico | 27 |
| `90000004` | Tomo Eterno | Eternal Tome | Grande Guardião | Comum | 18 |
| `90000005` | Gema da Vida | Life Gem | Grande Guardião | Comum | 18 |
| `90000024` | Gema de Fúria | Rage Gem | Grande Guardião | Comum | 18 |
| `90000034` | Tomo de Cura | Healing Tome | Grande Guardião | Comum | 18 |
| `90000022` | Bola de Fogo | Fireball | Grande Guardião | Épico | 27 |
| `90000041` | Boneco de Lavalão | Lavaloon Puppet | Grande Guardião | Épico | 27 |
| `90000019` | Tocha heroica | Heroic Torch | Grande Guardião | Épico | 27 |
| `90000006` | Escudo Escaldante | Seeking Shield | Campeã Real | Comum | 18 |
| `90000007` | Gema Real | Royal Gem | Campeã Real | Comum | 18 |
| `90000009` | Boneco do Corredor | Hog Rider Puppet | Campeã Real | Comum | 18 |
| `90000012` | Frasco de Aceleração | Haste Vial | Campeã Real | Comum | 18 |
| `90000013` | Lança Brutal | Rocket Spear | Campeã Real | Épico | 27 |
| `90000040` | Par de botas elétricas | Electro Boots | Campeã Real | Épico | 27 |
| `90000050` | Floco de neve | Frost Flake | Campeã Real | Épico | 27 |
| `90000052` | Coração em Chamas | Fire Heart | Duque Dracônico | Comum | 18 |
| `90000056` | Choque Atordoante | Stun Blaster | Duque Dracônico | Comum | 18 |
| `90000057` | Fole Flamejante | Flame Blower | Duque Dracônico | Comum | 18 |
| `90000059` | Presa Elétrica | Electro Fangs | Duque Dracônico | Comum | 18 |
| `90000053` | Mochila-foguete | Rocket Backpack | Duque Dracônico | Épico | 27 |
| `90000060` | Baralho Vingativo | Revenge Deck | Duque Dracônico | Épico | 27 |

---

## 6. IDs Descobertos e Rastreados — Ajudantes da Vila (3)

| ID | Nome (PT-BR) | Nome (EN) | Nv. Máx. | Efeito |
| :--- | :--- | :--- | :---: | :--- |
| `93000000` | Aprendiz de Construtor | Builder's Apprentice | 8 | +1–8h/dia nos Construtores (CV 10+) |
| `93000001` | Assistente de laboratório | Lab Assistant | 12 | +1–12h/dia no Laboratório (CV 9+) |
| `93000002` | Alquimista | Alchemist | 7 | Conversão diária de recursos (CV 11+) |

---

## 7. IDs Descobertos e Rastreados — Base do Construtor (CC 1–10)

### 7.1 Defesas da Base do Construtor (14)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000044` | Canhão | Cannon | `cannon` | 10 |
| `1000048` | Torre Arqueira | Archer Tower | `archer_tower` | 10 |
| `1000041` | Canhão Duplo | Double Cannon | `double_cannon` | 10 |
| `1000043` | Tesla Oculta | Hidden Tesla | `hidden_tesla` | 10 |
| `1000050` | Foguetinhos | Firecrackers | `firecrackers` | 10 |
| `1000055` | Esmagador | Crusher | `crusher` | 10 |
| `1000051` | Posto de Guarda | Guard Post | `guard_post` | 10 |
| `1000054` | Bombas Aéreas | Air Bombs | `air_bombs` | 10 |
| `1000045` | Multimorteiro | Multi Mortar | `multi_mortar` | 10 |
| `1000056` | Assador | Roaster | `roaster` | 10 |
| `1000057` | Canhão Gigante | Giant Cannon | `giant_cannon` | 10 |
| `1000052` | Megatesla | Mega Tesla | `mega_tesla` | 10 |
| `1000063` | Lança-lava | Lava Launcher | `lava_launcher` | 10 |
| `1000081` | X-Besta | X-Bow | `x_bow` | 5 |

### 7.2 Recursos e Especiais da Base do Construtor (8)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000037` | Mina de Ouro | Gold Mine | `gold_mine` | 10 |
| `1000035` | Coletor de Elixir | Elixir Collector | `elixir_collector` | 10 |
| `1000038` | Depósito de Ouro | Gold Storage | `gold_storage` | 10 |
| `1000036` | Depósito de Elixir | Elixir Storage | `elixir_storage` | 10 |
| `1000058` | Mina de gemas | Gem Mine | `gem_mine` | 10 |
| `1000039` | Torre de Relógios | Clock Tower | `clock_tower` | 10 |
| `1000078` | Posto do O.T.T.O | O.T.T.O's Outpost | `otto_outpost` | 10 |
| `1000065` | Controle do B.O.B | B.O.B Control | `bob_control` | 5 |

### 7.3 Exército da Base do Construtor (5)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000040` | Quartel do Construtor | Builder Barracks | `builder_barracks` | 12 |
| `1000046` | Laboratório Estelar | Star Laboratory | `star_laboratory` | 10 |
| `1000042` | Acampamento | Army Camp | `army_camp` | 1 |
| `1000049` | Campo de Reforços | Reinforcement Camp | `reinforcement_camp` | 1 |
| `1000082` | Cabana de Cura | Healing Hut | `healing_hut` | 6 |

### 7.4 Armadilhas da Base do Construtor (4)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `12000010` | Armadilha de Mola | Spring Trap | `spring_trap` | 5 |
| `12000011` | Empurrão | Push Trap | `push_trap` | 10 |
| `12000013` | Mina | Mine | `mine` | 10 |
| `12000014` | Megamina | Mega Mine | `mega_mine` | 10 |

### 7.5 Heróis da Base do Construtor (2)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `28000003` | Máquina de batalha | Battle Machine | `battle_machine` | 35 |
| `28000005` | Helicóptero de Combate | Battle Copter | `battle_copter` | 35 |

### 7.6 Tropas do Laboratório Estelar (12)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `4000031` | Bárbaro Furioso | Raged Barbarian | `raged_barbarian` | 20 |
| `4000032` | Arqueira Sorrateira | Sneaky Archer | `sneaky_archer` | 20 |
| `4000034` | Gigante Boxeador | Boxer Giant | `boxer_giant` | 20 |
| `4000033` | Servo Beta | Beta Minion | `beta_minion` | 20 |
| `4000035` | Bombardeiro | Bomber | `bomber` | 20 |
| `4000041` | Bebê Dragão | Baby Dragon | `baby_dragon` | 20 |
| `4000037` | Carrinho de Canhão | Cannon Cart | `cannon_cart` | 20 |
| `4000042` | Bruxa Sombria | Night Witch | `night_witch` | 20 |
| `4000038` | Balão de Ossos | Drop Ship | `drop_ship` | 20 |
| `4000036` | P.E.K.K.A Poderosa | Power P.E.K.K.A | `power_pekka` | 20 |
| `4000070` | Voador | Hog Glider | `hog_glider` | 20 |
| `4000106` | Mago Piroelétrico | Electrofire Wizard | `electrofire_wizard` | 20 |

### 7.7 Muros da Base do Construtor (1)
| ID | Nome (PT-BR) | Nome (EN) | Slug | Nv. Máx. |
| :--- | :--- | :--- | :--- | :---: |
| `1000033` | Muro | Wall | `wall` | 10 |
