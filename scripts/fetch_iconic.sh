#!/usr/bin/env bash
# Re-download the iconic SpaceX clips used by MuskTeaserV3 (not committed: SpaceX copyright).
# Needs yt-dlp (brew install yt-dlp). Run from the project root.
set -euo pipefail
D=public/musk/iconic
mkdir -p "$D"
yt-dlp -f 136 -o "$D/flight3_spacex_720p.%(ext)s"  "https://www.youtube.com/watch?v=v0w9p3U8860"   # Falcon 1 Flight 3 Launch Video
yt-dlp -f 137 -o "$D/flight4_spacex_1080p.%(ext)s" "https://www.youtube.com/watch?v=mq2hymWPN1I"   # Falcon 1, Flight 4
