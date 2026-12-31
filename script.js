/*
 * Happy New Year 2027 — friends memory wall
 * -------------------------------------------------------------
 * The photo list lives in assets/memories.csv. Add one row per photo
 * in the spreadsheet, export it as CSV, and upload the CSV plus images.
 * The 20 illustrated entries below are a starter fallback only.
 * No per-photo JavaScript editing, backend, or build step is required.
 */

const SHUFFLE_ON_LOAD = true;

const placeholderMemories = [
  { id: "m01", src: "assets/placeholders/memory-01.svg", name: "Friend 01", caption: "The beginning of a good story", note: "A little placeholder for a memory from 2026.", tag: "THE GOOD DAYS" },
  { id: "m02", src: "assets/placeholders/memory-02.svg", name: "Friend 02", caption: "A day worth remembering", note: "Replace this note with a funny line or a little story.", tag: "LITTLE MOMENTS" },
  { id: "m03", src: "assets/placeholders/memory-03.svg", name: "Friend 03", caption: "Somewhere between plans and laughter", note: "A small reminder of the moments that made the year.", tag: "2026 MEMORIES" },
  { id: "m04", src: "assets/placeholders/memory-04.svg", name: "Friend 04", caption: "The kind of chaos we like", note: "Add a short memory or an inside joke here.", tag: "OUR KIND OF CHAOS" },
  { id: "m05", src: "assets/placeholders/memory-05.svg", name: "Friend 05", caption: "One for the camera roll", note: "A little placeholder for a memory from 2026.", tag: "SAVED MOMENT" },
  { id: "m06", src: "assets/placeholders/memory-06.svg", name: "Friend 06", caption: "A familiar kind of happiness", note: "Replace this note with a funny line or a little story.", tag: "GOOD COMPANY" },
  { id: "m07", src: "assets/placeholders/memory-07.svg", name: "Friend 07", caption: "No special occasion needed", note: "A small reminder of the moments that made the year.", tag: "JUST BECAUSE" },
  { id: "m08", src: "assets/placeholders/memory-08.svg", name: "Friend 08", caption: "A little bit of everything", note: "Add a short memory or an inside joke here.", tag: "ALL THE LITTLE THINGS" },
  { id: "m09", src: "assets/placeholders/memory-09.svg", name: "Friend 09", caption: "The photo we had to keep", note: "A little placeholder for a memory from 2026.", tag: "KEEP THIS ONE" },
  { id: "m10", src: "assets/placeholders/memory-10.svg", name: "Friend 10", caption: "One more reason to smile", note: "Replace this note with a funny line or a little story.", tag: "SMALL JOYS" },
  { id: "m11", src: "assets/placeholders/memory-11.svg", name: "Friend 11", caption: "A moment in the middle of it all", note: "A small reminder of the moments that made the year.", tag: "IN BETWEEN" },
  { id: "m12", src: "assets/placeholders/memory-12.svg", name: "Friend 12", caption: "The days went by too quickly", note: "Add a short memory or an inside joke here.", tag: "TIME FLIES" },
  { id: "m13", src: "assets/placeholders/memory-13.svg", name: "Friend 13", caption: "An ordinary day, an extra memory", note: "A little placeholder for a memory from 2026.", tag: "ORDINARY MAGIC" },
  { id: "m14", src: "assets/placeholders/memory-14.svg", name: "Friend 14", caption: "Good people, better stories", note: "Replace this note with a funny line or a little story.", tag: "GOOD PEOPLE" },
  { id: "m15", src: "assets/placeholders/memory-15.svg", name: "Friend 15", caption: "A frame full of familiar faces", note: "A small reminder of the moments that made the year.", tag: "FAMILIAR FACES" },
  { id: "m16", src: "assets/placeholders/memory-16.svg", name: "Friend 16", caption: "A little snapshot of us", note: "Add a short memory or an inside joke here.", tag: "A SNAPSHOT" },
  { id: "m17", src: "assets/placeholders/memory-17.svg", name: "Friend 17", caption: "A story that deserves a replay", note: "A little placeholder for a memory from 2026.", tag: "REPLAY PLEASE" },
  { id: "m18", src: "assets/placeholders/memory-18.svg", name: "Friend 18", caption: "The kind of day we talk about", note: "Replace this note with a funny line or a little story.", tag: "TALK ABOUT IT" },
  { id: "m19", src: "assets/placeholders/memory-19.svg", name: "Friend 19", caption: "One last look at 2026", note: "A small reminder of the moments that made the year.", tag: "UNTIL NEXT TIME" },
  { id: "m20", src: "assets/placeholders/memory-20.svg", name: "Friend 20", caption: "More memories are on the way", note: "This spot is ready for another friend's photo.", tag: "TO BE CONTINUED" }
];

// Fisher–Yates shuffle: unbiased and independent of the original list order.
function shuffledCopy(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}


/* --------------------------- Spreadsheet data --------------------------- */
// This small CSV reader supports commas, quotes, and line breaks inside cells.
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  const source = text.replace(/^\uFEFF/, ""); // Remove Excel's UTF-8 BOM.

  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (inQuotes) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field.length === 0) {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  row.push(field);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  return rows;
}

function memoriesFromCsv(csvText) {
  const rows = parseCsv(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map((header) => header.trim().toLowerCase());
  const column = (name) => headers.indexOf(name);
  const read = (cells, name) => {
    const index = column(name);
    return index >= 0 ? String(cells[index] ?? "").trim() : "";
  };

  return rows.slice(1).map((cells, index) => {
    const filename = read(cells, "photo_filename");
    if (!filename) return null; // Ignore unused blank rows in the spreadsheet.

    // Usually the spreadsheet contains only a filename. A project-relative
    // path is also accepted if one is pasted into the cell.
    const src = /^(https?:\/\/|\/|assets\/)/i.test(filename)
      ? filename
      : `assets/photos/${filename}`;
    const slug = filename.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "photo";

    return {
      id: `sheet-${index + 1}-${slug}`,
      src,
      name: read(cells, "friend_name") || "A friend",
      caption: read(cells, "caption") || "A little moment from 2026",
      note: read(cells, "note"),
      tag: read(cells, "tag") || "2026 MEMORIES"
    };
  }).filter(Boolean);
}

async function loadMemories() {
  try {
    const response = await fetch("assets/memories.csv", { cache: "no-cache" });
    if (!response.ok) throw new Error(`Could not load assets/memories.csv (${response.status})`);
    const csvText = await response.text();
    const fromSheet = memoriesFromCsv(csvText);
    if (fromSheet.length) {
      console.info(`Loaded ${fromSheet.length} photo memories from assets/memories.csv.`);
      return fromSheet;
    }
    console.info("No completed spreadsheet rows found; showing the starter placeholders.");
  } catch (error) {
    // Most browsers block fetch from file:// pages. A local web server or
    // GitHub Pages serves the CSV normally.
    console.warn("Using starter placeholders because the photo spreadsheet could not be loaded.", error);
  }
  return placeholderMemories;
}

let orderedMemories = [];
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const modulo = (value, length) => ((value % length) + length) % length;
const pad = (value) => String(value).padStart(2, "0");

function makeImage(memory, { alt = "", loading = "lazy" } = {}) {
  const image = document.createElement("img");
  image.src = memory.src;
  image.alt = alt;
  image.loading = loading;
  image.decoding = "async";
  image.draggable = false;
  image.addEventListener("error", () => {
    // If a photo path is mistyped, use a bundled fallback instead of a broken icon.
    image.src = "assets/placeholders/fallback.svg";
  }, { once: true });
  return image;
}

function createMemoryButton(memory, index, className, ariaLabel) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = className;
  button.setAttribute("aria-label", ariaLabel || `Open ${memory.name}: ${memory.caption}`);
  button.dataset.memoryId = memory.id;
  button.dataset.index = String(index);
  button.append(makeImage(memory, { alt: `${memory.name} — ${memory.caption}` }));
  return button;
}

/* -------------------------- Rolling wall -------------------------- */
function createMarqueeTrack(rowMemories, rowNumber) {
  const track = document.createElement("div");
  track.className = "marquee-track";
  track.setAttribute("aria-hidden", "true");
  rowMemories.forEach((memory, index) => {
    const card = document.createElement("div");
    card.className = "marquee-card";
    card.style.setProperty("--tilt", `${(((index + rowNumber) % 5) - 2) * 0.8}deg`);
    card.append(makeImage(memory, { alt: "", loading: "lazy" }));
    track.append(card);
  });
  return track;
}

function buildMarqueeRow(element, rowMemories, rowNumber) {
  const row = $(element);
  row.replaceChildren();
  const track = createMarqueeTrack(rowMemories, rowNumber);
  row.append(track);

  // Repeat the same sequence until one track is comfortably wider than the viewport.
  // Then clone it once; -50% is therefore always an exact seamless loop.
  const targetWidth = Math.max(window.innerWidth * 1.25, 760);
  let safety = 0;
  while (row.scrollWidth < targetWidth && safety < 12) {
    row.append(createMarqueeTrack(rowMemories, rowNumber));
    safety += 1;
  }
  const setTracks = [...row.children];
  setTracks.forEach((set) => row.append(set.cloneNode(true)));
}

function renderMarquee() {
  if (!orderedMemories.length) return;
  const top = orderedMemories.filter((_, index) => index % 2 === 0);
  const bottom = orderedMemories.filter((_, index) => index % 2 !== 0);
  buildMarqueeRow("#marquee-top", top.length ? top : orderedMemories, 1);
  buildMarqueeRow("#marquee-bottom", bottom.length ? bottom : orderedMemories, 2);
}

/* -------------------------- Polaroid wall -------------------------- */
function stableHash(text) {
  let value = 0;
  for (let i = 0; i < text.length; i += 1) value = (value * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(value);
}

function renderPolaroidWall() {
  const grid = $("#polaroid-grid");
  const fragment = document.createDocumentFragment();
  orderedMemories.forEach((memory, index) => {
    const card = createMemoryButton(memory, index, "polaroid-card");
    const hash = stableHash(memory.id);
    const tilt = ((hash % 51) / 10 - 2.5).toFixed(1);
    const ratio = [".88", ".98", "1.08", ".92", "1.02"][hash % 5];
    card.style.setProperty("--tilt", `${tilt}deg`);
    card.style.setProperty("--photo-ratio", ratio);
    const caption = document.createElement("span");
    caption.className = "polaroid-caption";
    caption.textContent = memory.caption;
    const name = document.createElement("span");
    name.className = "polaroid-name";
    name.textContent = memory.name;
    card.append(caption, name);
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

/* -------------------------- Photo wheel -------------------------- */
let wheelPosition = 0;
let wheelVelocity = 0;
let wheelFrame = 0;
let dragStart = null;
let lastDragY = 0;
let movedDuringDrag = false;
let dragMemoryIndex = null;

function renderWheel() {
  const stage = $("#wheel-stage");
  const items = $("#wheel-items");
  if (!orderedMemories.length) return;

  const length = orderedMemories.length;
  const rounded = Math.round(wheelPosition);
  const fraction = wheelPosition - rounded;
  const stageWidth = stage.clientWidth;
  const centerX = stageWidth * 0.52;
  const centerY = stage.clientHeight * 0.5;
  const slotGap = Math.min(77, stage.clientHeight / 5.1);
  const fragment = document.createDocumentFragment();

  for (let slot = -3; slot <= 3; slot += 1) {
    const relative = slot - fraction;
    const memoryIndex = modulo(rounded + slot, length);
    const memory = orderedMemories[memoryIndex];
    const button = createMemoryButton(memory, memoryIndex, "wheel-photo");
    const x = centerX + Math.pow(relative, 2) * 5.2;
    const y = centerY + relative * slotGap;
    const scale = 1 - Math.min(Math.abs(relative), 4) * 0.065;
    const opacity = clamp(1 - Math.max(0, Math.abs(relative) - 1.7) * 0.28, 0.25, 1);
    const rotation = clamp(relative * -2.1, -8, 8);
    button.style.left = `${x}px`;
    button.style.top = `${y}px`;
    button.style.zIndex = String(10 - Math.round(Math.abs(relative)));
    button.style.opacity = String(opacity);
    button.style.transform = `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`;
    button.classList.toggle("is-current", Math.abs(relative) < 0.5);
    button.tabIndex = Math.abs(relative) < 0.5 ? 0 : -1;
    fragment.append(button);
  }
  items.replaceChildren(fragment);
  const activeIndex = modulo(Math.round(wheelPosition), length);
  $("#wheel-position").textContent = `${pad(activeIndex + 1)} / ${pad(length)}`;
}

function stopWheelInertia() {
  if (wheelFrame) cancelAnimationFrame(wheelFrame);
  wheelFrame = 0;
}

function animateWheelInertia() {
  stopWheelInertia();
  const tick = () => {
    wheelPosition += wheelVelocity;
    wheelVelocity *= 0.93;
    if (Math.abs(wheelVelocity) > 0.002) {
      renderWheel();
      wheelFrame = requestAnimationFrame(tick);
    } else {
      wheelVelocity = 0;
      wheelPosition = Math.round(wheelPosition);
      renderWheel();
      wheelFrame = 0;
    }
  };
  wheelFrame = requestAnimationFrame(tick);
}

function moveWheel(steps) {
  stopWheelInertia();
  wheelVelocity = 0;
  wheelPosition += steps;
  renderWheel();
}

function bindWheel() {
  const stage = $("#wheel-stage");
  stage.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    stopWheelInertia();
    dragStart = event.clientY;
    lastDragY = event.clientY;
    movedDuringDrag = false;
    dragMemoryIndex = event.target.closest(".wheel-photo")?.dataset.index ?? null;
    wheelVelocity = 0;
    stage.classList.add("is-dragging");
    stage.setPointerCapture?.(event.pointerId);
  });

  stage.addEventListener("pointermove", (event) => {
    if (dragStart === null) return;
    const delta = event.clientY - lastDragY;
    if (Math.abs(event.clientY - dragStart) > 6) movedDuringDrag = true;
    wheelPosition -= delta / 75;
    wheelVelocity = -delta / 75;
    lastDragY = event.clientY;
    renderWheel();
  });

  const finishDrag = () => {
    if (dragStart === null) return;
    dragStart = null;
    stage.classList.remove("is-dragging");
    animateWheelInertia();
    // Pointer capture can retarget the browser click to the stage, so handle taps here.
    if (!movedDuringDrag && dragMemoryIndex !== null) {
      stage.dataset.pointerHandled = "true";
      openLightbox(Number(dragMemoryIndex));
      window.setTimeout(() => { delete stage.dataset.pointerHandled; }, 220);
    }
    // A drag should spin, not accidentally open whichever photo was underneath it.
    if (movedDuringDrag) stage.dataset.justDragged = "true";
    window.setTimeout(() => { delete stage.dataset.justDragged; }, 140);
    dragMemoryIndex = null;
  };
  stage.addEventListener("pointerup", finishDrag);
  stage.addEventListener("pointercancel", finishDrag);
  stage.addEventListener("lostpointercapture", finishDrag);

  stage.addEventListener("click", (event) => {
    if (stage.dataset.justDragged === "true" || stage.dataset.pointerHandled === "true") return;
    const button = event.target.closest(".wheel-photo");
    if (!button) return;
    openLightbox(Number(button.dataset.index));
  });

  stage.addEventListener("wheel", (event) => {
    event.preventDefault();
    stopWheelInertia();
    wheelPosition += Math.sign(event.deltaY || event.deltaX) * 0.75;
    renderWheel();
  }, { passive: false });

  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault(); moveWheel(1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault(); moveWheel(-1);
    }
  });

  $("#wheel-prev").addEventListener("click", () => moveWheel(-1));
  $("#wheel-next").addEventListener("click", () => moveWheel(1));
}

/* ----------------------------- Lightbox ----------------------------- */
let activeMemoryIndex = 0;
let lastFocusedElement = null;
let swipeStartX = null;

function updateLightbox() {
  const memory = orderedMemories[modulo(activeMemoryIndex, orderedMemories.length)];
  const image = $("#lightbox-image");
  image.src = memory.src;
  image.alt = `${memory.name} — ${memory.caption}`;
  $("#lightbox-tag").textContent = memory.tag || "A LITTLE MEMORY";
  $("#lightbox-name").textContent = memory.name;
  $("#lightbox-caption").textContent = memory.caption;
  $("#lightbox-note").textContent = memory.note;
  $("#lightbox-counter").textContent = `${pad(activeMemoryIndex + 1)} / ${pad(orderedMemories.length)}`;
}

function openLightbox(index) {
  if (!orderedMemories.length) return;
  activeMemoryIndex = modulo(index, orderedMemories.length);
  lastFocusedElement = document.activeElement;
  updateLightbox();
  const lightbox = $("#lightbox");
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  $("#lightbox-close").focus();
}

function closeLightbox() {
  const lightbox = $("#lightbox");
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
}

function stepLightbox(direction) {
  activeMemoryIndex = modulo(activeMemoryIndex + direction, orderedMemories.length);
  updateLightbox();
}

function bindLightbox() {
  $("#polaroid-grid").addEventListener("click", (event) => {
    const card = event.target.closest(".polaroid-card");
    if (card) openLightbox(Number(card.dataset.index));
  });
  $("#lightbox-close").addEventListener("click", closeLightbox);
  $$("[data-close-lightbox]").forEach((button) => button.addEventListener("click", closeLightbox));
  $("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lightbox-next").addEventListener("click", () => stepLightbox(1));

  document.addEventListener("keydown", (event) => {
    if ($("#lightbox").hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") stepLightbox(-1);
    if (event.key === "ArrowRight") stepLightbox(1);
  });

  const swipeSurface = $("#lightbox-swipe-surface");
  swipeSurface.addEventListener("touchstart", (event) => {
    swipeStartX = event.changedTouches[0].clientX;
  }, { passive: true });
  swipeSurface.addEventListener("touchend", (event) => {
    if (swipeStartX === null) return;
    const delta = event.changedTouches[0].clientX - swipeStartX;
    if (Math.abs(delta) > 45) stepLightbox(delta < 0 ? 1 : -1);
    swipeStartX = null;
  }, { passive: true });
}

/* ----------------------------- Winter snow ----------------------------- */
function createSnow() {
  const layer = $("#snow-layer");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !layer) return;
  const count = window.innerWidth < 600 ? 24 : 42;
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement("span");
    flake.className = "snowflake";
    flake.style.setProperty("--left", `${Math.random() * 100}%`);
    flake.style.setProperty("--size", `${2 + Math.random() * 3.2}px`);
    flake.style.setProperty("--opacity", `${0.25 + Math.random() * 0.55}`);
    flake.style.setProperty("--duration", `${13 + Math.random() * 22}s`);
    flake.style.setProperty("--delay", `${-Math.random() * 32}s`);
    flake.style.setProperty("--drift", `${-35 + Math.random() * 70}px`);
    fragment.append(flake);
  }
  layer.replaceChildren(fragment);
}

/* --------------------------- Background music -------------------------- */
function setupBackgroundMusic() {
  const audio = $("#background-music");
  if (!audio) return;

  // Keep the music gentle. The browser may still block audible autoplay until
  // the visitor interacts with the page; in that case, retry on their first
  // tap, click, touch, or key press.
  audio.volume = 0.38;
  let playPending = false;

  const removeGestureListeners = () => {
    window.removeEventListener("pointerdown", tryPlay);
    window.removeEventListener("touchstart", tryPlay);
    window.removeEventListener("click", tryPlay);
    window.removeEventListener("keydown", tryPlay);
  };

  const tryPlay = () => {
    if (playPending || !audio.paused) return;
    playPending = true;

    const playRequest = audio.play();
    if (playRequest && typeof playRequest.then === "function") {
      playRequest.then(() => {
        playPending = false;
        removeGestureListeners();
      }).catch(() => {
        // Autoplay was blocked (or the MP3 is not in place yet). Keep the
        // listeners so the next genuine visitor interaction can retry.
        playPending = false;
      });
    } else {
      playPending = false;
      removeGestureListeners();
    }
  };

  window.addEventListener("pointerdown", tryPlay, { passive: true });
  window.addEventListener("touchstart", tryPlay, { passive: true });
  window.addEventListener("click", tryPlay, { passive: true });
  window.addEventListener("keydown", tryPlay);
  audio.addEventListener("playing", removeGestureListeners, { once: true });

  // Try immediately when the page opens.
  tryPlay();
}

/* ----------------------------- Start up ----------------------------- */
function renderAll() {
  renderMarquee();
  renderPolaroidWall();
  renderWheel();
}

async function init() {
  setupBackgroundMusic();
  const memories = await loadMemories();
  orderedMemories = SHUFFLE_ON_LOAD ? shuffledCopy(memories) : [...memories];
  if (!orderedMemories.length) return;
  renderAll();
  bindWheel();
  bindLightbox();
  createSnow();

  // Rebuild the rolling rows when viewport size changes so the loop never shows a gap.
  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      renderMarquee();
      renderWheel();
      createSnow();
    }, 160);
  }, { passive: true });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init, { once: true });
} else {
  init();
}
