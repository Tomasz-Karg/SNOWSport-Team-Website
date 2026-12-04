"""Check the 100-character limit in hand-maintained website text files."""

from pathlib import Path
import sys


ROOT = Path(__file__).resolve().parents[1]
LIMIT = 100
TEXT_SUFFIXES = {".html", ".css", ".js", ".md", ".txt", ".py", ".json", ".yml", ".yaml"}
TEXT_NAMES = {".editorconfig", ".gitignore"}
SKIP_DIRS = {".git", "Prototype Pictures", "docs", "node_modules"}


def source_files():
    for path in ROOT.rglob("*"):
        if not path.is_file() or any(part in SKIP_DIRS for part in path.parts):
            continue
        if path.suffix in TEXT_SUFFIXES or path.name in TEXT_NAMES:
            yield path


def main():
    violations = 0
    for path in sorted(source_files()):
        for number, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
            length = len(line)
            if length > LIMIT:
                print(f"{path.relative_to(ROOT)}:{number}: {length} Zeichen (maximal {LIMIT})")
                violations += 1
    if violations:
        print(f"{violations} zu lange Zeilen gefunden.")
        return 1
    print(f"Alle geprueften Quelltextzeilen haben hoechstens {LIMIT} Zeichen.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
