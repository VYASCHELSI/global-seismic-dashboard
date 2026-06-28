"use strict";

const USGS_FEED = "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson";
const PLATE_BOUNDARY_SERVICE = "https://p3eplmys2rvchkjx.svcs.arcgis.com/P3ePLMYs2RVChkJx/arcgis/rest/services/Tectonic_Plates_and_Boundaries/FeatureServer/9";
const REFRESH_MS = 60000;

const volcanoes = [
  ["Kilauea", 19.421, -155.287, "United States", "Frequently active shield volcano"],
  ["Mauna Loa", 19.475, -155.608, "United States", "Large active shield volcano"],
  ["Popocatepetl", 19.023, -98.622, "Mexico", "Persistent explosive activity"],
  ["Fuego", 14.473, -90.88, "Guatemala", "Frequent strombolian eruptions"],
  ["Nevado del Ruiz", 4.892, -75.324, "Colombia", "Monitored stratovolcano"],
  ["Cotopaxi", -0.677, -78.436, "Ecuador", "Active Andean stratovolcano"],
  ["Reventador", -0.077, -77.656, "Ecuador", "Frequent ash emissions"],
  ["Villarrica", -39.42, -71.93, "Chile", "Open-vent activity"],
  ["Etna", 37.751, 14.993, "Italy", "Frequently active stratovolcano"],
  ["Stromboli", 38.789, 15.213, "Italy", "Persistent explosive activity"],
  ["Santorini", 36.404, 25.396, "Greece", "Aegean volcanic center"],
  ["Nyiragongo", -1.52, 29.25, "DR Congo", "Active lava lake history"],
  ["Erta Ale", 13.6, 40.67, "Ethiopia", "Persistent lava lake activity"],
  ["Piton de la Fournaise", -21.244, 55.708, "Reunion", "Frequent basaltic eruptions"],
  ["Merapi", -7.54, 110.446, "Indonesia", "High-risk dome-building volcano"],
  ["Semeru", -8.108, 112.922, "Indonesia", "Frequent ash explosions"],
  ["Anak Krakatau", -6.102, 105.423, "Indonesia", "Active caldera cone"],
  ["Dukono", 1.693, 127.894, "Indonesia", "Near-continuous ash emissions"],
  ["Ibu", 1.488, 127.63, "Indonesia", "Frequent explosive activity"],
  ["Mayon", 13.257, 123.685, "Philippines", "Active stratovolcano"],
  ["Taal", 14.002, 120.993, "Philippines", "Restless caldera system"],
  ["Sakurajima", 31.593, 130.657, "Japan", "Frequent ash eruptions"],
  ["Aso", 32.884, 131.104, "Japan", "Active caldera volcano"],
  ["Shiveluch", 56.653, 161.36, "Russia", "Explosive Kamchatka volcano"],
  ["Klyuchevskoy", 56.056, 160.642, "Russia", "Frequent large eruptions"],
  ["Bezymianny", 55.978, 160.587, "Russia", "Explosive dome activity"],
  ["Pavlof", 55.417, -161.894, "United States", "Active Aleutian volcano"],
  ["Great Sitkin", 52.076, -176.13, "United States", "Aleutian lava activity"],
  ["Ruapehu", -39.281, 175.57, "New Zealand", "Active crater lake volcano"],
  ["Whakaari / White Island", -37.52, 177.18, "New Zealand", "Active hydrothermal system"]
];

const historicalEvents = [
  { year: 1906, date: "1906-01-31", name: "Ecuador-Colombia earthquake and tsunami", lat: 1.0, lon: -81.5, mag: 8.8, deaths: 1000, region: "Ecuador-Colombia", tags: ["largest", "tsunami"] },
  { year: 1906, date: "1906-04-18", name: "San Francisco earthquake", lat: 37.75, lon: -122.55, mag: 7.9, deaths: 3000, region: "United States", tags: ["deadliest"] },
  { year: 1908, date: "1908-12-28", name: "Messina earthquake and tsunami", lat: 38.15, lon: 15.68, mag: 7.1, deaths: 75000, region: "Italy", tags: ["deadliest", "tsunami"] },
  { year: 1920, date: "1920-12-16", name: "Haiyuan earthquake", lat: 36.6, lon: 105.32, mag: 7.8, deaths: 200000, region: "China", tags: ["deadliest", "landslide"] },
  { year: 1923, date: "1923-09-01", name: "Great Kanto earthquake", lat: 35.3, lon: 139.1, mag: 7.9, deaths: 105000, region: "Japan", tags: ["deadliest", "tsunami"] },
  { year: 1933, date: "1933-03-02", name: "Sanriku earthquake and tsunami", lat: 39.21, lon: 144.59, mag: 8.4, deaths: 3000, region: "Japan", tags: ["largest", "tsunami"] },
  { year: 1934, date: "1934-01-15", name: "Nepal-Bihar earthquake", lat: 26.77, lon: 86.76, mag: 8.0, deaths: 10700, region: "Nepal-India", tags: ["deadliest"] },
  { year: 1935, date: "1935-05-31", name: "Quetta earthquake", lat: 28.9, lon: 66.5, mag: 7.7, deaths: 30000, region: "Pakistan", tags: ["deadliest"] },
  { year: 1939, date: "1939-12-27", name: "Erzincan earthquake", lat: 39.8, lon: 39.5, mag: 7.8, deaths: 32700, region: "Turkey", tags: ["deadliest"] },
  { year: 1946, date: "1946-04-01", name: "Aleutian Islands earthquake and tsunami", lat: 53.49, lon: -162.83, mag: 8.6, deaths: 165, region: "United States", tags: ["largest", "tsunami"] },
  { year: 1948, date: "1948-10-05", name: "Ashgabat earthquake", lat: 37.95, lon: 58.32, mag: 7.3, deaths: 110000, region: "Turkmenistan", tags: ["deadliest"] },
  { year: 1950, date: "1950-08-15", name: "Assam-Tibet earthquake", lat: 28.36, lon: 96.45, mag: 8.6, deaths: 1500, region: "India-China", tags: ["largest", "landslide"] },
  { year: 1952, date: "1952-11-04", name: "Kamchatka earthquake and Pacific tsunami", lat: 52.75, lon: 159.5, mag: 9.0, deaths: 2300, region: "Russia", tags: ["largest", "tsunami"] },
  { year: 1960, date: "1960-05-22", name: "Valdivia earthquake", lat: -38.14, lon: -73.41, mag: 9.5, deaths: 1655, region: "Chile", tags: ["largest", "tsunami"] },
  { year: 1964, date: "1964-03-27", name: "Great Alaska earthquake", lat: 61.04, lon: -147.73, mag: 9.2, deaths: 131, region: "United States", tags: ["largest", "tsunami", "landslide"] },
  { year: 1970, date: "1970-05-31", name: "Ancash earthquake and debris avalanche", lat: -9.18, lon: -78.84, mag: 7.9, deaths: 66000, region: "Peru", tags: ["deadliest", "landslide"] },
  { year: 1976, date: "1976-02-04", name: "Guatemala earthquake", lat: 15.32, lon: -89.1, mag: 7.5, deaths: 23000, region: "Guatemala", tags: ["deadliest"] },
  { year: 1976, date: "1976-07-28", name: "Tangshan earthquake", lat: 39.63, lon: 118.18, mag: 7.6, deaths: 242000, region: "China", tags: ["deadliest"] },
  { year: 1985, date: "1985-09-19", name: "Mexico City earthquake", lat: 18.19, lon: -102.53, mag: 8.0, deaths: 9500, region: "Mexico", tags: ["deadliest"] },
  { year: 1988, date: "1988-12-07", name: "Spitak earthquake", lat: 40.99, lon: 44.19, mag: 6.8, deaths: 25000, region: "Armenia", tags: ["deadliest"] },
  { year: 1990, date: "1990-06-21", name: "Manjil-Rudbar earthquake", lat: 36.96, lon: 49.41, mag: 7.4, deaths: 40000, region: "Iran", tags: ["deadliest"] },
  { year: 1995, date: "1995-01-17", name: "Kobe earthquake", lat: 34.59, lon: 135.07, mag: 6.9, deaths: 6434, region: "Japan", tags: ["deadliest"] },
  { year: 1999, date: "1999-08-17", name: "Izmit earthquake", lat: 40.75, lon: 29.86, mag: 7.6, deaths: 17100, region: "Turkey", tags: ["deadliest"] },
  { year: 1999, date: "1999-09-21", name: "Chi-Chi earthquake", lat: 23.77, lon: 120.98, mag: 7.6, deaths: 2400, region: "Taiwan", tags: ["deadliest"] },
  { year: 2001, date: "2001-01-26", name: "Gujarat earthquake", lat: 23.42, lon: 70.23, mag: 7.7, deaths: 20000, region: "India", tags: ["deadliest"] },
  { year: 2003, date: "2003-12-26", name: "Bam earthquake", lat: 29.0, lon: 58.34, mag: 6.6, deaths: 26000, region: "Iran", tags: ["deadliest"] },
  { year: 2004, date: "2004-12-26", name: "Sumatra-Andaman earthquake and Indian Ocean tsunami", lat: 3.3, lon: 95.98, mag: 9.1, deaths: 227898, region: "Indonesia", tags: ["deadliest", "largest", "tsunami"] },
  { year: 2005, date: "2005-10-08", name: "Kashmir earthquake", lat: 34.49, lon: 73.63, mag: 7.6, deaths: 87351, region: "Pakistan-India", tags: ["deadliest"] },
  { year: 2008, date: "2008-05-12", name: "Wenchuan earthquake", lat: 31.0, lon: 103.36, mag: 7.9, deaths: 87587, region: "China", tags: ["deadliest", "landslide"] },
  { year: 2010, date: "2010-01-12", name: "Haiti earthquake", lat: 18.44, lon: -72.57, mag: 7.0, deaths: 222570, region: "Haiti", tags: ["deadliest"] },
  { year: 2010, date: "2010-02-27", name: "Maule earthquake and tsunami", lat: -36.12, lon: -72.9, mag: 8.8, deaths: 525, region: "Chile", tags: ["largest", "tsunami"] },
  { year: 2011, date: "2011-03-11", name: "Tohoku earthquake and tsunami", lat: 38.3, lon: 142.37, mag: 9.1, deaths: 19759, region: "Japan", tags: ["deadliest", "largest", "tsunami"] },
  { year: 2015, date: "2015-04-25", name: "Gorkha earthquake", lat: 28.23, lon: 84.73, mag: 7.8, deaths: 8964, region: "Nepal", tags: ["deadliest", "landslide"] },
  { year: 2018, date: "2018-09-28", name: "Sulawesi earthquake and tsunami", lat: -0.18, lon: 119.84, mag: 7.5, deaths: 4340, region: "Indonesia", tags: ["deadliest", "tsunami"] },
  { year: 2021, date: "2021-08-14", name: "Nippes earthquake", lat: 18.43, lon: -73.48, mag: 7.2, deaths: 2248, region: "Haiti", tags: ["deadliest"] },
  { year: 2023, date: "2023-02-06", name: "Turkey-Syria earthquake sequence", lat: 37.23, lon: 37.02, mag: 7.8, deaths: 59000, region: "Turkey-Syria", tags: ["deadliest"] },
  { year: 2023, date: "2023-09-08", name: "Al Haouz earthquake", lat: 31.11, lon: -8.44, mag: 6.8, deaths: 2960, region: "Morocco", tags: ["deadliest"] },
  { year: 2024, date: "2024-01-01", name: "Noto Peninsula earthquake", lat: 37.5, lon: 137.2, mag: 7.5, deaths: 260, region: "Japan", tags: ["tsunami"] },
  { year: 2025, date: "2025-03-28", name: "Sagaing earthquake", lat: 21.98, lon: 95.93, mag: 7.7, deaths: 5400, region: "Myanmar", tags: ["deadliest"] }
];

const map = L.map("map", {
  worldCopyJump: true,
  zoomControl: true,
  minZoom: 2,
  maxBounds: [[-85, -240], [85, 240]],
  maxBoundsViscosity: 0.5
}).setView([13, 15], 2);

L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  maxZoom: 18,
  attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
}).addTo(map);

const liveLayer = L.layerGroup().addTo(map);
const historyLayer = L.layerGroup().addTo(map);
const volcanoLayer = L.layerGroup().addTo(map);
let plateLayer;
let quakeFeatures = [];
let visibleHistory = [];
let minMag = 0;
let historyType = "all";
let maxHistoryYear = 2026;
let activeTab = "live";
let refreshTimer;

const els = {
  headerCount: document.getElementById("header-count"),
  headerStrongest: document.getElementById("header-strongest"),
  headerUpdated: document.getElementById("header-updated"),
  refresh: document.getElementById("refresh"),
  feedList: document.getElementById("feed-list"),
  statTotal: document.getElementById("stat-total"),
  statStrongest: document.getElementById("stat-strongest"),
  statTallies: document.getElementById("stat-tallies"),
  statDepth: document.getElementById("stat-depth"),
  statRegion: document.getElementById("stat-region"),
  statHistory: document.getElementById("stat-history"),
  layerStatus: document.getElementById("layer-status"),
  magnitudeFilter: document.getElementById("magnitude-filter"),
  historyType: document.getElementById("history-type"),
  yearRange: document.getElementById("year-range"),
  yearLabel: document.getElementById("year-label"),
  toggleLive: document.getElementById("toggle-live"),
  toggleHistorical: document.getElementById("toggle-historical"),
  toggleVolcanoes: document.getElementById("toggle-volcanoes"),
  togglePlates: document.getElementById("toggle-plates")
};

const depthColor = (depth) => {
  if (depth < 70) return "#42d9ef";
  if (depth <= 300) return "#a780ff";
  return "#ff5967";
};

const magFill = (mag) => {
  if (mag >= 6) return "#ff5967";
  if (mag >= 5) return "#ffc857";
  if (mag >= 4) return "#65d18c";
  return "#d7edf0";
};

const radiusForMag = (mag) => Math.max(5, Math.min(28, mag * mag * 0.75));
const fmtMag = (mag) => Number.isFinite(mag) ? mag.toFixed(1) : "n/a";
const fmtDepth = (depth) => Number.isFinite(depth) ? `${depth.toFixed(1)} km` : "n/a";
const fmtDeaths = (value) => value ? new Intl.NumberFormat().format(value) : "Not listed";
const fmtTime = (ms) => new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "short" }).format(new Date(ms));

function relativeMinutes(ms) {
  const mins = Math.max(0, Math.round((Date.now() - ms) / 60000));
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  return `${hours} hr ago`;
}

function regionFromPlace(place = "Unknown region") {
  const parts = place.split(",");
  return (parts[parts.length - 1] || place).trim();
}

function popupForQuake(feature) {
  const [lon, lat, depth] = feature.geometry.coordinates;
  const p = feature.properties;
  return `
    <div class="popup-title">M ${fmtMag(p.mag)} - ${p.place || "Unknown location"}</div>
    <div class="popup-grid">
      <span>Time</span><strong>${fmtTime(p.time)}</strong>
      <span>Depth</span><strong>${fmtDepth(depth)}</strong>
      <span>Coordinates</span><strong>${lat.toFixed(3)}, ${lon.toFixed(3)}</strong>
      <span>Status</span><strong>${p.status || "reviewed"}</strong>
      <span>Source</span><strong>USGS GeoJSON live feed</strong>
    </div>
  `;
}

function popupForHistory(event) {
  return `
    <div class="popup-title">${event.name}</div>
    <div class="popup-grid">
      <span>Date</span><strong>${event.date}</strong>
      <span>Magnitude</span><strong>M ${fmtMag(event.mag)}</strong>
      <span>Region</span><strong>${event.region}</strong>
      <span>Reported deaths</span><strong>${fmtDeaths(event.deaths)}</strong>
      <span>Category</span><strong>${event.tags.join(", ")}</strong>
      <span>Note</span><strong>Curated reference layer, not a complete catalog</strong>
    </div>
  `;
}

function renderQuakes() {
  liveLayer.clearLayers();
  const filtered = quakeFeatures.filter((feature) => feature.properties.mag >= minMag);

  filtered.forEach((feature) => {
    const [lon, lat, depth] = feature.geometry.coordinates;
    const mag = feature.properties.mag;
    const circle = L.circleMarker([lat, lon], {
      radius: radiusForMag(mag),
      color: depthColor(depth),
      weight: 3,
      opacity: 0.95,
      fillColor: magFill(mag),
      fillOpacity: 0.36
    }).bindPopup(popupForQuake(feature));
    circle.on("mouseover", () => circle.setStyle({ fillOpacity: 0.58, weight: 4 }));
    circle.on("mouseout", () => circle.setStyle({ fillOpacity: 0.36, weight: 3 }));
    liveLayer.addLayer(circle);
  });

  renderStats(quakeFeatures);
  renderFeed();
  updateLayerStatus();
}

function renderHistory() {
  historyLayer.clearLayers();
  visibleHistory = historicalEvents.filter((event) => {
    const yearMatch = event.year >= 1900 && event.year <= maxHistoryYear;
    const typeMatch = historyType === "all" || event.tags.includes(historyType) || (historyType === "volcanic" && event.tags.includes("landslide"));
    return yearMatch && typeMatch;
  });

  const historyIcon = L.divIcon({
    className: "",
    html: '<div class="history-icon"></div>',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -10]
  });

  visibleHistory.forEach((event) => {
    L.marker([event.lat, event.lon], { icon: historyIcon })
      .bindPopup(popupForHistory(event))
      .addTo(historyLayer);
  });

  els.statHistory.textContent = String(visibleHistory.length);
  renderFeed();
  updateLayerStatus();
}

function renderFeed() {
  if (activeTab === "history") {
    renderHistoryFeed();
  } else {
    renderLiveFeed();
  }
}

function renderLiveFeed() {
  const ordered = quakeFeatures
    .filter((feature) => feature.properties.mag >= minMag)
    .sort((a, b) => b.properties.time - a.properties.time);
  if (!ordered.length) {
    els.feedList.innerHTML = '<div class="empty">No live earthquakes match this filter in the current USGS feed.</div>';
    return;
  }

  els.feedList.innerHTML = ordered.map((feature) => {
    const p = feature.properties;
    const depth = feature.geometry.coordinates[2];
    return `
      <button class="event-item" data-live-id="${feature.id}">
        <span class="mag-badge" style="background:${magFill(p.mag)}">M${fmtMag(p.mag)}</span>
        <span class="event-main">
          <span class="event-place">${p.place || "Unknown location"}</span>
          <span class="event-meta">${relativeMinutes(p.time)} | ${fmtDepth(depth)} | ${regionFromPlace(p.place)}</span>
        </span>
      </button>
    `;
  }).join("");

  els.feedList.querySelectorAll(".event-item").forEach((button) => {
    button.addEventListener("click", () => {
      const feature = quakeFeatures.find((item) => item.id === button.dataset.liveId);
      if (!feature) return;
      const [lon, lat] = feature.geometry.coordinates;
      map.flyTo([lat, lon], Math.max(5, map.getZoom()), { duration: 0.8 });
      setTimeout(() => {
        liveLayer.eachLayer((layer) => {
          const ll = layer.getLatLng();
          if (Math.abs(ll.lat - lat) < 0.0001 && Math.abs(ll.lng - lon) < 0.0001) layer.openPopup();
        });
      }, 820);
    });
  });
}

function renderHistoryFeed() {
  const ordered = [...visibleHistory].sort((a, b) => b.year - a.year || b.mag - a.mag);
  if (!ordered.length) {
    els.feedList.innerHTML = '<div class="empty">No historical events match this year and category filter.</div>';
    return;
  }

  els.feedList.innerHTML = ordered.map((event) => `
    <button class="event-item" data-history-date="${event.date}">
      <span class="mag-badge history-badge">${event.year}</span>
      <span class="event-main">
        <span class="event-place">${event.name}</span>
        <span class="event-meta">M${fmtMag(event.mag)} | ${event.region} | deaths: ${fmtDeaths(event.deaths)}</span>
      </span>
    </button>
  `).join("");

  els.feedList.querySelectorAll(".event-item").forEach((button) => {
    button.addEventListener("click", () => {
      const event = visibleHistory.find((item) => item.date === button.dataset.historyDate);
      if (!event) return;
      map.flyTo([event.lat, event.lon], Math.max(5, map.getZoom()), { duration: 0.8 });
      setTimeout(() => {
        historyLayer.eachLayer((layer) => {
          const ll = layer.getLatLng();
          if (Math.abs(ll.lat - event.lat) < 0.0001 && Math.abs(ll.lng - event.lon) < 0.0001) layer.openPopup();
        });
      }, 820);
    });
  });
}

function renderStats(features) {
  const total = features.length;
  const strongest = features.reduce((best, item) => item.properties.mag > (best?.properties.mag ?? -Infinity) ? item : best, null);
  const m5 = features.filter((item) => item.properties.mag >= 5).length;
  const m6 = features.filter((item) => item.properties.mag >= 6).length;
  const avgDepth = total ? features.reduce((sum, item) => sum + (item.geometry.coordinates[2] || 0), 0) / total : 0;
  const regions = new Map();
  features.forEach((item) => {
    const region = regionFromPlace(item.properties.place);
    regions.set(region, (regions.get(region) || 0) + 1);
  });
  const mostActive = [...regions.entries()].sort((a, b) => b[1] - a[1])[0];

  els.headerCount.textContent = String(total || 0);
  els.headerStrongest.textContent = strongest ? `M${fmtMag(strongest.properties.mag)}` : "--";
  els.statTotal.textContent = String(total || 0);
  els.statStrongest.textContent = strongest ? `M${fmtMag(strongest.properties.mag)}` : "--";
  els.statTallies.textContent = `${m5} / ${m6}`;
  els.statDepth.textContent = total ? `${avgDepth.toFixed(1)} km` : "--";
  els.statRegion.textContent = mostActive ? `${mostActive[0]} (${mostActive[1]})` : "--";
}

async function loadQuakes() {
  els.refresh.classList.add("loading");
  try {
    const response = await fetch(`${USGS_FEED}?_=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`USGS feed returned ${response.status}`);
    const data = await response.json();
    quakeFeatures = (data.features || []).filter((feature) => feature.geometry?.coordinates?.length >= 2 && Number.isFinite(feature.properties?.mag));
    els.headerUpdated.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(new Date());
    renderQuakes();
  } catch (error) {
    console.error(error);
    els.layerStatus.innerHTML = `<strong>Feed warning:</strong> USGS live earthquake feed could not be loaded. ${error.message}`;
  } finally {
    els.refresh.classList.remove("loading");
  }
}

function updateLayerStatus() {
  const liveText = els.toggleLive.checked ? `${quakeFeatures.length} live M2.5+ earthquakes` : "live layer hidden";
  const historyText = els.toggleHistorical.checked ? `${visibleHistory.length} historical events visible` : "historical layer hidden";
  const platesText = els.togglePlates.checked ? (window.__platesLoaded ? "ArcGIS boundaries active" : "ArcGIS boundaries loading") : "plate boundaries hidden";
  const volcanoText = els.toggleVolcanoes.checked ? `${volcanoes.length} volcano markers` : "volcano layer hidden";
  els.layerStatus.innerHTML = `<strong>Layers:</strong> ${liveText}; ${historyText}; ${platesText}; ${volcanoText}. Live feed refreshes every 60 seconds.`;
}

function addPlateBoundaries() {
  plateLayer = L.esri.featureLayer({
    url: PLATE_BOUNDARY_SERVICE,
    simplifyFactor: 0.35,
    precision: 5,
    style: (feature) => {
      const type = String(feature.properties?.Type || feature.properties?.type || feature.properties?.Boundary_Type || "").toLowerCase();
      const color = type.includes("diverg") ? "#42d9ef" : type.includes("transform") ? "#65d18c" : "#ff5967";
      return { color, weight: 1.6, opacity: 0.9, dashArray: "7 6" };
    }
  }).addTo(map);

  plateLayer.bindPopup((layer) => {
    const p = layer.feature?.properties || {};
    const name = p.Name || p.name || p.PlateName || "Tectonic boundary";
    const type = p.Type || p.type || p.Boundary_Type || "Boundary";
    return `<div class="popup-title">${name}</div><div class="popup-grid"><span>Type</span><strong>${type}</strong><span>Source</span><strong>ArcGIS Living Atlas / Esri</strong></div>`;
  });

  plateLayer.on("load", () => {
    window.__platesLoaded = true;
    updateLayerStatus();
  });
  plateLayer.on("requesterror", (error) => {
    console.warn("Plate boundary layer failed", error);
    els.layerStatus.innerHTML = "<strong>Layer warning:</strong> earthquake and historical layers are active, but ArcGIS plate boundaries could not be reached from this browser.";
  });
}

function addVolcanoes() {
  const icon = L.divIcon({
    className: "",
    html: '<div class="volcano-icon"></div>',
    iconSize: [30, 28],
    iconAnchor: [15, 14],
    popupAnchor: [0, -13]
  });

  volcanoes.forEach(([name, lat, lon, country, note]) => {
    L.marker([lat, lon], { icon })
      .bindPopup(`
        <div class="popup-title">${name}</div>
        <div class="popup-grid">
          <span>Country</span><strong>${country}</strong>
          <span>Activity</span><strong>${note}</strong>
          <span>Reference</span><strong>Smithsonian GVP / observatory reports</strong>
        </div>
      `)
      .addTo(volcanoLayer);
  });
}

function applyLayerToggles() {
  if (els.toggleLive.checked && !map.hasLayer(liveLayer)) liveLayer.addTo(map);
  if (!els.toggleLive.checked && map.hasLayer(liveLayer)) map.removeLayer(liveLayer);

  if (els.toggleHistorical.checked && !map.hasLayer(historyLayer)) historyLayer.addTo(map);
  if (!els.toggleHistorical.checked && map.hasLayer(historyLayer)) map.removeLayer(historyLayer);

  if (els.toggleVolcanoes.checked && !map.hasLayer(volcanoLayer)) volcanoLayer.addTo(map);
  if (!els.toggleVolcanoes.checked && map.hasLayer(volcanoLayer)) map.removeLayer(volcanoLayer);

  if (plateLayer) {
    if (els.togglePlates.checked && !map.hasLayer(plateLayer)) plateLayer.addTo(map);
    if (!els.togglePlates.checked && map.hasLayer(plateLayer)) map.removeLayer(plateLayer);
  }
  updateLayerStatus();
}

els.magnitudeFilter.addEventListener("change", () => {
  minMag = Number(els.magnitudeFilter.value);
  renderQuakes();
});

els.historyType.addEventListener("change", () => {
  historyType = els.historyType.value;
  renderHistory();
});

els.yearRange.addEventListener("input", () => {
  maxHistoryYear = Number(els.yearRange.value);
  els.yearLabel.textContent = `1900-${maxHistoryYear}`;
  renderHistory();
});

[els.toggleLive, els.toggleHistorical, els.toggleVolcanoes, els.togglePlates].forEach((input) => {
  input.addEventListener("change", applyLayerToggles);
});

document.querySelectorAll(".tab").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-selected", item === button ? "true" : "false");
    });
    activeTab = button.dataset.tab;
    renderFeed();
  });
});

els.refresh.addEventListener("click", loadQuakes);
addPlateBoundaries();
addVolcanoes();
renderHistory();
loadQuakes();
refreshTimer = setInterval(loadQuakes, REFRESH_MS);
window.addEventListener("beforeunload", () => clearInterval(refreshTimer));
setTimeout(() => map.invalidateSize(), 250);
