#!/usr/bin/env python3
"""
Converts, optimizes, trims transparent margins, and organizes all Builder Base images
from ./base_do_construtor/ into ./codigo/frontend/public/assets/builder_base/
as lightweight WebP sprites.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "base_do_construtor"
OUT_DIR = ROOT / "codigo" / "frontend" / "public" / "assets" / "builder_base"
OFFICIAL_GAME_DATA = ROOT / "codigo" / "frontend" / "src" / "data" / "officialGameData.json"

MAX_DIM = 256
WEBP_QUALITY = 86

# ---------------------------------------------------------------------------
# 1. Folder -> (target_category, target_slug, entity_id_or_max, allow_level_0)
# ---------------------------------------------------------------------------
LEVELED_FOLDERS: list[tuple[str, str, str, int | str, bool]] = [
    ("casa_do_construtor", "builder_hall", "", 10, False),
    # Defenses (14)
    ("defesas/canhao", "defenses", "cannon", "1000044", False),
    ("defesas/torre_arqueira", "defenses", "archer_tower", "1000048", False),
    ("defesas/canhao_duplo", "defenses", "double_cannon", "1000041", False),
    ("defesas/tesla_oculta", "defenses", "hidden_tesla", "1000043", False),
    ("defesas/foguetinhos", "defenses", "firecrackers", "1000050", False),
    ("defesas/esmagador", "defenses", "crusher", "1000055", False),
    ("defesas/posto_de_guarda", "defenses", "guard_post", "1000051", False),
    ("defesas/bomba_aerea", "defenses", "air_bombs", "1000054", False),
    ("defesas/multi_morteiro", "defenses", "multi_mortar", "1000045", False),
    ("defesas/assador", "defenses", "roaster", "1000056", False),
    ("defesas/canhao_gigante", "defenses", "giant_cannon", "1000057", False),
    ("defesas/mega_tesla", "defenses", "mega_tesla", "1000052", False),
    ("defesas/lanca_lava", "defenses", "lava_launcher", "1000063", False),
    ("defesas/xbesta", "defenses", "x_bow", "1000081", False),
    # Resources & Special (8)
    ("recursos/mina_de_ouro", "resources", "gold_mine", "1000037", False),
    ("recursos/coletor_de_elixir", "resources", "elixir_collector", "1000035", False),
    ("recursos/deposito_de_ouro", "resources", "gold_storage", "1000038", False),
    ("recursos/deposito_de_elixir", "resources", "elixir_storage", "1000036", False),
    ("recursos/mina_de_gemas", "resources", "gem_mine", "1000058", True),
    ("recursos/torre_do_relogio", "resources", "clock_tower", "1000039", True),
    ("recursos/otto", "resources", "otto_outpost", "1000078", False),
    ("recursos/bob", "resources", "bob_control", "1000065", False),
    # Army (5)
    ("exercito/quartel", "army", "builder_barracks", "1000040", False),
    ("exercito/laboratorio", "army", "star_laboratory", "1000046", False),
    ("exercito/acampamento", "army", "army_camp", "1000042", False),
    ("exercito/acampamento_de_reforco", "army", "reinforcement_camp", "1000049", False),
    ("exercito/cabana_de_cura", "army", "healing_hut", "1000082", False),
    # Traps (2 dedicated folders; Spring Trap & Push Trap are handled below)
    ("armadilhas/mina", "traps", "mine", "12000013", False),
    ("armadilhas/mega_mina", "traps", "mega_mine", "12000014", False),
    # Walls (1)
    ("muros", "walls", "wall", "1000033", False),
]

# Single-sprite files (Heroes + Star Laboratory Troops)
SINGLE_FILES: dict[str, tuple[str, str]] = {
    # Heroes (2)
    "herois/Icon_BB_Hero_Battle_Machine.png": ("heroes", "battle_machine"),
    "herois/Icon_BB_Hero_Battle_Copter.png": ("heroes", "battle_copter"),
    # Star Laboratory Troops (12)
    "laboratorio/Icon_BB_Raged_Barbarian.png": ("laboratory", "raged_barbarian"),
    "laboratorio/Icon_BB_Sneaky_Archer.png": ("laboratory", "sneaky_archer"),
    "laboratorio/Icon_BB_Boxer_Giant.png": ("laboratory", "boxer_giant"),
    "laboratorio/Icon_BB_Beta_Minion.png": ("laboratory", "beta_minion"),
    "laboratorio/Icon_BB_Bomber.png": ("laboratory", "bomber"),
    "laboratorio/Icon_BB_Baby_Dragon.png": ("laboratory", "baby_dragon"),
    "laboratorio/Icon_BB_Cannon_Cart.png": ("laboratory", "cannon_cart"),
    "laboratorio/Icon_BB_Night_Witch.png": ("laboratory", "night_witch"),
    "laboratorio/Icon_BB_Drop_Ship.png": ("laboratory", "drop_ship"),
    "laboratorio/Icon_BB_Power_P.E.K.K.A.png": ("laboratory", "power_pekka"),
    "laboratorio/Icon_BB_Hog_Glider.png": ("laboratory", "hog_glider"),
    "laboratorio/Icon_BB_Electrofire_Wizard.png": ("laboratory", "electrofire_wizard"),
}


def parse_levels(filename: str, single_level_fallback: bool = False) -> list[int]:
    base = re.sub(r"\.(png|webp|jpe?g)$", "", filename, flags=re.IGNORECASE).strip()

    if re.search(r"broken", base, flags=re.IGNORECASE):
        return [0]

    # Ranges like level_1&2, level_2&3, level_4&5, level_7&8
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

    # Clock tower style: Building_BB_Clock_Tower_ 1, Building_BB_Clock_Tower_10
    m = re.search(r"[_\s]0*(\d+)$", base)
    if m:
        return [int(m.group(1))]

    if single_level_fallback:
        return [1]

    raise ValueError(f"Could not parse level(s) from filename: {filename}")


def optimize_sprite(src_path: Path) -> Image.Image:
    with Image.open(src_path) as raw:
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

    # Downscale only (never upscale small sprites)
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

    def process_file_list(
        files: list[Path],
        target_cat: str,
        target_slug: str,
        max_lvl: int,
        allow_level_0: bool,
    ) -> None:
        nonlocal total_src_bytes, total_out_bytes, written_files
        out_folder = OUT_DIR / target_cat / target_slug if target_slug else OUT_DIR / target_cat
        out_folder.mkdir(parents=True, exist_ok=True)
        covered: set[int] = set()

        for file_path in sorted(files):
            rel_file = file_path.relative_to(SRC_DIR).as_posix()
            consumed_sources.add(rel_file)
            total_src_bytes += file_path.stat().st_size

            lvls = parse_levels(file_path.name, single_level_fallback=(max_lvl == 1))
            optimized = optimize_sprite(file_path)

            for lvl in lvls:
                min_allowed = 0 if allow_level_0 else 1
                if lvl < min_allowed or lvl > max_lvl:
                    raise ValueError(
                        f"Out-of-range level {lvl} (allowed {min_allowed}..{max_lvl}) in {rel_file}"
                    )
                if lvl in covered:
                    raise ValueError(f"Duplicate level {lvl} for {target_cat}/{target_slug}")
                covered.add(lvl)
                dest = out_folder / f"lvl_{lvl}.webp"
                optimized.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
                total_out_bytes += dest.stat().st_size
                written_files += 1

        missing = [i for i in range(1, max_lvl + 1) if i not in covered]
        if allow_level_0 and 0 not in covered:
            missing = [0] + missing
        if missing:
            raise ValueError(f"Missing levels {missing} for {target_cat}/{target_slug}")

    # 1. Standard leveled folders
    for rel_folder, target_cat, target_slug, max_spec, allow_lvl0 in LEVELED_FOLDERS:
        max_lvl = max_spec if isinstance(max_spec, int) else len(official[max_spec]["levels"])
        src_folder = SRC_DIR / rel_folder
        if not src_folder.exists():
            print(f"ERROR: Missing source folder: {rel_folder}", file=sys.stderr)
            return 1
        files = [p for p in src_folder.iterdir() if p.is_file()]
        process_file_list(files, target_cat, target_slug, max_lvl, allow_lvl0)

    # 2. Combined Spring Trap + Push Trap folder (armadilhas/armadilha_de_mola)
    mola_dir = SRC_DIR / "armadilhas" / "armadilha_de_mola"
    spring_files = [p for p in mola_dir.iterdir() if p.is_file() and "Spring_Trap" in p.name]
    push_files = [p for p in mola_dir.iterdir() if p.is_file() and "Push_Trap" in p.name]
    process_file_list(
        spring_files, "traps", "spring_trap", len(official["12000010"]["levels"]), False
    )
    process_file_list(
        push_files, "traps", "push_trap", len(official["12000011"]["levels"]), False
    )

    # 3. Single-sprite files (Heroes + Star Lab Troops)
    for rel_file, (target_cat, target_slug) in SINGLE_FILES.items():
        src_path = SRC_DIR / rel_file
        if not src_path.exists():
            print(f"ERROR: Missing mapped source file: {rel_file}", file=sys.stderr)
            return 1
        consumed_sources.add(rel_file)
        total_src_bytes += src_path.stat().st_size

        out_folder = OUT_DIR / target_cat / target_slug
        out_folder.mkdir(parents=True, exist_ok=True)
        dest = out_folder / "default.webp"

        optimized = optimize_sprite(src_path)
        optimized.save(dest, format="WEBP", quality=WEBP_QUALITY, method=6)
        total_out_bytes += dest.stat().st_size
        written_files += 1

    # 4. Verify zero unmapped files
    unmapped = sorted(all_source_files - consumed_sources)
    if unmapped:
        print(f"ERROR: {len(unmapped)} unmapped files in base_do_construtor/:", file=sys.stderr)
        for u in unmapped:
            print(f"  - {u}", file=sys.stderr)
        return 1

    src_mb = total_src_bytes / (1024 * 1024)
    out_mb = total_out_bytes / (1024 * 1024)
    ratio = (1 - (total_out_bytes / total_src_bytes)) * 100 if total_src_bytes else 0

    print("=== BUILDER BASE ASSETS IMPORT COMPLETE ===")
    print(f"Source files processed : {len(consumed_sources)}")
    print(f"WebP sprites written   : {written_files}")
    print(f"Original total size    : {src_mb:.2f} MB")
    print(f"Optimized total size   : {out_mb:.2f} MB ({ratio:.1f}% smaller!)")
    print(f"Output directory       : {OUT_DIR}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
