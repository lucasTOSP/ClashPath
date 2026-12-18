# Guia de Imagens — Supercell Fan Kit (`public/assets`)

Este aplicativo já funciona imediatamente com ícones estilizados em fallback, mas você pode adicionar os PNGs oficiais baixados em [fankit.supercell.com](https://fankit.supercell.com/) para exibir os sprites reais de cada nível das construções.

## Ordem de Carregamento Automático

Para cada construção e nível, o frontend tenta carregar automaticamente:

1. `/assets/<categoria>/<slug>/lvl_<nivel>.png` (ex.: `public/assets/defenses/cannon/lvl_15.png`)
2. `/assets/<categoria>/<slug>/default.png` (ex.: `public/assets/defenses/cannon/default.png`)
3. Fallback estilizado automático com ícone da categoria + badge do nível (nunca exibe imagem quebrada).

---

## Mapa de Pastas e Slugs

### Centro de Vila (`town_hall`)
- `public/assets/town_hall/lvl_1.png` ... `lvl_16.png` (ou `default.png`)

### Defesas (`defenses`)
- `public/assets/defenses/cannon/` — Canhão
- `public/assets/defenses/archer_tower/` — Torre Arqueira
- `public/assets/defenses/mortar/` — Morteiro
- `public/assets/defenses/air_defense/` — Defesa Aérea
- `public/assets/defenses/wizard_tower/` — Torre do Mago
- `public/assets/defenses/air_sweeper/` — Dispensador Aéreo
- `public/assets/defenses/hidden_tesla/` — Tesla Oculta
- `public/assets/defenses/bomb_tower/` — Torre de Bombas
- `public/assets/defenses/x_bow/` — X-Besta
- `public/assets/defenses/inferno_tower/` — Torre Inferno
- `public/assets/defenses/eagle_artillery/` — Artilharia Águia
- `public/assets/defenses/scattershot/` — Disseminador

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
- `public/assets/army/workshop/` — Oficina

### Armadilhas (`traps`)
- `public/assets/traps/bomb/` — Bomba
- `public/assets/traps/spring_trap/` — Armadilha de Mola
- `public/assets/traps/giant_bomb/` — Bomba Gigante
- `public/assets/traps/air_bomb/` — Bomba Aérea
- `public/assets/traps/seeking_air_mine/` — Mina Aérea Guiada
- `public/assets/traps/skeleton_trap/` — Armadilha de Esqueleto
- `public/assets/traps/tornado_trap/` — Armadilha de Tornado

### Heróis (`heroes`)
- `public/assets/heroes/barbarian_king/` — Rei Bárbaro
- `public/assets/heroes/archer_queen/` — Rainha Arqueira
- `public/assets/heroes/grand_warden/` — Grande Guardião
- `public/assets/heroes/royal_champion/` — Campeã Real

### Muros (`walls`)
- `public/assets/walls/wall/` — Muros (`lvl_1.png` ... `lvl_17.png`)
