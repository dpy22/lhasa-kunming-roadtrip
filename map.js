(() => {
  if (!window.L || typeof tripMapData === "undefined") return;

  const { bounds: terrainBounds, days, points, paths } = tripMapData;
  const frame = document.querySelector("#map-frame");
  const picker = document.querySelector("#map-day");
  const list = document.querySelector("#map-list");
  const listTitle = document.querySelector("#map-list-title");
  const dayLink = document.querySelector("#map-day-link");
  const kinds = { stop: "起终点与住宿", waypoint: "经停", sight: "景点" };
  const labels = { lhasa: "top", linzhi: "bottom", bomi: "top", medog: "bottom", basu: "top", zuogong: "right", yanjing: "left", shangrila: "left", lijiang: "right", dali: "top", nanjian: "bottom", kunmingvia: "top", huize: "top", qujing: "right", station: "bottom" };
  const secondaryOverviewLabels = new Set(["basu", "zuogong", "yanjing"]);
  const cards = [...document.querySelectorAll(".day")].map((card) => {
    const date = card.querySelector("time").dateTime;
    return { id: card.id, date, shortDate: date.slice(5).replace("-", "."), title: card.querySelector("h4").textContent };
  });

  for (const day of cards) {
    picker.add(new Option(`${day.shortDate} · ${day.title}`, day.id));
  }

  frame.hidden = false;
  document.querySelector("#map-fallback").hidden = true;

  const map = L.map("trip-map", {
    maxBounds: terrainBounds,
    maxBoundsViscosity: 0.8,
    minZoom: 4,
    maxZoom: 14,
    zoomSnap: 0.25,
    zoomControl: false,
    scrollWheelZoom: false,
    attributionControl: false,
    preferCanvas: true,
  });
  const relief = L.imageOverlay("assets/trip-relief.webp", terrainBounds, { interactive: false }).addTo(map);
  map.on("zoomend", () => relief.setOpacity(Math.max(0.22, Math.min(1, 1 - (map.getZoom() - 7.25) * 0.28))));
  L.control.zoom({ zoomInTitle: "放大", zoomOutTitle: "缩小" }).addTo(map);
  L.control.scale({ imperial: false }).addTo(map);
  L.control.attribution({ prefix: false }).addTo(map).addAttribution(
    '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a> · <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a> · <a href="https://www.naturalearthdata.com/">Natural Earth</a>',
  );

  const routeLayer = L.layerGroup().addTo(map);
  const markerLayer = L.layerGroup().addTo(map);
  const markers = new Map();
  const pointDays = new Map(Object.keys(points).map((id) => [id, []]));
  for (const day of cards) {
    for (const id of days[day.id].points) pointDays.get(id).push(day);
  }

  let visibleBounds;

  function popupFor(id, point, dayId) {
    const popup = document.createElement("div");
    popup.className = "map-popup";
    const title = document.createElement("strong");
    title.textContent = point.name;
    popup.append(title);

    if (point.note) {
      const note = document.createElement("p");
      note.textContent = point.note;
      popup.append(note);
    }

    for (const day of pointDays.get(id)) {
      if (dayId !== "all" && day.id !== dayId) continue;
      const link = document.createElement("a");
      link.href = `#${day.id}`;
      link.textContent = `${day.shortDate} 行程`;
      popup.append(link);
    }
    return popup;
  }

  function addPoint(id, dayId) {
    const point = points[id];
    const marker = L.marker(point.coords, {
      icon: L.divIcon({ className: `map-pin map-pin-${point.kind}`, html: '<span aria-hidden="true"></span>', iconSize: [24, 24] }),
      title: point.name,
      alt: point.name,
    }).bindPopup(popupFor(id, point, dayId), { maxWidth: 260 });
    marker.addTo(markerLayer);
    markers.set(id, marker);
    if (point.kind === "stop" || point.short) {
      const className = dayId === "all" && secondaryOverviewLabels.has(id) ? "map-name map-name-secondary" : "map-name";
      marker.bindTooltip(point.short || point.name, { permanent: true, direction: labels[id], offset: [0, 0], className });
    } else {
      marker.bindTooltip(point.name, { direction: "top", offset: [0, -6], className: "map-place-label" });
    }
    visibleBounds.extend(point.coords);
  }

  function listButton(action) {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "map-list-button";
    button.addEventListener("click", action);
    item.append(button);
    list.append(item);
    return button;
  }

  function showDirectory(dayId, pointIds) {
    list.replaceChildren();
    list.scrollTop = 0;
    const wholeTrip = dayId === "all";
    listTitle.textContent = wholeTrip ? "每日路线" : "经停与景点";
    dayLink.hidden = wholeTrip;
    if (!wholeTrip) dayLink.href = `#${dayId}`;

    if (wholeTrip) {
      for (const day of cards) {
        const button = listButton(() => {
          showDay(day.id);
          picker.focus({ preventScroll: true });
        });
        const time = document.createElement("time");
        time.dateTime = day.date;
        time.textContent = day.shortDate;
        button.append(time, day.title);
      }
      return;
    }

    for (const id of pointIds) {
      const point = points[id];
      const button = listButton(() => {
        const marker = markers.get(id);
        map.setView(marker.getLatLng(), Math.max(map.getZoom(), 11.5), { animate: false });
        marker.openPopup();
      });
      const symbol = document.createElement("i");
      symbol.className = `map-symbol map-symbol-${point.kind}`;
      symbol.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.className = "map-stop-name";
      const kind = document.createElement("small");
      kind.textContent = point.note || kinds[point.kind];
      label.append(point.name, kind);
      button.append(symbol, label);
    }
  }

  function showDay(dayId) {
    picker.value = dayId;
    map.closePopup();
    routeLayer.clearLayers();
    markerLayer.clearLayers();
    markers.clear();
    visibleBounds = L.latLngBounds();

    const day = days[dayId];
    const pathIds = day ? day.paths : Object.keys(paths);
    const pointIds = day ? day.points : Object.keys(points);
    for (const id of pathIds) {
      const path = paths[id];
      const line = L.polyline(path.coords, { color: "#fffefa", weight: 6, interactive: false, smoothFactor: 0.7 }).addTo(routeLayer);
      L.polyline(path.coords, { color: "#24654e", weight: 3.3, interactive: false, smoothFactor: 0.7 }).addTo(routeLayer);
      visibleBounds.extend(line.getBounds());
    }
    for (const id of pointIds) addPoint(id, dayId);
    map.fitBounds(visibleBounds, { paddingTopLeft: [26, 37], paddingBottomRight: [42, 42], maxZoom: 11.5, animate: false });
    showDirectory(dayId, pointIds);
  }

  picker.addEventListener("change", () => showDay(picker.value));
  document.querySelector("#map-fit").addEventListener("click", () => showDay("all"));
  new ResizeObserver(() => map.invalidateSize({ pan: false })).observe(frame);
  showDay("all");
})();
