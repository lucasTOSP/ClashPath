<p align="center">
  <strong>🇺🇸 English</strong>
  &nbsp;&nbsp;|&nbsp;&nbsp;
  <a href="./GAME_IDS.pt-BR.md">🇧🇷 Português (Brasil)</a>
</p>

# Clash of Clans — Official Export JSON IDs Reference

Complete reference of all **discovered and mapped** Clash of Clans official JSON export IDs used by **Clash Tracker** (TH 1–19 & BH 1–10), as well as **identified non-tracked IDs** and **undiscovered / unconfirmed IDs** observed in live game exports.

> **Total mapped & tracked IDs:** **234** (2 Halls + 56 Home Village + 83 Lab & Pets + 44 Hero Equipment + 3 Helpers + 46 Builder Base).

---

## 1. Undiscovered / Unconfirmed IDs (Needs Investigation)

These IDs were observed in live **December 2026** game export JSONs but are **not yet published** in public datamined static files (`static_data.json`) or still need exact in-game mapping:

| ID | JSON Field | Observed State | Status / Notes |
| :--- | :--- | :--- | :--- |
| `90000062` | `equipment` | `lvl: 1` (observed on TH 14 export) | **Undiscovered** — sits between Portal Pendant (`90000061`) and Blizzard Axe (`90000063`). Not yet in `static_data.json`; needs in-game verification for name, hero, and rarity. |
| `103000011` – `103000013` | `buildings[].types` (inside `1000097`) | Crafted Defense types | **Unmapped** — seasonal / rotating Crafted Defense variants inside the Crafting Station (`1000097`). |
| `102000033` – `102000041` | `buildings[].types[].modules` | `lvl: 3–4` (with active `timer`) | **Unmapped** — individual upgradeable modules of Crafted Defenses inside `1000097`. |

---

## 2. Identified IDs Not Tracked in Progress

These IDs are **known and identified** from Supercell data / live exports, and are intentionally ignored by the progress tracker (non-upgradable buildings, temporary/squad features, or cosmetics):

| ID / Range | JSON Field | Name (EN) | Name (PT-BR) | Reason Not Tracked |
| :--- | :--- | :--- | :--- | :--- |
| `1000064` | `buildings` | B.O.B's Hut | Cabana do B.O.B | Non-upgradable (Lv. 1 only; tracked via 6th Builder progress) |
| `1000093` | `buildings` | Helper Hut | Cabana de auxiliar | Non-upgradable (Lv. 1 container; helpers tracked via `helpers[]`) |
| `1000097` | `buildings` | Crafting Station | Estação de Produção | Seasonal Crafted Defenses container (nested `types` / `modules`) |
| `93000003` | `helpers` | Prospector | Garimpeiro | Helper with 0 upgrade levels in `static_data.json` (Lv. 1 observed) |
| `1000047` | `buildings2` | B.O.T.O's Shack | Barraca do B.O.T.O | Non-upgradable Lv. 1 structure |
| `1000053` | `buildings2` | Battle Machine (Altar) | Máquina de batalha (Altar) | Non-upgradable Lv. 1 hero altar |
| `1000080` | `buildings2` | Battle Copter (Altar) | Helicóptero de Combate (Altar) | Non-upgradable Lv. 1 hero altar |
| `8000xxx` | `obstacles` / `obstacles2` | Obstacles | Obstáculos | Map obstacles (trees, rocks, event spawns) |
| `18000xxx` | `decos` / `decos2` | Decorations | Decorações | Cosmetic village decorations |
| `52000xxx` | `skins` / `skins2` | Hero Skins | Visuais de Heróis | Cosmetic hero skins |
| `60000xxx` | `sceneries` / `sceneries2` | Sceneries | Paisagens | Cosmetic village sceneries |
| `82000xxx` | `house_parts` | Clan Capital House Parts | Partes da Casa (Capital do Clã) | Cosmetic Clan Capital house parts |
| `126000xxx` | `emotes` | Emotes | Emotes | Cosmetic player emotes |

---

## 3. Discovered & Tracked IDs — Home Village

### 3.1 Halls
| ID | Name (EN) | Name (PT-BR) | JSON Field | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000001` | Town Hall | Centro da Vila | `buildings` | 19 |
| `1000034` | Builder Hall | Casa do construtor | `buildings2` | 10 |

### 3.2 Defenses (18)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000008` | Cannon | Canhão | `cannon` | 21 |
| `1000009` | Archer Tower | Torre Arqueira | `archer_tower` | 21 |
| `1000013` | Mortar | Morteiro | `mortar` | 18 |
| `1000012` | Air Defense | Defesa Aérea | `air_defense` | 17 |
| `1000011` | Wizard Tower | Torre do Mago | `wizard_tower` | 17 |
| `1000028` | Air Sweeper | Dispersor Aéreo | `air_sweeper` | 7 |
| `1000019` | Hidden Tesla | Tesla Oculta | `hidden_tesla` | 18 |
| `1000032` | Bomb Tower | Torre de Bombas | `bomb_tower` | 13 |
| `1000021` | X-Bow | X-Besta | `x_bow` | 14 |
| `1000027` | Inferno Tower | Torre Inferno | `inferno_tower` | 12 |
| `1000031` | Eagle Artillery | Artilharia Águia | `eagle_artillery` | 7 |
| `1000067` | Scattershot | Disseminador | `scattershot` | 7 |
| `1000015` | Builder's Hut | Cabana do Construtor | `builders_hut` | 9 |
| `1000072` | Spell Tower | Torre de Feitiço | `spell_tower` | 4 |
| `1000077` | Monolith | Monólito | `monolith` | 5 |
| `1000089` | Firespitter | Cospe-fogo | `firespitter` | 3 |
| `1000086` | Revenge Tower | Torre vingativa | `revenge_tower` | 2 |
| `1000107` | Spiky Tower | Torre Espinhosa | `spiky_tower` | 2 |

### 3.3 Merged Defenses (5)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000084` | Multi-Archer Tower | Torre Multiarqueira | `multi_archer_tower` | 5 |
| `1000085` | Ricochet Cannon | Canhão Ricochete | `ricochet_cannon` | 5 |
| `1000079` | Multi-Gear Tower | Torre Multifunção | `multi_gear_tower` | 4 |
| `1000102` | Super Wizard Tower | Torre do Supermago | `super_wizard_tower` | 2 |
| `1000108` | Firecracker Tower | Torre Pirotécnica | `firecracker_tower` | 2 |

### 3.4 Resources (6)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000004` | Gold Mine | Mina de Ouro | `gold_mine` | 18 |
| `1000002` | Elixir Collector | Coletor de Elixir | `elixir_collector` | 18 |
| `1000023` | Dark Elixir Drill | Broca de Elixir Negro | `dark_elixir_drill` | 12 |
| `1000005` | Gold Storage | Depósito de Ouro | `gold_storage` | 20 |
| `1000003` | Elixir Storage | Depósito de Elixir | `elixir_storage` | 20 |
| `1000024` | Dark Elixir Storage | Depósito de Elixir Negro | `dark_elixir_storage` | 14 |

### 3.5 Army Buildings (12)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000000` | Army Camp | Acampamento | `army_camp` | 14 |
| `1000006` | Barracks | Quartel | `barracks` | 19 |
| `1000026` | Dark Barracks | Quartel Negro | `dark_barracks` | 13 |
| `1000007` | Laboratory | Laboratório | `laboratory` | 17 |
| `1000020` | Spell Factory | Fábrica de Feitiços | `spell_factory` | 10 |
| `1000029` | Dark Spell Factory | Fábrica de Feitiços Sombrios | `dark_spell_factory` | 8 |
| `1000014` | Clan Castle | Castelo do Clã | `clan_castle` | 15 |
| `1000071` | Hero Hall | Salão dos heróis | `hero_hall` | 13 |
| `1000070` | Blacksmith | Ferreiro | `blacksmith` | 10 |
| `1000059` | Workshop | Oficina | `workshop` | 9 |
| `1000068` | Pet House | Casa de animais | `pet_house` | 12 |
| `1000106` | Squad Barracks | Quartel das equipes | `squad_barracks` | 12 |

### 3.6 Traps (8)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `12000000` | Bomb | Bomba | `bomb` | 14 |
| `12000001` | Spring Trap | Armadilha de Mola | `spring_trap` | 14 |
| `12000002` | Giant Bomb | Bomba Gigante | `giant_bomb` | 12 |
| `12000005` | Air Bomb | Bomba Aérea | `air_bomb` | 14 |
| `12000006` | Seeking Air Mine | Mina Aérea Guiada | `seeking_air_mine` | 8 |
| `12000008` | Skeleton Trap | Armadilha do Esqueleto | `skeleton_trap` | 6 |
| `12000016` | Tornado Trap | Tornado Arapuca | `tornado_trap` | 3 |
| `12000020` | Giga Bomb | Gigabomba | `giga_bomb` | 4 |

### 3.7 Heroes (6)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `28000000` | Barbarian King | Rei Bárbaro | `barbarian_king` | 115 |
| `28000001` | Archer Queen | Rainha Arqueira | `archer_queen` | 115 |
| `28000006` | Minion Prince | Príncipe Servo | `minion_prince` | 100 |
| `28000002` | Grand Warden | Grande Guardião | `grand_warden` | 90 |
| `28000004` | Royal Champion | Campeã Real | `royal_champion` | 60 |
| `28000007` | Dragon Duke | Duque Dracônico | `dragon_duke` | 30 |

### 3.8 Walls (1)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000010` | Wall | Muro | `wall` | 20 |

---

## 4. Discovered & Tracked IDs — Laboratory & Pets

### 4.1 Elixir Troops (19)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `4000000` | Barbarian | Bárbaro | `barbarian` | 14 |
| `4000001` | Archer | Arqueira | `archer` | 15 |
| `4000003` | Giant | Gigante | `giant` | 15 |
| `4000002` | Goblin | Goblin | `goblin` | 11 |
| `4000004` | Wall Breaker | Destruidor de Muros | `wall_breaker` | 15 |
| `4000005` | Balloon | Balão | `balloon` | 14 |
| `4000006` | Wizard | Mago | `wizard` | 15 |
| `4000007` | Healer | Curadora | `healer` | 12 |
| `4000008` | Dragon | Dragão | `dragon` | 14 |
| `4000009` | P.E.K.K.A | P.E.K.K.A | `pekka` | 14 |
| `4000023` | Baby Dragon | Bebê Dragão | `baby_dragon` | 13 |
| `4000024` | Miner | Mineiro | `miner` | 13 |
| `4000059` | Electro Dragon | Dragão Elétrico | `electro_dragon` | 10 |
| `4000053` | Yeti | Yeti | `yeti` | 9 |
| `4000065` | Dragon Rider | Dragão Dirigível | `dragon_rider` | 7 |
| `4000095` | Electro Titan | Titã Elétrica | `electro_titan` | 6 |
| `4000110` | Root Rider | Poderosa Hera | `root_rider` | 5 |
| `4000132` | Thrower | Ciclope | `thrower` | 5 |
| `4000177` | Meteor Golem | Golem Meteoro | `meteor_golem` | 4 |

### 4.2 Dark Elixir Troops (13)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `4000010` | Minion | Servo | `minion` | 15 |
| `4000011` | Hog Rider | Corredor | `hog_rider` | 16 |
| `4000012` | Valkyrie | Valquíria | `valkyrie` | 13 |
| `4000013` | Golem | Golem | `golem` | 16 |
| `4000015` | Witch | Bruxa | `witch` | 9 |
| `4000017` | Lava Hound | Lava Hound | `lava_hound` | 9 |
| `4000022` | Bowler | Lançador | `bowler` | 11 |
| `4000058` | Ice Golem | Golem de Gelo | `ice_golem` | 9 |
| `4000082` | Headhunter | Caçadora de Heróis | `headhunter` | 5 |
| `4000097` | Apprentice Warden | Guardião Aprendiz | `apprentice_warden` | 4 |
| `4000123` | Druid | Druida | `druid` | 7 |
| `4000150` | Furnace | Fornalha | `furnace` | 4 |
| `4000109` | Ruin Witch | Bruxa das Ruínas | `ruin_witch` | 5 |

### 4.3 Elixir Spells (11)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `26000000` | Lightning Spell | Feitiço de Relâmpago | `lightning_spell` | 14 |
| `26000001` | Healing Spell | Feitiço de Cura | `healing_spell` | 13 |
| `26000002` | Rage Spell | Feitiço de Fúria | `rage_spell` | 7 |
| `26000003` | Jump Spell | Feitiço de Salto | `jump_spell` | 5 |
| `26000005` | Freeze Spell | Feitiço de Gelo | `freeze_spell` | 8 |
| `26000016` | Clone Spell | Feitiço de Clone | `clone_spell` | 9 |
| `26000035` | Invisibility Spell | Feitiço de Invisibilidade | `invisibility_spell` | 4 |
| `26000053` | Recall Spell | Feitiço de Retorno | `recall_spell` | 7 |
| `26000098` | Revive Spell | Feitiço de Reanimação | `revive_spell` | 5 |
| `26000120` | Totem Spell | Feitiço de Totem | `totem_spell` | 5 |
| `26000153` | Heroic Spell | Feitiço Heroico | `heroic_spell` | 4 |

### 4.4 Dark Spells (7)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `26000009` | Poison Spell | Feitiço de Veneno | `poison_spell` | 13 |
| `26000010` | Earthquake Spell | Feitiço de Terremoto | `earthquake_spell` | 8 |
| `26000011` | Haste Spell | Feitiço de Aceleração | `haste_spell` | 8 |
| `26000017` | Skeleton Spell | Feitiço de Esqueleto | `skeleton_spell` | 8 |
| `26000028` | Bat Spell | Feitiço Morcego | `bat_spell` | 9 |
| `26000070` | Overgrowth Spell | Feitiço de Raízes | `overgrowth_spell` | 5 |
| `26000109` | Ice Block Spell | Feitiço do Escudo de Gelo | `ice_block_spell` | 6 |

### 4.5 Siege Machines (9)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `4000051` | Wall Wrecker | Quebra-muros | `wall_wrecker` | 6 |
| `4000052` | Battle Blimp | Dirigível Bélico | `battle_blimp` | 6 |
| `4000062` | Stone Slammer | Quebradora de Pedras | `stone_slammer` | 6 |
| `4000075` | Siege Barracks | Quartel de Cerco | `siege_barracks` | 6 |
| `4000087` | Log Launcher | Lançador de Troncos | `log_launcher` | 6 |
| `4000091` | Flame Flinger | Trabuco flamejante | `flame_flinger` | 6 |
| `4000092` | Battle Drill | Escavadeira Bélica | `battle_drill` | 6 |
| `4000135` | Troop Launcher | Lança-tropas | `troop_launcher` | 4 |
| `4000188` | Sky Wagon | Aerotáxi | `sky_wagon` | 4 |

### 4.6 Squads (12)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `4000195` | Barch Squad | Equipe Barbarqueira | `barch_squad` | 3 |
| `4000196` | Giant Wizard Squad | Equipe dos Gigantes e Magos | `giant_wizard_squad` | 3 |
| `4000197` | Wall Breaker Squad | Equipe dos Destruidores de Muros | `wall_breaker_squad` | 3 |
| `4000198` | Minion Squad | Equipe dos Servos | `minion_squad` | 3 |
| `4000199` | Balloon Squad | Equipe dos Balões | `balloon_squad` | 3 |
| `4000200` | Golem Witch Squad | Equipe dos Golens e Bruxas | `golem_witch_squad` | 3 |
| `4000201` | Hog Rider Squad | Equipe dos Corredores | `hog_rider_squad` | 3 |
| `4000202` | Miner Squad | Equipe dos Mineiros | `miner_squad` | 3 |
| `4000203` | Healer Squad | Equipe das Curadoras | `healer_squad` | 3 |
| `4000204` | P.E.K.K.A Titan Squad | Equipe da P.E.K.K.A e da Titã | `pekka_titan_squad` | 3 |
| `4000205` | Dragons Squad | Equipe dos Dragões | `dragons_squad` | 3 |
| `4000206` | Baby Dragon Squad | Equipe dos Bebês Dragões | `baby_dragon_squad` | 3 |

### 4.7 Hero Pets (12)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `73000000` | L.A.S.S.I | L.A.S.S.I | `lassi` | 15 |
| `73000001` | Mighty Yak | Poderoso Iaque | `mighty_yak` | 15 |
| `73000002` | Electro Owl | Coruja Elétrica | `electro_owl` | 15 |
| `73000003` | Unicorn | Unicórnio | `unicorn` | 15 |
| `73000009` | Frosty | Morsa Glacial | `frosty` | 15 |
| `73000008` | Diggy | Pangolim Blindado | `diggy` | 15 |
| `73000007` | Poison Lizard | Peçonha | `poison_lizard` | 15 |
| `73000004` | Phoenix | Fênix | `phoenix` | 10 |
| `73000010` | Spirit Fox | Raposa Espiritual | `spirit_fox` | 10 |
| `73000011` | Angry Jelly | Raiva-Viva | `angry_jelly` | 15 |
| `73000016` | Sneezy | Meleca | `sneezy` | 10 |
| `73000017` | Greedy Raven | Corvo Cobiçoso | `greedy_raven` | 10 |

---

## 5. Discovered & Tracked IDs — Hero Equipment (44)

> **Note:** `90000063` (**Blizzard Axe**, Legendary, Max Lv. 33) was confirmed directly from a live December 2026 player JSON export.

| ID | Name (EN) | Name (PT-BR) | Hero | Rarity | Max Lv. |
| :--- | :--- | :--- | :--- | :---: | :---: |
| `90000000` | Barbarian Puppet | Boneco de Bárbaro | Barbarian King | Common | 18 |
| `90000001` | Rage Vial | Frasco de Fúria | Barbarian King | Common | 18 |
| `90000008` | Earthquake Boots | Bota Terremoto | Barbarian King | Common | 18 |
| `90000011` | Vampstache | Bigode Vampiro | Barbarian King | Common | 18 |
| `90000010` | Giant Gauntlet | Manopla Agigantadora | Barbarian King | Epic | 27 |
| `90000014` | Spiky Ball | Bola de espinhos | Barbarian King | Epic | 27 |
| `90000032` | Snake Bracelet | Bracelete ofídico | Barbarian King | Epic | 27 |
| `90000051` | Stick Horse | Cavalo de pau | Barbarian King | Epic | 27 |
| `90000063` | Blizzard Axe | Machado Nevado | Barbarian King | Legendary | 33 |
| `90000002` | Archer Puppet | Boneco de Arqueira | Archer Queen | Common | 18 |
| `90000003` | Invisibility Vial | Frasco de Invisibilidade | Archer Queen | Common | 18 |
| `90000017` | Giant Arrow | Flecha Gigante | Archer Queen | Common | 18 |
| `90000020` | Healer Puppet | Boneco de Curadora | Archer Queen | Common | 18 |
| `90000015` | Frozen Arrow | Flecha Congelante | Archer Queen | Epic | 27 |
| `90000039` | Magic Mirror | Espelho Mágico | Archer Queen | Epic | 27 |
| `90000048` | Action Figure | Boneco Gigante | Archer Queen | Epic | 27 |
| `90000016` | Monolith Arrow | Flecha Monolítica | Archer Queen | Epic | 27 |
| `90000042` | Henchmen Puppet | Marionete de capanga | Minion Prince | Common | 18 |
| `90000043` | Dark Orb | Orbe sombrio | Minion Prince | Common | 18 |
| `90000044` | Metal Pants | Calça de metal | Minion Prince | Common | 18 |
| `90000047` | Noble Iron | Ferro Nobre | Minion Prince | Common | 18 |
| `90000035` | Dark Crown | Coroa Sombria | Minion Prince | Epic | 27 |
| `90000049` | Meteor Staff | Bastão de meteoros | Minion Prince | Epic | 27 |
| `90000061` | Portal Pendant | Portal Portátil | Minion Prince | Epic | 27 |
| `90000004` | Eternal Tome | Tomo Eterno | Grand Warden | Common | 18 |
| `90000005` | Life Gem | Gema da Vida | Grand Warden | Common | 18 |
| `90000024` | Rage Gem | Gema de Fúria | Grand Warden | Common | 18 |
| `90000034` | Healing Tome | Tomo de Cura | Grand Warden | Common | 18 |
| `90000022` | Fireball | Bola de Fogo | Grand Warden | Epic | 27 |
| `90000041` | Lavaloon Puppet | Boneco de Lavalão | Grand Warden | Epic | 27 |
| `90000019` | Heroic Torch | Tocha heroica | Grand Warden | Epic | 27 |
| `90000006` | Seeking Shield | Escudo Escaldante | Royal Champion | Common | 18 |
| `90000007` | Royal Gem | Gema Real | Royal Champion | Common | 18 |
| `90000009` | Hog Rider Puppet | Boneco do Corredor | Royal Champion | Common | 18 |
| `90000012` | Haste Vial | Frasco de Aceleração | Royal Champion | Common | 18 |
| `90000013` | Rocket Spear | Lança Brutal | Royal Champion | Epic | 27 |
| `90000040` | Electro Boots | Par de botas elétricas | Royal Champion | Epic | 27 |
| `90000050` | Frost Flake | Floco de neve | Royal Champion | Epic | 27 |
| `90000052` | Fire Heart | Coração em Chamas | Dragon Duke | Common | 18 |
| `90000056` | Stun Blaster | Choque Atordoante | Dragon Duke | Common | 18 |
| `90000057` | Flame Blower | Fole Flamejante | Dragon Duke | Common | 18 |
| `90000059` | Electro Fangs | Presa Elétrica | Dragon Duke | Common | 18 |
| `90000053` | Rocket Backpack | Mochila-foguete | Dragon Duke | Epic | 27 |
| `90000060` | Revenge Deck | Baralho Vingativo | Dragon Duke | Epic | 27 |

---

## 6. Discovered & Tracked IDs — Village Helpers (3)

| ID | Name (EN) | Name (PT-BR) | Max Lv. | Effect |
| :--- | :--- | :--- | :---: | :--- |
| `93000000` | Builder's Apprentice | Aprendiz de Construtor | 8 | +1–8h/day on Builders (TH 10+) |
| `93000001` | Lab Assistant | Assistente de laboratório | 12 | +1–12h/day on Laboratory (TH 9+) |
| `93000002` | Alchemist | Alquimista | 7 | Daily resource conversion (TH 11+) |

---

## 7. Discovered & Tracked IDs — Builder Base (BH 1–10)

### 7.1 Builder Base Defenses (14)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000044` | Cannon | Canhão | `cannon` | 10 |
| `1000048` | Archer Tower | Torre Arqueira | `archer_tower` | 10 |
| `1000041` | Double Cannon | Canhão Duplo | `double_cannon` | 10 |
| `1000043` | Hidden Tesla | Tesla Oculta | `hidden_tesla` | 10 |
| `1000050` | Firecrackers | Foguetinhos | `firecrackers` | 10 |
| `1000055` | Crusher | Esmagador | `crusher` | 10 |
| `1000051` | Guard Post | Posto de Guarda | `guard_post` | 10 |
| `1000054` | Air Bombs | Bombas Aéreas | `air_bombs` | 10 |
| `1000045` | Multi Mortar | Multimorteiro | `multi_mortar` | 10 |
| `1000056` | Roaster | Assador | `roaster` | 10 |
| `1000057` | Giant Cannon | Canhão Gigante | `giant_cannon` | 10 |
| `1000052` | Mega Tesla | Megatesla | `mega_tesla` | 10 |
| `1000063` | Lava Launcher | Lança-lava | `lava_launcher` | 10 |
| `1000081` | X-Bow | X-Besta | `x_bow` | 5 |

### 7.2 Builder Base Resources & Special (8)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000037` | Gold Mine | Mina de Ouro | `gold_mine` | 10 |
| `1000035` | Elixir Collector | Coletor de Elixir | `elixir_collector` | 10 |
| `1000038` | Gold Storage | Depósito de Ouro | `gold_storage` | 10 |
| `1000036` | Elixir Storage | Depósito de Elixir | `elixir_storage` | 10 |
| `1000058` | Gem Mine | Mina de gemas | `gem_mine` | 10 |
| `1000039` | Clock Tower | Torre de Relógios | `clock_tower` | 10 |
| `1000078` | O.T.T.O's Outpost | Posto do O.T.T.O | `otto_outpost` | 10 |
| `1000065` | B.O.B Control | Controle do B.O.B | `bob_control` | 5 |

### 7.3 Builder Base Army (5)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000040` | Builder Barracks | Quartel do Construtor | `builder_barracks` | 12 |
| `1000046` | Star Laboratory | Laboratório Estelar | `star_laboratory` | 10 |
| `1000042` | Army Camp | Acampamento | `army_camp` | 1 |
| `1000049` | Reinforcement Camp | Campo de Reforços | `reinforcement_camp` | 1 |
| `1000082` | Healing Hut | Cabana de Cura | `healing_hut` | 6 |

### 7.4 Builder Base Traps (4)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `12000010` | Spring Trap | Armadilha de Mola | `spring_trap` | 5 |
| `12000011` | Push Trap | Empurrão | `push_trap` | 10 |
| `12000013` | Mine | Mina | `mine` | 10 |
| `12000014` | Mega Mine | Megamina | `mega_mine` | 10 |

### 7.5 Builder Base Heroes (2)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `28000003` | Battle Machine | Máquina de batalha | `battle_machine` | 35 |
| `28000005` | Battle Copter | Helicóptero de Combate | `battle_copter` | 35 |

### 7.6 Star Laboratory Troops (12)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `4000031` | Raged Barbarian | Bárbaro Furioso | `raged_barbarian` | 20 |
| `4000032` | Sneaky Archer | Arqueira Sorrateira | `sneaky_archer` | 20 |
| `4000034` | Boxer Giant | Gigante Boxeador | `boxer_giant` | 20 |
| `4000033` | Beta Minion | Servo Beta | `beta_minion` | 20 |
| `4000035` | Bomber | Bombardeiro | `bomber` | 20 |
| `4000041` | Baby Dragon | Bebê Dragão | `baby_dragon` | 20 |
| `4000037` | Cannon Cart | Carrinho de Canhão | `cannon_cart` | 20 |
| `4000042` | Night Witch | Bruxa Sombria | `night_witch` | 20 |
| `4000038` | Drop Ship | Balão de Ossos | `drop_ship` | 20 |
| `4000036` | Power P.E.K.K.A | P.E.K.K.A Poderosa | `power_pekka` | 20 |
| `4000070` | Hog Glider | Voador | `hog_glider` | 20 |
| `4000106` | Electrofire Wizard | Mago Piroelétrico | `electrofire_wizard` | 20 |

### 7.7 Builder Base Walls (1)
| ID | Name (EN) | Name (PT-BR) | Slug | Max Lv. |
| :--- | :--- | :--- | :--- | :---: |
| `1000033` | Wall | Muro | `wall` | 10 |
