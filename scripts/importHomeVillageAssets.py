#!/usr/bin/env python3
"""
Converts, optimizes, trims transparent margins, removes white backgrounds from JPEGs,
and organizes all Home Village images from ./vila_principal/ into
./codigo/frontend/public/assets/ as lightweight WebP sprites.

Source folder ./vila_principal/ is NEVER modified.
"""

from __future__ import annotations

import json
import os
import re
import sys
from collections import deque
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "vila_principal"
OUT_DIR = ROOT / "codigo" / "frontend" / "public" / "assets"
OFFICIAL_GAME_DATA = ROOT / "codigo" / "frontend" / "src" / "data" / "officialGameData.json"

MAX_DIM = 256
WEBP_QUALITY = 86

# ---------------------------------------------------------------------------
# 1. Exact folder -> (target_category, target_slug, entity_id_or_max)
# ---------------------------------------------------------------------------
LEVELED_FOLDERS: list[tuple[str, str, str, int | str]] = [
    ("centro_da_vila", "town_hall", "", 19),
    # Defenses (regular)
    ("defesas/canhao", "defenses", "cannon", "1000008"),
    ("defesas/torre_arqueira", "defenses", "archer_tower", "1000009"),
    ("defesas/morteiro", "defenses", "mortar", "1000013"),
    ("defesas/defesa_aerea", "defenses", "air_defense", "1000012"),
    ("defesas/torre_do_mago", "defenses", "wizard_tower", "1000011"),
    ("defesas/dispersor_aereo", "defenses", "air_sweeper", "1000028"),
    ("defesas/tesla_oculta", "defenses", "hidden_tesla", "1000019"),
    ("defesas/torre_de_bombas", "defenses", "bomb_tower", "1000032"),
    ("defesas/xbesta", "defenses", "x_bow", "1000021"),
    ("defesas/torre_inferno", "defenses", "inferno_tower", "1000027"),
    ("defesas/artilharia_aguia", "defenses", "eagle_artillery", "1000031"),
    ("defesas/disseminador", "defenses", "scattershot", "1000067"),
    ("defesas/cabana_do_construtor", "defenses", "builders_hut", "1000015"),
    ("defesas/torre_de_feitico", "defenses", "spell_tower", "1000072"),
    ("defesas/monolito", "defenses", "monolith", "1000077"),
    ("defesas/firespitter", "defenses", "firespitter", "1000089"),
    ("defesas/torre_da_vingança", "defenses", "revenge_tower", "1000086"),
    ("defesas/torre_espinhosa", "defenses", "spiky_tower", "1000107"),
    # Defenses (merged)
    ("defesas_fundidas/torre_multi_arqueira", "defenses", "multi_archer_tower", "1000084"),
    ("defesas_fundidas/canhao_ricochete", "defenses", "ricochet_cannon", "1000085"),
    ("defesas_fundidas/torre_multi_engrenagem", "defenses", "multi_gear_tower", "1000079"),
    ("defesas_fundidas/merged_wizard", "defenses", "super_wizard_tower", "1000102"),
    ("defesas_fundidas/pirotecnica", "defenses", "firecracker_tower", "1000108"),
    # Resources
    ("recursos/mina_de_ouro", "resources", "gold_mine", "1000004"),
    ("recursos/coletor_de_elixir", "resources", "elixir_collector", "1000002"),
    ("recursos/broca_de_elixir_negro", "resources", "dark_elixir_drill", "1000023"),
    ("recursos/deposito_de_ouro", "resources", "gold_storage", "1000005"),
    ("recursos/deposito_de_elixir", "resources", "elixir_storage", "1000003"),
    ("recursos/deposito_de_elixir_negro", "resources", "dark_elixir_storage", "1000024"),
    # Army
    ("exercito/acampamento", "army", "army_camp", "1000000"),
    ("exercito/quartel", "army", "barracks", "1000006"),
    ("exercito/quartel_negro", "army", "dark_barracks", "1000026"),
    ("exercito/laboratório", "army", "laboratory", "1000007"),
    ("exercito/fabrica_de_feiticos", "army", "spell_factory", "1000020"),
    ("exercito/fabrica_de_feiticos_sombrios", "army", "dark_spell_factory", "1000029"),
    ("exercito/castelo_do_cla", "army", "clan_castle", "1000014"),
    ("exercito/salao_dos_herois", "army", "hero_hall", "1000071"),
    ("exercito/ferreiro", "army", "blacksmith", 11),
    ("exercito/oficina", "army", "workshop", "1000059"),
    ("exercito/casa_dos_animais", "army", "pet_house", "1000068"),
    ("exercito/quartel_das_equipes", "army", "squad_barracks", "1000106"),
    # Traps
    ("armadilhas/bombas", "traps", "bomb", "12000000"),
    ("armadilhas/armadilha_de_mola", "traps", "spring_trap", "12000001"),
    ("armadilhas/bomba_gigante", "traps", "giant_bomb", "12000002"),
    ("armadilhas/bomba_aerea", "traps", "air_bomb", "12000005"),
    ("armadilhas/mina_aerea_guiada", "traps", "seeking_air_mine", "12000006"),
    ("armadilhas/armadilha_de_esqueleto", "traps", "skeleton_trap", "12000008"),
    ("armadilhas/armadilha_de_tornado", "traps", "tornado_trap", "12000016"),
    ("armadilhas/giga_bomba", "traps", "giga_bomb", "12000020"),
    # Walls
    ("muros", "walls", "wall", "1000010"),
]

# ---------------------------------------------------------------------------
# 2. Exact file -> (target_category, target_slug) for single-sprite items
# ---------------------------------------------------------------------------
SINGLE_FILES: dict[str, tuple[str, str]] = {
    # Heroes (6)
    "herois/Barbarian_King_2.png": ("heroes", "barbarian_king"),
    "herois/Archer_Queen_3.png": ("heroes", "archer_queen"),
    "herois/Hero_Minion_Prince_01_NoShadow.png": ("heroes", "minion_prince"),
    "herois/Grand_Warden_2_grass.png": ("heroes", "grand_warden"),
    "herois/Royal_Champion_2.png": ("heroes", "royal_champion"),
    "herois/DragonDuke_f011_4k.png": ("heroes", "dragon_duke"),

    # Elixir Troops (19)
    "laboratorio/tropas_de_elixir/Icon_HV_Barbarian.png": ("laboratory", "barbarian"),
    "laboratorio/tropas_de_elixir/Icon_HV_Archer.png": ("laboratory", "archer"),
    "laboratorio/tropas_de_elixir/Icon_HV_Giant.png": ("laboratory", "giant"),
    "laboratorio/tropas_de_elixir/Icon_HV_Goblin.png": ("laboratory", "goblin"),
    "laboratorio/tropas_de_elixir/Icon_HV_Wall_Breaker.png": ("laboratory", "wall_breaker"),
    "laboratorio/tropas_de_elixir/Icon_HV_Balloon.png": ("laboratory", "balloon"),
    "laboratorio/tropas_de_elixir/Icon_HV_Wizard.png": ("laboratory", "wizard"),
    "laboratorio/tropas_de_elixir/Icon_HV_Healer.png": ("laboratory", "healer"),
    "laboratorio/tropas_de_elixir/Icon_HV_Dragon.png": ("laboratory", "dragon"),
    "laboratorio/tropas_de_elixir/Icon_HV_P.E.K.K.A.png": ("laboratory", "pekka"),
    "laboratorio/tropas_de_elixir/Icon_HV_Baby_Dragon.png": ("laboratory", "baby_dragon"),
    "laboratorio/tropas_de_elixir/Icon_HV_Miner.png": ("laboratory", "miner"),
    "laboratorio/tropas_de_elixir/Icon_HV_Electro_Dragon.png": ("laboratory", "electro_dragon"),
    "laboratorio/tropas_de_elixir/Icon_HV_Yeti.png": ("laboratory", "yeti"),
    "laboratorio/tropas_de_elixir/Icon_HV_Dragon_Rider.png": ("laboratory", "dragon_rider"),
    "laboratorio/tropas_de_elixir/Icon_HV_Electro_Titan.png": ("laboratory", "electro_titan"),
    "laboratorio/tropas_de_elixir/Icon_HV_Root_Rider.png": ("laboratory", "root_rider"),
    "laboratorio/tropas_de_elixir/Avatar_Thrower.webp": ("laboratory", "thrower"),
    "laboratorio/tropas_de_elixir/Meteor_Golem_info_2.webp": ("laboratory", "meteor_golem"),

    # Dark Troops (13)
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Minion.png": ("laboratory", "minion"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Hog_Rider.png": ("laboratory", "hog_rider"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Valkyrie.png": ("laboratory", "valkyrie"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Golem.png": ("laboratory", "golem"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Witch.png": ("laboratory", "witch"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Lava_Hound.png": ("laboratory", "lava_hound"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Bowler.png": ("laboratory", "bowler"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Ice_Golem.png": ("laboratory", "ice_golem"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Headhunter.png": ("laboratory", "headhunter"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Apprentice_Warden.png": ("laboratory", "apprentice_warden"),
    "laboratorio/tropas_de_elixir_negro/Avatar_Druid.webp": ("laboratory", "druid"),
    "laboratorio/tropas_de_elixir_negro/Icon_HV_Furnace.png": ("laboratory", "furnace"),
    "laboratorio/tropas_de_elixir_negro/Avatar_Ruin_Witch.webp": ("laboratory", "ruin_witch"),

    # Elixir Spells (11)
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Lightning_new.png": ("laboratory", "lightning_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Heal.png": ("laboratory", "healing_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Rage.png": ("laboratory", "rage_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Jump.png": ("laboratory", "jump_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Freeze_new.png": ("laboratory", "freeze_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Clone.png": ("laboratory", "clone_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Invisibility.png": ("laboratory", "invisibility_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Recall.png": ("laboratory", "recall_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_Revive.png": ("laboratory", "revive_spell"),
    "laboratorio/feitico_de_elixir/Icon_HV_Spell_totem.png": ("laboratory", "totem_spell"),
    "laboratorio/feitico_de_elixir/Heroic_Spell_HD.png": ("laboratory", "heroic_spell"),

    # Dark Spells (7)
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Poison.png": ("laboratory", "poison_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Earthquake.png": ("laboratory", "earthquake_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Haste.png": ("laboratory", "haste_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Skeleton.png": ("laboratory", "skeleton_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Bat.png": ("laboratory", "bat_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Overgrowth.png": ("laboratory", "overgrowth_spell"),
    "laboratorio/feiticos_sombrios/Icon_HV_Dark_Spell_Ice_block.png": ("laboratory", "ice_block_spell"),

    # Siege Machines (9)
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Wall_Wrecker.png": ("laboratory", "wall_wrecker"),
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Battle_Blimp.png": ("laboratory", "battle_blimp"),
    "laboratorio/maquinas_de_cerco/Stone_Slammer_info_1.webp": ("laboratory", "stone_slammer"),
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Siege_Barracks.png": ("laboratory", "siege_barracks"),
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Log_Launcher.png": ("laboratory", "log_launcher"),
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Flame_Flinger.png": ("laboratory", "flame_flinger"),
    "laboratorio/maquinas_de_cerco/Icon_HV_Siege_Machine_Battle_Drill.png": ("laboratory", "battle_drill"),
    "laboratorio/maquinas_de_cerco/Avatar_Troop_Launcher.webp": ("laboratory", "troop_launcher"),
    "laboratorio/maquinas_de_cerco/images.jpg": ("laboratory", "sky_wagon"),

    # Squads (12)
    "laboratorio/squads/icon_barcher_squad.png": ("laboratory", "barch_squad"),
    "laboratorio/squads/icon_giant_wizard_squad.png": ("laboratory", "giant_wizard_squad"),
    "laboratorio/squads/icon_wall_breaker_squad.png": ("laboratory", "wall_breaker_squad"),
    "laboratorio/squads/icon_minion_squad.png": ("laboratory", "minion_squad"),
    "laboratorio/squads/icon_balloon_squad.png": ("laboratory", "balloon_squad"),
    "laboratorio/squads/icon_golem_witch_squad.png": ("laboratory", "golem_witch_squad"),
    "laboratorio/squads/icon_hog_rider_squad.png": ("laboratory", "hog_rider_squad"),
    "laboratorio/squads/icon_miner_squad.png": ("laboratory", "miner_squad"),
    "laboratorio/squads/icon_healer_squad.png": ("laboratory", "healer_squad"),
    "laboratorio/squads/icon_pekka_etitan_squad.png": ("laboratory", "pekka_titan_squad"),
    "laboratorio/squads/icon_dragon_squad.png": ("laboratory", "dragons_squad"),
    "laboratorio/squads/icon_baby_dragon_squad.png": ("laboratory", "baby_dragon_squad"),

    # Pets (12)
    "pets/Icon_HV_Hero_Pets_LASSI.png": ("pets", "lassi"),
    "pets/Icon_HV_Hero_Pets_Mighty_Yak.png": ("pets", "mighty_yak"),
    "pets/Icon_HV_Hero_Pets_Electro_Owl.png": ("pets", "electro_owl"),
    "pets/Icon_HV_Hero_Pets_Unicorn.png": ("pets", "unicorn"),
    "pets/Icon_HV_Hero_Pets_Frosty.png": ("pets", "frosty"),
    "pets/Icon_HV_Hero_Pets_Diggy.png": ("pets", "diggy"),
    "pets/Icon_HV_Hero_Pets_Poison_Lizard.png": ("pets", "poison_lizard"),
    "pets/Icon_HV_Hero_Pets_Phoenix.png": ("pets", "phoenix"),
    "pets/Icon_HV_Hero_Pets_Spirit_Fox.png": ("pets", "spirit_fox"),
    "pets/Avatar_Angry_Jelly.webp": ("pets", "angry_jelly"),
    "pets/Icon_HV_Hero_Pets_Sneezy.png": ("pets", "sneezy"),
    "pets/thawne-gaming-new-pet-greedy-raven-png-image-v0-qbfzvsd9unkg1.webp": ("pets", "greedy_raven"),

    # Hero Equipment — Barbarian King (9)
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_Barbarian_Puppet.png": ("equipment", "barbarian_puppet"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_Rage_Vial.png": ("equipment", "rage_vial"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_Earthquake_Boots.png": ("equipment", "earthquake_boots"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_Vampstache.png": ("equipment", "vampstache"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BQ_Giant_Gauntlet.png": ("equipment", "giant_gauntlet"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_Spiky_Ball.png": ("equipment", "spiky_ball"),
    "habilidades_herois/rei_barbaro/Hero_Equipment_BK_SnakeBracelet.png": ("equipment", "snake_bracelet"),
    "habilidades_herois/rei_barbaro/HeroGear_BK_StickFireHorse.png": ("equipment", "stick_horse"),
    "habilidades_herois/rei_barbaro/Hero_Equipement_BK_blizzard_Axe.png": ("equipment", "blizzard_axe"),

    # Hero Equipment — Archer Queen (8)
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Archer_Puppet.png": ("equipment", "archer_puppet"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Invisibility_Vial.png": ("equipment", "invisibility_vial"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Giant_Arrow.png": ("equipment", "giant_arrow"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Healer_Puppet.png": ("equipment", "healer_puppet"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Frozen_Arrow.png": ("equipment", "frozen_arrow"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_Magic_Mirror.png": ("equipment", "magic_mirror"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_WWEActionFigure.png": ("equipment", "action_figure"),
    "habilidades_herois/rainha_arqueira/Hero_Equipment_AQ_MonolithArrow.png": ("equipment", "monolith_arrow"),

    # Hero Equipment — Minion Prince (7)
    "habilidades_herois/principe_servo/Hero_Equipment_MP_Henchman.png": ("equipment", "henchmen_puppet"),
    "habilidades_herois/principe_servo/Hero_Equipment_MP_DarkOrb.png": ("equipment", "dark_orb"),
    "habilidades_herois/principe_servo/HeroEquipment_MP_IronPants.png": ("equipment", "metal_pants"),
    "habilidades_herois/principe_servo/Hero_Equipment_MP_PowerPump.png": ("equipment", "noble_iron"),
    "habilidades_herois/principe_servo/HeroGear_MP_DarkCrown_2k.png": ("equipment", "dark_crown"),
    "habilidades_herois/principe_servo/HeroGear_MP_MeteoriteSceptre.png": ("equipment", "meteor_staff"),
    "habilidades_herois/principe_servo/Hero_Equipement_portal_pendant.png": ("equipment", "portal_pendant"),

    # Hero Equipment — Grand Warden (7)
    "habilidades_herois/grande_guardiao/Hero_Equipment_GW_Eternal_Tome.png": ("equipment", "eternal_tome"),
    "habilidades_herois/grande_guardiao/Hero_Equipment_GW_Life_Gem.png": ("equipment", "life_gem"),
    "habilidades_herois/grande_guardiao/Hero_Equipment_GW_Rage_Gem.png": ("equipment", "rage_gem"),
    "habilidades_herois/grande_guardiao/Hero_Equipment_GW_Healing_Tome.png": ("equipment", "healing_tome"),
    "habilidades_herois/grande_guardiao/Hero_Equipment_GW_Fireball.png": ("equipment", "fireball"),
    "habilidades_herois/grande_guardiao/icon_gear_GW_LavaloonPuppet.png": ("equipment", "lavaloon_puppet"),
    "habilidades_herois/grande_guardiao/HeroGear_GW_Olympic_Torch_hh0000.png": ("equipment", "heroic_torch"),

    # Hero Equipment — Royal Champion (7)
    "habilidades_herois/campea_real/Hero_Equipment_RC_Seeking_Shield.png": ("equipment", "seeking_shield"),
    "habilidades_herois/campea_real/Hero_Equipment_RC_Royal_Gem.png": ("equipment", "royal_gem"),
    "habilidades_herois/campea_real/Hero_Equipment_RC_Hog_Rider_Doll.png": ("equipment", "hog_rider_puppet"),
    "habilidades_herois/campea_real/Hero_Equipment_RC_Haste_Vial.png": ("equipment", "haste_vial"),
    "habilidades_herois/campea_real/HeroGear_RoyalChampion_RocketSpear_Equipment_03.png": ("equipment", "rocket_spear"),
    "habilidades_herois/campea_real/Hero_Equipment_RC_ElectroBoots.png": ("equipment", "electro_boots"),
    "habilidades_herois/campea_real/Hero_Equipment_rc_frost_flake.png": ("equipment", "frost_flake"),

    # Hero Equipment — Dragon Duke (6)
    "habilidades_herois/duque_dragao/HG_DD_Fire Heart.png": ("equipment", "fire_heart"),
    "habilidades_herois/duque_dragao/HG_DD_StunBlast.png": ("equipment", "stun_blaster"),
    "habilidades_herois/duque_dragao/HG_DD_Flame Blower.png": ("equipment", "flame_blower"),
    "habilidades_herois/duque_dragao/Hero_Equipement_DD_Electro_Fangs.png": ("equipment", "electro_fangs"),
    "habilidades_herois/duque_dragao/HG_DD_Rocket_BackPack.png": ("equipment", "rocket_backpack"),
    "habilidades_herois/duque_dragao/Hero_Equipment_DD_reverse_card.png": ("equipment", "revenge_deck"),
}


def parse_levels(filename: str) -> list[int]:
    base = re.sub(r"\.(png|webp|jpe?g)$", "", filename, flags=re.IGNORECASE).strip()

    # TH17_HV_03, TH18_..., TH19_...
    m = re.match(r"^TH(\d+)", base, flags=re.IGNORECASE)
    if m:
        return [int(m.group(1))]

    # Multi-level chains with '&' like level_1&2, level_7.&8, level_5&6&7&8
    m = re.search(r"(?:level|lvl)[_\s.]*0*(\d+(?:\.?&0*\d+)+)", base, flags=re.IGNORECASE)
    if m:
        nums = [int(re.sub(r"\D", "", part)) for part in m.group(1).split("&")]
        if len(nums) == 2 and nums[1] > nums[0]:
            return list(range(nums[0], nums[1] + 1))
        return nums

    # Standard level_X / lvlX
    m = re.search(r"(?:level|lvl)[_\s.-]*0*(\d+)", base, flags=re.IGNORECASE)
    if m:
        return [int(m.group(1))]

    # Trailing numbers like Monolith5, mortar18, inferno10, Dark_Barracks13, dark-elixir-barrack-11
    m = re.search(r"(\d+)$", base)
    if m:
        return [int(m.group(1))]

    raise ValueError(f"Could not parse level(s) from filename: {filename}")


def remove_white_background_floodfill(img: Image.Image) -> Image.Image:
    """
    Removes exterior white background from opaque JPEGs using edge-seeded BFS flood-fill,
    plus gentle 1px fringe softening for clean dark-mode edges.
    """
    rgba = img.convert("RGBA")
    w, h = rgba.size
    pixels = rgba.load()

    def is_bg_white(r: int, g: int, b: int) -> bool:
        return r >= 232 and g >= 232 and b >= 232 and (max(r, g, b) - min(r, g, b)) <= 22

    visited = bytearray(w * h)
    removed = bytearray(w * h)
    q: deque[tuple[int, int]] = deque()

    # Seed from all 4 image edges
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = pixels[x, y]
            if is_bg_white(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            r, g, b, _ = pixels[x, y]
            if is_bg_white(r, g, b):
                idx = y * w + x
                if not visited[idx]:
                    visited[idx] = 1
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        cidx = cy * w + cx
        removed[cidx] = 1
        pixels[cx, cy] = (255, 255, 255, 0)
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h:
                nidx = ny * w + nx
                if not visited[nidx]:
                    r, g, b, _ = pixels[nx, ny]
                    if is_bg_white(r, g, b):
                        visited[nidx] = 1
                        q.append((nx, ny))

    # Soften 1-pixel light anti-aliased fringe touching removed background
    for y in range(h):
        for x in range(w):
            idx = y * w + x
            if removed[idx]:
                continue
            touches_bg = False
            for nx, ny in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                if 0 <= nx < w and 0 <= ny < h and removed[ny * w + nx]:
                    touches_bg = True
                    break
            if touches_bg:
                r, g, b, a = pixels[x, y]
                lum = (r + g + b) / 3.0
                if lum >= 210 and (max(r, g, b) - min(r, g, b)) <= 35:
                    # Fade out near-white halo proportionally
                    new_a = max(0, min(255, int(a * (255 - lum) / 45.0)))
                    pixels[x, y] = (r, g, b, new_a)

    return rgba


def optimize_sprite(src_path: Path) -> Image.Image:
    with Image.open(src_path) as raw:
        has_alpha = raw.mode in ("RGBA", "LA") or (
            raw.mode == "P" and "transparency" in raw.info
        )
        if not has_alpha:
            img = remove_white_background_floodfill(raw)
        else:
            img = raw.convert("RGBA")

    # Trim excessive transparent padding (keep pixels with alpha > 10)
    alpha = img.getchannel("A")
    mask = alpha.point(lambda a: 255 if a > 10 else 0)
    bbox = mask.getbbox()
    if bbox:
        cropped = img.crop(bbox)
        cw, ch = cropped.size
        pad = max(2, int(round(max(cw, ch) * 0.04)))
        canvas = Image.new("RGBA", (cw + pad * 2, ch + pad * 2), (0, 0, 0, 0))
        canvas.paste(cropped, (pad, pad))
        img = canvas

    # Downscale only (never upscale small images)
    w, h = img.size
    if max(w, h) > MAX_DIM:
        scale = MAX_DIM / float(max(w, h))
        new_size = (max(1, int(round(w * scale))), max(1, int(round(h * scale))))
        img = img.resize(new_size, Image.Resampling.LANCZOS)

    return img


def main() -> int:
    if not SRC_DIR.exists():
        print(f"ERROR: Source directory not found: {SRC_DIR}", file=sys.stderr)
        return 1

    official = json.loads(OFFICIAL_GAME_DATA.read_text(encoding="utf-8"))
    all_source_files = {
        p.relative_to(SRC_DIR).as_posix()
        for p in SRC_DIR.rglob("*")
        if p.is_file()
    }
    consumed_sources: set[str] = set()

    total_src_bytes = 0
    total_out_bytes = 0
    written_files = 0
    jpg_cleaned = 0

    # 1. Process leveled folders
    for rel_folder, target_cat, target_slug, max_spec in LEVELED_FOLDERS:
        max_lvl = max_spec if isinstance(max_spec, int) else len(official[max_spec]["levels"])
        src_folder = SRC_DIR / rel_folder
        if not src_folder.exists():
            print(f"ERROR: Missing source folder: {rel_folder}", file=sys.stderr)
            return 1

        out_folder = OUT_DIR / target_cat / target_slug if target_slug else OUT_DIR / target_cat
        out_folder.mkdir(parents=True, exist_ok=True)

        covered: set[int] = set()
        for file_path in sorted(p for p in src_folder.iterdir() if p.is_file()):
            rel_file = file_path.relative_to(SRC_DIR).as_posix()
            consumed_sources.add(rel_file)
            total_src_bytes += file_path.stat().st_size

            lvls = parse_levels(file_path.name)
            if file_path.suffix.lower() in (".jpg", ".jpeg"):
                jpg_cleaned += 1
            optimized = optimize_sprite(file_path)

            for lvl in lvls:
                if lvl < 1 or lvl > max_lvl:
                    print(
                        f"ERROR: Out-of-range level {lvl} (max {max_lvl}) in {rel_file}",
                        file=sys.stderr,
                    )
                    return 1
                if lvl in covered:
                    print(f"ERROR: Duplicate level {lvl} in {rel_folder}", file=sys.stderr)
                    return 1
                covered.add(lvl)
                dest = out_folder / f"lvl_{lvl}.webp"
                optimized.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
                total_out_bytes += dest.stat().st_size
                written_files += 1

        missing = [i for i in range(1, max_lvl + 1) if i not in covered]
        if missing:
            print(
                f"ERROR: Missing levels {missing} for {rel_folder} -> {target_cat}/{target_slug}",
                file=sys.stderr,
            )
            return 1

    # 2. Process single-sprite files
    for rel_file, (target_cat, target_slug) in SINGLE_FILES.items():
        src_path = SRC_DIR / rel_file
        if not src_path.exists():
            print(f"ERROR: Missing mapped source file: {rel_file}", file=sys.stderr)
            return 1
        consumed_sources.add(rel_file)
        total_src_bytes += src_path.stat().st_size

        if src_path.suffix.lower() in (".jpg", ".jpeg"):
            jpg_cleaned += 1

        out_folder = OUT_DIR / target_cat / target_slug
        out_folder.mkdir(parents=True, exist_ok=True)
        dest = out_folder / "default.webp"

        optimized = optimize_sprite(src_path)
        optimized.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
        total_out_bytes += dest.stat().st_size
        written_files += 1

    # 3. Verify zero unmapped files
    unmapped = sorted(all_source_files - consumed_sources)
    if unmapped:
        print(f"ERROR: {len(unmapped)} unmapped files in vila_principal/:", file=sys.stderr)
        for u in unmapped:
            print(f"  - {u}", file=sys.stderr)
        return 1

    src_mb = total_src_bytes / (1024 * 1024)
    out_mb = total_out_bytes / (1024 * 1024)
    ratio = (1 - (total_out_bytes / total_src_bytes)) * 100 if total_src_bytes else 0

    print("=== HOME VILLAGE ASSETS IMPORT COMPLETE ===")
    print(f"Source files processed : {len(consumed_sources)}")
    print(f"WebP sprites written   : {written_files}")
    print(f"JPEGs bg-removed       : {jpg_cleaned}")
    print(f"Original total size    : {src_mb:.2f} MB")
    print(f"Optimized total size   : {out_mb:.2f} MB ({ratio:.1f}% smaller!)")
    print(f"Output directory       : {OUT_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
