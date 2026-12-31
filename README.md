# FILIGRANA — Give Your Drawings a Voice

**A free generative instrument that turns drawings into music.**

Filigrana reads the lines in a drawing and lets three independent travellers wander through the paths. The geometry guides pitch and resonance; instruments, tuning and movement give each image its own musical character.

[**Play Filigrana online**](https://bassimatte.github.io/filigrana/) · [**Explore more instruments**](https://bassimatte.github.io/) · [**Sound work on Freesound**](https://freesound.org/people/bassimat/)

[![Filigrana playing a built-in bicycle drawing with three coloured voices and sound controls](screenshots/filigrana-readme.jpg)](https://bassimatte.github.io/filigrana/)

## Explore sound

- **Drawings as scores:** use a built-in drawing or upload a photograph of your own. Images stay on your device.
- **Three independent voices:** choose instruments, scales, octaves and starting points for each traveller.
- **Evolving melodies:** line length and curvature shape pitch and resonance, while branching and pace change the journey.
- **Creative expression:** shape the sound with presets, reverb, delay and different visualizations.
- **Export your journey:** render audio as WAV or MP3, or video with sound as MP4. Save the composition and return to it later.

## Start here

1. Open the [web instrument](https://bassimatte.github.io/filigrana/). No installation required.
2. Try **Floating** with a starter drawing, or upload a drawing.
3. Press **Listen**, move a voice's starting point and explore **Journey** and **Sound** settings. Use **Render** or **Video** to save the result.

## Documentation

- [Technical reference](documentation/Filigrana_Technical_Reference.md): Drawing extraction, traveller behaviour, instrument synthesis, tuning, effects, rendering, browser privacy, composition files and development tests.

## License

Matteo Bassi's original software code is licensed under the [Bassimat Software License v1.1](LICENSE). It permits free personal and professional use, modification for your own use, non-commercial sharing under the stated conditions, and commercial use of your own original creative output. Commercial redistribution or incorporation of the covered software into a commercial software product or service requires prior written permission. Existing rights and separately licensed components are unaffected.

The demonstration artwork and uploaded artwork are not relicensed. Audio/video encoders remain under their upstream terms; see [encoder credits](dist/licenses.html).

Created by [Matteo Bassi](https://bassimatte.github.io/) · [Freesound](https://freesound.org/people/bassimat/)

## Listening guides and FAQs

- [Filigrana · Browser](https://bassimatte.github.io/guides/filigrana/)

## Umami reporting changes

An initial analysis now appears as `outcome` on `filigrana_drawing_loaded` with the drawing source. Manual path rebuilds still emit `filigrana_paths_analyzed`. For analysis totals, add the latter to drawing loads with an outcome. This excludes historical loads that already sent a separate analysis. No drawing or filename is sent.

Use `filigrana_listen_milestone_30s`, `filigrana_listen_milestone_2m` and `filigrana_listen_milestone_5m` for listening by source. Add the previous `filigrana_listen_milestone` records filtered by the matching duration for historical comparisons. Run `npm test` for package and tracker checks.

## Production error reports

The official GitHub Pages player sends errors and feedback to the dedicated
`filigrana` Sentry project. Earlier reports remain in `campana`.
Filter by `instrument:filigrana` or release `filigrana@<commit>`. The Pages build
supplies the commit. Clear the public browser DSN in
`dist/error-tracking-config.json` and publish to disable reporting.

Uncaught errors, rejected promises and playback or export failures are
limited to 12 automatic reports per page load. Only known categories, app
code locations and release metadata are included. No raw messages, media,
user settings, tracing or session replay. Do Not Track and Global Privacy
Control disable reporting. If Sentry loads, Settings → About offers
**Report a problem** for optional written feedback.

To exercise the real SDK without submitting issues, install Playwright for
Python and Chromium, then run the following from the repository root.

```sh
curl -fsSLo /tmp/sentry-9.47.0.js https://browser.sentry-cdn.com/9.47.0/bundle.min.js
python test_error_tracking_browser.py /tmp/sentry-9.47.0.js
```
