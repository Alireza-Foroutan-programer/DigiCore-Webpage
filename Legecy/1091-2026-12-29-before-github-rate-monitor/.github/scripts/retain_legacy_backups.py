#!/usr/bin/env python3
"""Keep only the ten newest numbered Legecy snapshots after Drive backup succeeds."""
from pathlib import Path
import re
import shutil
import sys

ROOT = Path("Legecy")
LIMIT = 10
PATTERN = re.compile(r"^(\d{4})-(\d{4})-(\d{2})-(\d{2})-(.+)$")


def main():
    if not ROOT.is_dir():
        raise SystemExit("Legecy directory does not exist")
    backups = []
    for path in ROOT.iterdir():
        if path.is_dir():
            match = PATTERN.match(path.name)
            if match:
                backups.append((int(match.group(1)), path))
    backups.sort(key=lambda item: item[0], reverse=True)
    keep, remove = backups[:LIMIT], backups[LIMIT:]
    for _, path in remove:
        shutil.rmtree(path)
    print(f"Retained {len(keep)} snapshots; deleted {len(remove)} older snapshots.")
    for _, path in remove:
        print(f"Deleted: {path.name}")
    for _, path in keep:
        print(f"Kept: {path.name}")


if __name__ == "__main__":
    main()
