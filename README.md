# Perolab Multiwavelength-PPG

Russian-first research presentation with an English switch, animated 3D device, closed anatomical 3D hand, an interactive demonstration of the established Windows software layout, and pulse, breathing and HbA1c explanations.

## Local preview

Run `npm ci`, `npm run build`, then `npm run preview`. Open http://127.0.0.1:4177.

`dist/` contains the static website. Scripts, fonts and images are self-hosted. There are no analytics, cookies, external model services or runtime CDN requirements.

## Presentation

- Black enclosure, circular finger chamber, four screws and a relief ITMO mark traced from the project asset.
- A closed anatomical mesh gives the palm, wrist and all five fingers real volume at every viewing angle. The CC0 Innerscene / MakeHuman model is posed and smoothed offline with `node build-hand.mjs`; it has 50,912 triangles and no open or non-manifold edges. Skin detail is shaded on this solid geometry, with fitted nail decals. The index finger is approximately 93% of the opening diameter at contact. Model provenance is in `src/models/LICENSE-hand-cc0.txt`.
- The illustrative software panel follows insertion, recording, feature analysis and example results. Its numbers are demonstration constants, not participant measurements.
- Blood pressure is planned. Perolab's own AI model for HbA1c and blood pressure is under development.
- HbA1c has a dedicated interactive tab with multi-channel signals and a clearly labelled illustrative estimate. No calculation formula is displayed.
- XGBoost is presented as a candidate HbA1c architecture, with LightGBM and a simple baseline planned for comparison. No model superiority or accuracy claim is made.
- The software demonstration follows the existing acquisition sidebar, result cards, six-channel display and measurement window. Sensor 1 shows three traces; Sensor 2 shows six. Its numbers are illustrative constants.
- Windows and Android software is developed; iOS and macOS are in development, as supplied by the project owner.
- USB-C, Wi-Fi and Bluetooth LE are connection options. Wireless transfer requires corresponding firmware on compatible hardware.
- Chamber illumination increases with finger insertion. A narrow, feathered glow is confined to the aperture and respects scene depth.
- No national priority or clinical accuracy claim is made.

Russian is the default. The pause control affects both animations. Reduced-motion settings show a static completed demonstration. Rendering pauses off screen and in hidden tabs.

## Feedback

The form opens an email draft addressed to a.denisova@metalab.ifmo.ru. No message is submitted or stored. A copy-text option is available.

## GitHub Pages

The prepared GitHub upload contains a flat static site and `source-code.zip` with the editable project. Select Pages deployment from the `main` branch and its root directory. Relative asset paths support repository URLs. Original Sites identity and Git metadata are excluded.
