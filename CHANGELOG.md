# Changelog

All notable changes to this project will be documented in this file.

The format is based on (Keep a Changelog)[https://keepachangelog.com/en/1.1.0/], and this project adheres to Semantic Versioning.

## [1.1.0] - 2025-11-11

### Added

- Added horisontal accordion

## [1.2.0] - 2025-11-11

### Added

- Added build files to repository

## [1.3.0] - 2025-11-12

### Added

- Added align style to accordion. This allows content manager to choose the width of the block.

## [1.4.0] - 2025-11-12

### Added

- Added spacings, and colors to accordion controls. This allows content manager to add padding and margin to the block, as well as to add a custom style and colors.

## [1.5.0] - 2025-11-18

### Added

- Added spacing controls to accordion and accordion-item

### Removed

- Hard codes spacings from and accordion-item

## [1.6.0] - 2025-11-26

### Added

- Added slider marquee with controls

## [1.7.0] - 2025-11-27

### Added

- Added new Multi Switch Panel block

## [1.7.1] - 2025-11-27

### Fixed

- Added color settings to Multi Switch Panel block navigation items

## [1.7.2] - 2025-12-02

### Fixed

- Removed speed and auto pause controls on marquee

### Added

- Added new Horizontal Slider
- Added initial Vertical Slider

## [1.7.3] - 2025-12-03

### Fixed

- Add margin top on horizontal slider controls

## [1.7.4] - 2025-12-04

### Fixed

- Update styles for vertical slider
- Add border control to multi switch panel navigation

## [1.7.5] - 2025-12-04

### Fixed

- Update styles for vertical and horizontal slider

## [1.7.6] - 2025-12-04

### Delete

- Remove slide number controls from vertical slider

## [1.7.7] - 2025-12-04

### Fix

- Fix mobile navigation for the vertical slider

## [1.7.8] - 2025-12-08

### Fix

- Remove the triple hyphen from data-wp-init---setup

## [1.7.9] - 2025-12-08

### Fix

- Remove the triple hyphen from data-wp-init---setup

## [1.8.0] - 2025-12-08

### Fix

- Rename the store namespace for slider block

## [1.8.1] - 2025-12-14

### Fix

- Use regular toggle class instead of click() to fix auto-scroll
- Change Interactivity API namespace to be unique across blocks

### Added

- Improved README.md documentation

## [1.8.2] - 2026-01-06

### Fix

- Change the title of accordion block to differentiate it from the native wp accordion block

## [1.8.3] - 2026-01-08

### Fix Multi Switch Panel

- Allow navigation items to be duplicated and once duplicated, to duplicate the respective section items.

## [1.8.4] - 2026-02-02

### Fix ID generation for Accordion

- Make Accordion item use a stable, attribute-stored UUID (sourced from the markup and generated once per block) so its saved HTML is deterministic and validates correctly across patterns, editor reloads, and different machines.

## [1.8.5] - 2026-02-02

### Update Wordpress Scripts library

- Ensure we are using the lates version

## [1.8.6] - 2026-02-02

### Fix Accordion

- Attempt to fix accordion

## [1.8.7] - 2026-02-02

### Fix Accordion

- Remove tabindex from save

## [1.8.8] - 2026-02-02

### Fix Multi Switch Panel

- Remove tabindex from save

## [1.8.9] - 2026-02-09

### Fix Slider

- Remove navigation arrows when not enough slides

## [1.9.0] - 2026-04-16

### Update dependencies

- Update @wordpress/scripts from v31.4.0 to v32.0.0

## [1.9.1] - 2026-04-20

### Add Hero Progress Bar Slider Variant

- Add new UI for hero slider with progress bar and slides count
- Update the UI of the normal slider - now all cards have the same height.
- Fix cover image in slider aspect ration on mobile. Now the image has ration 1:1

## [1.9.2] - 2026-04-20

### Add hero progress bar navigation arrows on mobile

- Display the navigation arrows also on small screens for hero progress slider variant

## [1.10.0] - 2026-06-11

### Hero Progress Bar Slider — clickable indicators and auto-slide

- Progress bar squares are now buttons; clicking one jumps the slider to the matching slide (keyboard accessible with focus ring).
- New "Auto-slide duration (seconds)" inspector setting on the Hero with Progress Bar variant. Set an integer greater than 0 to enable auto-sliding; leave empty (or 0) to disable.

## 1.10.1 - 2026-06-15

### Hero Progress Bar Slider

- Update duration from 300ms to 600ms.

## 1.10.2 - 2026-06-15

### Hero Progress Bar Slider

- Update duration from 600ms to 1000ms.
- Pause the animation on mouse enter.

## [1.11.0] - 2026-06-22

### Added

- New "Testimonials" slider behavior: loops, supports slides-per-view controls, with a tighter gap (0.5rem) between slides.
- New "Gallery" slider behavior: centered slides with dot pagination and a configurable active dot color (`dotActiveColor`, default `#062929`).

## [1.12.0] - 2026-06-24

### Added

- Slider: new dynamic content source. A "Load posts dynamically" toggle lets the slider render a query loop (any post type) as slides instead of manually-added slides. Available for all behaviors. The query output is normalized server-side into the slider's existing markup, so no styling or behavior changes are needed.

## [1.12.1] - 2026-12-09

### Fixed

- Slider and Multi Switch Panel did not initialize on WordPress 7.2. Both used the two-hyphen `data-wp-init--setup` directive, which WordPress 7.2 skips. They now use plain `data-wp-init`.
- Multi Switch Panel: existing blocks saved with the old attribute are migrated in the editor (block deprecation), and the old attribute is rewritten on output so published pages work without re-saving.
