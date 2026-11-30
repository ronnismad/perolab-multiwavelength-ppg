# Perolab Multiwavelength-PPG

Russian-first research presentation with an English switch, animated 3D device, volumetric anatomical mesh hand, an interactive demonstration of the established Windows software layout, and pulse, breathing and HbA1c explanations.

## Local preview

Run `npm ci`, `npm run build`, then `npm run preview`. Open http://127.0.0.1:4177.

`dist/` contains the static website. Scripts, fonts and images are self-hosted. There are no analytics, cookies, external model services or runtime CDN requirements.

## Presentation

- Black enclosure, circular finger chamber, four screws and a relief ITMO mark traced from the project asset.
- A closed anatomical mesh gives the palm, wrist and all five fingers real volume. A translucent surface and a coarser wire cage reveal an illustrative vessel network. Photographic skin and nail rendering are replaced by this scientific presentation.
- The CC0 Innerscene / MakeHuman hand is posed with `node build-hand.mjs`. `node build-vasculature.mjs` generates anatomically guided vessel routes. These routes are an illustration fitted to a generic mesh, not registered anatomy, a patient scan, or a vascular simulation.
- The depiction distinguishes paired digital arteries, superficial and deep palmar arterial arches, and a dorsal venous network with radial and ulnar outflow. Individual vascular anatomy varies.
- The device fades to a technical mesh while recording and analysing. An illustrative source and detector share the same side of the finger; animated paths enter tissue and return to the detector. The black enclosure returns for the result. This 24-second presentation loop leaves extra time to view the cutaway, retaining the 2.6-second insertion and withdrawal.
- The hand is centred in the opening, with a shallower insertion depth. `node check-hand-clearance.mjs` checks the actual mesh against both aperture faces at 101 positions across the stroke. The hand stays visible after withdrawal.
- The illustrative software panel follows insertion, recording, feature analysis and example results. Its numbers are demonstration constants, not participant measurements.
- Blood pressure is planned. Perolab's own AI model for HbA1c and blood pressure is under development.
- HbA1c has a dedicated interactive tab with multi-channel signals and a clearly labelled illustrative estimate. No calculation formula is displayed.
- XGBoost is presented as a candidate HbA1c architecture, with LightGBM and a simple baseline planned for comparison. No model superiority or accuracy claim is made.
- The software demonstration follows the existing acquisition sidebar, result cards, six-channel display and measurement window. Sensor 1 shows three traces; Sensor 2 shows six. Its numbers are illustrative constants.
- Windows and Android software is developed; iOS and macOS are in development, as supplied by the project owner.
- USB-C, Wi-Fi and Bluetooth LE are connection options. Wireless transfer requires corresponding firmware on compatible hardware.
- Chamber illumination increases with finger insertion. A narrow, feathered glow is confined to the aperture and respects scene depth.
- A highlighted power card presents an estimated 100–250 mW during USB operation with Bluetooth off, dependent on illumination and excluding the connected computer or phone. This is an engineering estimate, not measured power or a novelty claim.
- The owner-selected 200 mAh battery at 3.7 V corresponds to approximately 740 mWh and an ideal energy budget of 710–1,776 15-second recordings, or 59–148 days at 12 recordings per day, every two hours. The website rounds these to about 700–1,800 recordings and 60–150 days. These are theoretical per-charge estimates using the estimated device power and on-demand operation; power-conversion losses are excluded.
- The origin label reads "Possibly the first of its kind in Russia." Related Russian non-invasive HbA1c projects exist; this wording expresses a possibility rather than verified priority. No clinical accuracy is claimed.

Russian is the default. The pause control affects both animations. Reduced-motion settings show a static completed demonstration. Rendering pauses off screen and in hidden tabs.

## Feedback

The form opens an email draft addressed to a.denisova@metalab.ifmo.ru. No message is submitted or stored. A copy-text option is available.

## GitHub Pages

The prepared GitHub upload contains a flat static site and `source-code.zip` with the editable project. Select Pages deployment from the `main` branch and its root directory. Relative asset paths support repository URLs. Original Sites identity and Git metadata are excluded.

## Anatomy and optical illustration references

The model shows selected structures and a schematic light path. It is not a clinical atlas or a ray-traced tissue simulation. Arterial and venous colours are diagram conventions. The device does not image a participant’s vessels.

- [Hand volar arch arteries, NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/NBK545377/): palmar arches and common/proper digital arterial branches.
- [Selected veins of the upper limb, University of Arkansas for Medical Sciences](https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/vein-tables/selected-veins-of-the-upper-limb/): dorsal digital and metacarpal veins, dorsal network, cephalic and basilic outflow.
- [Using Reflectometry for a PPG Waveform, Analog Devices](https://www.analog.com/en/resources/design-notes/using-reflectometry-for-a-ppg-waveform.html): reflective source/detector geometry and scattered-light signal.

## Vessel and optical clarity update

The vascular graph uses shared branch junctions and continuous curves, avoiding independent point snapping at skin folds. Major arterial supply and the superficial dorsal venous fan are separated by depth and translucency. Smaller branches taper and deeper structures are deliberately quieter. This remains an anatomically guided generic illustration.

A round emitter and square detector sit beneath the finger on the same side. Three distinct scattered-light routes, directional markers, and warm/cyan moving packets distinguish outgoing and returning light. The colours indicate diagram direction rather than real LED wavelengths. Labels follow the components during rotation. An enlarged RU/EN cross-section shows the same principle. Its animation pauses with the scene and honours reduced-motion settings.

`node check-optics.mjs` checks same-side geometry, source/detector separation, curve endpoints, return direction, chamber bounds, and case restoration.

Additional anatomical reference: [Texas Tech hand artery tables](https://anatomy.ttuhscep.edu/musculoskeletal_system/hand_tables.html).

## Mobile and loading update

The hero highlights approximately 15 seconds for initial pulse, SpO2 and HbA1c estimates. This is separate from the illustrative animation and longer recording modes. The coordinated animation now plays at 1.2 times its previous speed, completing its loop in 20 seconds.

The temporary box illustration has been removed. A quiet loading status remains until the first 3D frame renders. The hand shell uses one subdivision level, reducing its file from 5.7 MB to 1.1 MB while preserving the wire cage, vascular routes and fitting scale. Context restoration requests a fresh rendered frame.

Phone and tablet layouts keep the hero preview below or beside the animation. Narrow software cards wrap into two columns, and the measurement popup, title and controls adapt to available width. These changes affect the website presentation only.

## Hero panel and insertion interaction

The reflective PPG explanation sits above the estimator in a shared right-hand column, or below the scene on phones. The estimator uses aligned metric labels, values, units and notes. The English headline uses “non-invasive”, and its contact button reads “Join the conversation”.

The insertion slider directly controls finger travel. Moving it pauses the automatic presentation; releasing it at full insertion starts the optical recording and analysis demonstration. Replay restores autoplay. Reduced-motion users can move the slider manually and see a static completed result at full insertion. The control remains disabled until a 3D frame has rendered and during context loss.

## Shared hero alignment

The headline, demonstration and right-hand panels use a shared responsive grid. The scene caption, canvas, insertion control and rotate/pause controls share the same center line. The layout changes to two columns on smaller laptops and one column on tablets and phones.

## Translucent vascular illustration

Soft directional highlights follow the existing arterial and venous routes without adding vessel geometry or draw calls. Arterial highlights travel toward the fingers; venous highlights return toward the wrist. The 2D reflective PPG card uses a profile derived from the same index-finger mesh, with a translucent lattice, vessels and separate scattering paths. Pause and reduced-motion settings apply to both illustrations.

## Clearer blood-flow visualization

Vascular flow stays visible throughout the presentation. Stronger rose/blue moving cores retain a soft translucent shoulder; the 2D cutaway uses several packets along each vessel, with continuous transport independent of the optical calculation phase. Manual pause and reduced motion still stop the animation.

## Internal hardware and presentation refinements

The enclosure cutaway reveals a rear-bay battery and an ESP32-H2 Super Mini-style control board. The blue optical board beneath the finger follows the Waveshare AS7341 module. Component proportions and placement are adapted to this illustrative enclosure, with the finger chamber and optical paths kept clear. Hardware fades with the case inspection view and disappears when the exterior becomes opaque.

Website demo channels share one 72 bpm pulse and 14 br/min respiratory clock while differing in amplitude and morphology; these remain explicitly illustrative samples. Platform cards include brand marks. The funding section addresses investors and grant funders. The footer tagline and decorative hero grid have been removed.

The internal circuit illustration retains power circuitry, additional connectors, routing and discrete components around the two recognizable boards. The cutaway includes an illustrative DC-DC power section with inductors, power-management packages, capacitors and interconnects. It is a presentation model rather than a manufacturing layout. Board appearance references: [Waveshare AS7341](https://www.waveshare.com/as7341-spectral-color-sensor.htm) and [ESP32-H2 Super Mini](https://www.nznelectronics.co.nz/products/esp32-h2-supermini-dev-board).

The enlarged 2D optical illustration uses white illumination rays and a rectangular detector filter array. Coloured cells represent wavelength-selective channels within the detector; the depiction does not use a physical prism or show wavelength conversion in tissue. The finger mesh and vascular flow remain separate from the optical paths.
