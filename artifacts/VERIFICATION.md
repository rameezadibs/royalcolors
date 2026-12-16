# Royal Spectrum verification

Verified in headless installed Google Chrome on Windows.

- All eight service selections, rapid changes, previous/next, and stable Canvas identity: passed.
- Horizontal dragging in both directions and during automatic rotation: passed.
- 90 seconds of automatic rotation: observed two complete sequences through all eight faces, followed by faces 01 and 02. Canvas remained mounted.
- Pause/resume: passed.
- Requested viewport sizes: 1920×1080, 1728×1117, 1600×900, 1440×900, 1366×768, 1280×720, 768×1024, 390×844. No horizontal overflow or Canvas/control overlap.
- Desktop footer fits at all tested desktop sizes except 1280×720, which has 1px natural vertical overflow.
- Mobile touch input changed the active face; reduced motion disabled automatic playback.
- Forced WebGL context loss: static preview appeared, Canvas remained mounted, restoration completed.
- WebGL unavailable: static preview appeared.
- Recovery/touch test console: no errors or warnings.
- ESLint, TypeScript and production build: passed.

Screenshots: hero-1920.png, hero-1728.png, hero-1600.png, hero-1440.png, hero-1366.png, hero-1280.png, hero-768.png, hero-390.png.

Test harnesses use the locally installed Playwright and Chrome paths. These checks exercise browser touch emulation, not physical mobile hardware. Screenshots were visually reviewed at desktop and mobile sizes.
