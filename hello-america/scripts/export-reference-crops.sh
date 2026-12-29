#!/bin/bash
set -eu
cd "$(dirname "$0")/../public/assets"
crop(){ magick "originals/$1-screen.png" -crop "$2" +repage "$3.png"; }
# Exact rectangular artwork exports from owner-supplied/generated reference screenshots.
crop state-explorer 229x84+21+13 brand/wordmark-dark
crop home 240x83+15+14 brand/wordmark-light
crop resource-reader 226x91+19+12 brand/wordmark-reader
crop mentor 330x80+25+4 brand/wordmark-mentor
crop home 56x56+1329+8 characters/may-avatar-reference
crop state-explorer 270x477+0+581 decorations/sidebar-explorer-reference
crop resource-reader 263x377+0+681 decorations/sidebar-reader-reference
crop home 265x251+0+807 decorations/sidebar-garden-reference
crop home 263x96+0+105 decorations/brand-mountains-reference
crop mentor 257x185+0+807 decorations/sidebar-mentor-reference
crop state-explorer 716x216+771+75 scenes/explorer-hero-reference
crop state-explorer 548x144+916+435 scenes/texas-banner-reference
crop state-explorer 593x376+290+318 scenes/us-map-reference
crop home 918x594+268+212 scenes/town-reference
crop resource-reader 710x349+298+294 scenes/manufacturing-reference
crop resource-reader 440x254+1035+151 scenes/companion-reader-reference
crop home 278x244+1194+361 scenes/companion-waving-reference
# State and city illustrations deliberately exclude baked-in captions.
crop state-explorer 184x104+299+702 states/tx-reference
crop state-explorer 179x102+502+703 states/nc-reference
crop state-explorer 182x106+700+703 states/sc-reference
crop state-explorer 181x105+298+872 states/ga-reference
crop state-explorer 181x104+502+872 states/ca-reference
crop state-explorer 180x104+701+872 states/tn-reference
crop state-explorer 259x104+924+629 cities/houston-reference
crop state-explorer 263x104+1200+629 cities/dallas-fort-worth-reference
crop state-explorer 259x104+924+788 cities/austin-reference
crop state-explorer 263x104+1199+788 cities/san-antonio-reference
# Home actions, individual UI illustrations and question illustrations.
crop home 196x140+296+890 icons/explore-map-reference
crop home 185x140+697+888 icons/passport-reference
crop home 207x137+1084+891 icons/garden-reference
crop home 51x52+24+210 icons/home-reference
crop home 61x42+20+284 icons/map-reference
crop home 56x53+18+360 icons/hardhat-reference
crop home 54x54+19+431 icons/books-reference
crop home 63x57+17+496 icons/living-reference
crop home 62x51+18+561 icons/chat-reference
crop home 58x56+20+629 icons/backpack-reference
crop home 54x50+21+699 icons/seedling-reference
crop resource-reader 111x48+1070+536 icons/moon-reference
crop resource-reader 111x48+1070+624 icons/signpost-reference
crop resource-reader 111x48+1070+715 icons/sunrise-reference
crop resource-reader 111x48+1070+798 icons/undecided-reference
crop resource-reader 69x60+314+680 icons/gears-reference
crop resource-reader 69x60+314+804 icons/id-badge-reference
crop resource-reader 69x60+314+934 icons/calendar-reference
crop mentor 75x74+306+257 icons/mentor-flag-reference
crop mentor 75x74+725+253 icons/mentor-chat-reference
crop mentor 77x74+1161+255 icons/mentor-book-reference
crop mentor 111x96+990+779 icons/mentor-discussion-reference
crop mentor 110x81+589+254 decorations/mentor-mountains-reference
crop mentor 125x106+1150+14 characters/may-mentor-reference
