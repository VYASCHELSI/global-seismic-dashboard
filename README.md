# Global Seismic Feed Dashboard

This folder contains a StoryMaps-ready web dashboard for live and historical tectonic hazard context.

## Files

- `index.html` - dashboard page
- `styles.css` - responsive visual layout, including phone landscape improvements
- `app.js` - USGS live feed logic, ArcGIS plate boundary layer, volcano markers, and historical event filters

## What the dashboard shows

- Live M2.5+ earthquakes from the USGS GeoJSON feed, refreshed every 60 seconds.
- Earthquake symbol size by magnitude and outline color by depth.
- ArcGIS Living Atlas tectonic plate boundaries through an Esri FeatureServer layer.
- Major active volcano reference markers.
- A curated historical layer of major tectonic disasters from 1900 through the present, with filters for year and event type.
- Sidebar stats and clickable live/historical event lists.

## Important data note

The live earthquake layer is operational and comes directly from USGS. The historical layer is a curated high-impact reference layer, not a complete global catalog of every damaging tectonic event since 1900. Fatality numbers can vary between authoritative sources and are shown as reported approximate values for map context.

## Local testing

Open `index.html` through a small local web server. The dashboard uses browser `fetch`, Leaflet, Esri Leaflet, and public HTTPS services.

Example:

```powershell
python -m http.server 5177
```

Then open:

```text
http://127.0.0.1:5177/global-seismic-dashboard/
```

## ArcGIS StoryMaps integration

Best option:

1. Upload this whole `global-seismic-dashboard` folder to a static host such as GitHub Pages, ArcGIS Online hosting, Netlify, or your institution's web server.
2. Confirm the hosted URL opens with HTTPS.
3. In ArcGIS StoryMaps, add an Embed block.
4. Paste the hosted `index.html` URL.
5. Set the embed size to large or full width for best landscape/mobile behavior.

GitHub Pages process:

1. Create a GitHub repository, for example `global-seismic-dashboard`.
2. Upload `index.html`, `styles.css`, `app.js`, and this README to the repository root.
3. In GitHub, go to Settings > Pages.
4. Set Source to `Deploy from a branch`.
5. Select the `main` branch and `/root`.
6. Your dashboard URL will look like:

```text
https://YOUR-USERNAME.github.io/global-seismic-dashboard/
```

Use that HTTPS URL inside the ArcGIS StoryMaps Embed block.

## Sources used by the dashboard

- USGS earthquake GeoJSON feeds: https://earthquake.usgs.gov/earthquakes/feed/v1.0/geojson.php
- ArcGIS Living Atlas tectonic plates and boundaries FeatureServer: https://p3eplmys2rvchkjx.svcs.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/Tectonic_Plates_and_Boundaries/FeatureServer/9
- Smithsonian Global Volcanism Program weekly reports: https://volcano.si.edu/reports_weekly.cfm
- USGS significant historical earthquake references: https://www.usgs.gov/programs/earthquake-hazards

