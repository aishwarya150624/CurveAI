# CurveGuard AI

Warns riders and drivers before a sharp curve by checking whether their speed is safe for the road ahead, not just the legal limit. Runs in a phone browser. No server, no API keys, no trained model: the core is physics.

## Run it

```
cd curveguard
python3 -m http.server 8000      # or: npm start
```
Open http://localhost:8000 on your computer. Needs internet the first time you load an area.

**On a phone:** browsers only allow GPS on https or localhost. Easiest options: drag this folder onto Netlify Drop or push it to GitHub Pages, then open that https link on the phone and use "Add to Home Screen".

## Use it

1. Pan the map to a rural highway and press **Load roads here** (or **Use my location**).
2. Pick vehicle, road surface and night. Safe speeds and the hazard report update at once.
3. **Replay selected road** drives the road with simulated GPS noise through the same code as live GPS. Use it for demos and testing.
4. **Start live GPS** for a real drive. Voice, vibration and the screen warn you 250 m before a curve when your speed is too high.
5. **Hazard report** ranks the worst curves with a suggested sign and advisory speed. Download CSV or GeoJSON for authorities.
6. **Add crash data** (CSV with latitude, longitude): curves near crashes rank higher.
7. Loaded areas are saved in the browser, so they work again with no signal.

## How it works (maps to the deck)

| Step | File |
|---|---|
| Road data from OpenStreetMap (Overpass API) | `js/osm.js` |
| Elevation and slope (Open-Meteo) | `js/elevation.js` |
| Radius every 10 m, curve detection, safe speed v = sqrt(127 R (e+f)), warning distance | `js/engine.js`, `js/geo.js` |
| Match GPS to the road, direction, alert levels, trip metrics | `js/guardian.js` |
| Hazard ranking, CSV and GeoJSON, crash data | `js/report.js` |
| Interface, map, live GPS, replay | `js/app.js`, `index.html` |

## Tests

```
npm test
```
Checks curve detection against a road with known radii, the deck's safe-speed table (R=30: about 37 dry, 28 wet), the 62 to 35 km/h braking example (about 60 m), warning lead distance versus needed distance on noisy GPS, both driving directions, wet road and two-wheeler effects, and the UI flow with mocked map data.

## Known limits (say these in the pitch)

- Not tested on a real road yet. Replay uses real OpenStreetMap geometry, but the vehicle is simulated.
- Friction (dry 0.33, wet 0.18), banking (0.02), reaction time and braking are assumptions. Calibrate with IRC guidance and local survey data.
- OpenStreetMap shapes can be coarse. A bend drawn with few points can look sharper than it is, which errs on the safe side.
- Elevation is about 90 m resolution, so slope only adjusts braking distance slightly.
- Direction and road matching stay on one road at a time. Junction choices are not predicted.
- Warnings are advice. An engineer must confirm every sign.
