#!/usr/bin/env bash
# Renders the given frames as stills and tiles them into one contact sheet for review.
set -e
cd "$(dirname "$0")/.."
mkdir -p out/check
for f in "$@"; do
  npx remotion still src/index.ts PortfolioReel "out/check/f$(printf %03d "$f").jpg" --frame "$f" --image-format jpeg --overwrite --log error
done
