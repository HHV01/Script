"""Sort downloaded Flow images into scene order.

Usage:
    python tools/sort_downloaded.py <folder> <start_scene> [--dry-run] [--reverse] [--copy]

Example:
    python tools/sort_downloaded.py "C:/Users/.../Downloads/batch1" 1

The folder should contain ONLY the images from one batch. Files are sorted by
creation time and renamed to canh-XXX.jpg, where XXX is the scene number.

IMPORTANT for reliable sorting:
- Generate scenes in order (1, 2, 3, ...) and download each image immediately
  after generating it, waiting at least 2 seconds between downloads.
- If you download from Flow's gallery (newest first), use --reverse.
- If timestamps are identical, files are sorted by size as a tiebreaker (not perfect).
- Safest: rename each file manually as you download (e.g. A01.jpg, A02.jpg).

If you downloaded a batch of 10 scenes starting at scene 5, run:
    python tools/sort_downloaded.py "path/to/batch" 5
"""
import argparse
import shutil
import sys
from pathlib import Path

IMAGE_EXTS = {'.jpg', '.jpeg', '.png', '.webp', '.bmp'}


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('folder', help='Folder containing downloaded images')
    ap.add_argument('start_scene', type=int, help='Scene number of the first image in this batch')
    ap.add_argument('--dry-run', action='store_true', help='Show what would happen without renaming')
    ap.add_argument('--reverse', action='store_true', help='Sort newest-first (gallery top-to-bottom)')
    ap.add_argument('--copy', action='store_true', help='Copy instead of rename (keep originals)')
    args = ap.parse_args()

    folder = Path(args.folder)
    if not folder.is_dir():
        raise SystemExit(f'Folder not found: {folder}')

    files = [f for f in folder.iterdir() if f.is_file() and f.suffix.lower() in IMAGE_EXTS]
    if not files:
        raise SystemExit(f'No image files found in {folder}')

    files.sort(key=lambda f: (f.stat().st_ctime, f.stat().st_size), reverse=args.reverse)

    ctimes = [f.stat().st_ctime for f in files]
    if len(set(ctimes)) < len(files):
        print('WARNING: some files have identical creation times. Sorting may be inaccurate.')
        print('         Rename files manually or re-download with delays between each.')

    print(f'Found {len(files)} images, starting at scene {args.start_scene}')
    for i, f in enumerate(files):
        scene_num = args.start_scene + i
        new_name = f'canh-{scene_num:03d}.jpg'
        print(f'  {f.name} (ctime={f.stat().st_ctime:.0f}, size={f.stat().st_size}) -> {new_name}')
        if args.dry_run:
            continue
        new_path = folder / new_name
        if args.copy:
            shutil.copy2(f, new_path)
        else:
            f.rename(new_path)

    if not args.dry_run:
        print(f'\nDone. {len(files)} files renamed. Next batch starts at scene {args.start_scene + len(files)}.')


if __name__ == '__main__':
    main()
