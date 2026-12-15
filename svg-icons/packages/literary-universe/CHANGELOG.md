# Literary Universe SVG icons

## v0.14.0

- Redraw 209 icons as outline shapes (solid shapes for the `-filled` ones),
  fitted in a roughly 24×24 area centered in the 32×32 frame (#33). Add
  thumbs-up, thumbs-up-filled, thumbs-down-filled and star-rating-75.
  Settings is now 32×32 instead of 33×32.
- Add 24 brand icons from the Figma library (#28), such as anthropic,
  claude-color, openai, gemini-color, grok, perplexity-color and cursor.
- Add 13 monochrome AI lab icons from LobeHub Icons (MIT): cohere, deep-seek,
  gemini, meta, microsoft, mini-max, mistral, moonshot, nvidia, open-router, qwen, sakana
  and zai, centered in the 32×32 frame like the Figma brand icons.
- Optimize black-only brand marks with currentColor (`MONO_BRAND_ICONS`) and
  drop their frame-only clip paths, so their ids cannot collide on a page.
  Only the colored brand icons keep fixed colors.
- Prefix the ids of colored brand icons with the icon name, so gradients and
  clips no longer collide when several of them render on one page.

## v0.13.0

- Preserve explicit path colors as currentColor during optimization, fixing
  Harbor's invisible path beneath a fill="none" root.

- Adopt 58 dashboard/navigation designs from Literary Universe PR #905 and
  `feat/nav-icon-set`; preserve every existing export.
- Add AudioBooks, Bookmark, Diary and MangaComics.
- Preserve outlined paths, currentColor, fill rules and Settings' 33×32 viewBox.
- Restore SVG workspace builds, sort generated metadata, and preserve fill="none"
  in Storybook previews.
- Enable multipass SVG optimization and remove the redundant DeviantArt mask
  so its artwork renders without a broken mask reference.

## v0.12.0

- Added icons:
  - Speaker
  - Speaker1
  - Speaker2
  - SpeakerMute
  - SpeakerNone
  - TextAlightLeft
  - TextAlightRight
  - TextAlightCenter
  - TextAlightJustify
  - TextHorizontal
  - TextVertical
  - TextRTL
  - TextLTR

## v0.11.1

- Added icon Paragraph Intial Letter

## v0.11.0

- Remove public icon due to conflicts down the line, replace it with PublicPublication
- Added icons:
  - Car2
  - Clock
  - File MP4

## v0.10.0

- Updated Storybook to v10 and made it look better
- Added icons:
  - Campfire
  - Capital
  - Castle
  - Compass
  - Compass Fancy
  - Compressed File
  - Dungeon
  - Forest
  - File Epub
  - File MP3
  - File PDF
  - File WAV
  - Harbor
  - Minecart
  - Mountain
  - Potion
  - Printer
  - Rocket
  - Ship Sailing Front
  - Ship Sails
  - Sport
  - Swamp
  - Temple
  - Town
  - Village
  - Wizard hat

## v0.9.0

- Added icons:
  - Add Circle
  - Font Family
  - Font Size
  - Image
  - Landmark Monument
  - Landmark Tower

## v0.8.1

- Added icons:
  - Pin
  - Pinned
  - Pomodoro
  - Project Gutenberg
  - Thumbs down
  - Todo

## v0.8.0

- Added icons:
  - Ball
  - Briefcase
  - Building
  - Car
  - Continent
  - Cooked Chicken
  - Country
  - Hamburger
  - Health
  - School
  - Scroll
  - Torch

## v0.7.2

-

## v0.7.1

- Fix DeviantArt icon

## v0.7.0

- Added icons:
  - Assignment
  - AI assistant
  - Family house
  - Heading & headings 1 through 6
  - History educational
  - Numbered list
  - Strikeout
  - Subscript

## v0.6.5

- Fix XLogo icon

## v0.6.4

- Add ApplePay
- Add DinersClub
- Add MasterCard
- Add Stripe

## v0.6.3

- Add missing credit cards icons
- Add missing brand icons
- Add few other icons

## v0.6.2

- Fix line graph icon and add bar chart icon
- Added Blog and Comment-filled icons
- - Remove duplicate icons message and access-time (Hourglass)

## v0.6.1

- Fix Twitch icon name

## v0.6.0

- New icons (249 in total)
- File icons now start with `icon-`

## v0.5.0

- New icons

## v0.4.1

- Fix typo in FacebookMessenger icon

## v0.4.0

- New icons
- Optimized size of original icons
- Renaming of some icons for better consistency

## v0.3.0

- Another set of icons
- Add icons to Git

## v0.2.0

- Add most icons

## v0.1.1

- Add README
- Fix GitHub link

## v0.1.0

- Initial release with test set of icons
