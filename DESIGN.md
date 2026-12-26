# unsurf: design

Dark ground (`#02060a`), an animated ASCII sea behind everything, a decoding ASCII wordmark, large mono project names beside a window that decodes the selected one from ASCII into its screenshot, and a footer where one ASCII wave breaks under an empty black sky.

- Type: Martian Mono for display, Geist for body, system mono for the wordmark (full-block glyphs tile cleanly).
- Accent: sea-glass `#9ff5d4`.
- Motion: sea drifts on the GSAP ticker, pointer pushes the surface, clicks and row hovers send ripples, page changes play a rising ASCII tide, smooth scroll via Lenis. Everything stills under reduced motion.
- Scroll: the native scrollbar is hidden; a thin tick gauge on the right edge shows progress. The sea starts sea-glass green and fades to grey with depth; the selected project name is neutral white.
- Footer: `ascii-wave` is a 240 by 45 grid of glyphs made from a generated picture of a wave. Lines on the wave face use `/ \ |` to follow the water, foam uses a brightness ramp, and the surfer and board are hand-drawn sprites. The board is the only solid accent. Phones crop to the surfer and the break. Light travels up the face at 20 frames a second and stops off screen or under reduced motion.
