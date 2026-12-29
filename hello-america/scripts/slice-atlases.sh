#!/usr/bin/env bash
# Repeatable asset export. Requires ImageMagick 7. Not needed to run/build the app.
set -euo pipefail
cd "$(dirname "$0")/.."
base=public/assets
slice() {
  local file="$1" cols="$2" rows="$3"; shift 3
  local w h i=0 slot dir name c r x y nx ny
  read -r w h < <(magick identify -format '%w %h\n' "$file")
  for slot in "$@"; do
    dir="${slot%/*}"; name="${slot##*/}"
    c=$((i%cols)); r=$((i/cols)); x=$((c*w/cols)); y=$((r*h/rows)); nx=$(((c+1)*w/cols)); ny=$(((r+1)*h/rows))
    mkdir -p "$base/$dir"
    magick "$file" -crop "$((nx-x))x$((ny-y))+$x+$y" +repage "$base/$dir/$name.png"
    i=$((i+1))
  done
}
slice "$base/atlases/icon-sheet.png" 5 4 icons/compass icons/home icons/map icons/hardhat icons/books icons/grocery icons/chat icons/backpack icons/seedling icons/bus icons/bank icons/passport icons/trail icons/garden icons/sunrise icons/moon icons/signpost icons/undecided icons/flag icons/coins
slice "$base/atlases/character-sheet.png" 3 2 characters/may-map characters/may-wave characters/may-reading characters/may-thinking characters/may-avatar characters/may-celebrate
slice "$base/atlases/scene-sheet.png" 2 2 scenes/explorer-hero scenes/reading-room scenes/manufacturing scenes/river-town
slice "$base/atlases/state-city-sheet.png" 5 2 states/tx states/nc states/sc states/ga states/ca states/tn cities/houston cities/dallas-fort-worth cities/austin cities/san-antonio
# Small illustrated badges exactly as they appeared in the original concepts.
cp "$base/icons/gears-reference.png" "$base/icons/gears.png"
cp "$base/icons/calendar-reference.png" "$base/icons/calendar.png"
cp "$base/icons/id-badge-reference.png" "$base/icons/id.png"
cp "$base/icons/mentor-discussion-reference.png" "$base/icons/discussion.png"
