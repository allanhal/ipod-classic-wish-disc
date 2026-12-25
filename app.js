const ALBUMS = [
  { artist: "Racionais MC's", title: "Cores & Valores", format: "Vinyl", genres: ["Gangsta", "Conscious"],
    cover: "https://i.discogs.com/IZoBAhs7_2TbfYs7-ZJeZxWHeHuSkRHlu35upd9GwW8/rs:fit/g:sm/q:90/h:600/w:594/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI0NzYw/MTA2LTE2NjUyNDU2/NzQtOTU1My5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/24760106-Racionais-Cores-Valores" },
  { artist: "Baco Exu Do Blues", title: "Bluesman", format: "Vinyl", genres: ["Trap", "Bass Music", "Rhythm & Blues", "Favela Funk"],
    cover: "https://i.discogs.com/wYMxqYJ_8Ui5TzhIQHeywqevOlXpBAGLaFVYj0pcQCk/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEzOTUz/NDYxLTE1NjY4Njk3/MDEtODE5Ny5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/13953461-Baco-Exu-Do-Blues-Bluesman" },
  { artist: "Emicida", title: "O Glorioso Retorno De Quem Nunca Esteve Aqui", format: "Vinyl", genres: ["Conscious", "MPB", "Pop Rap"],
    cover: "https://i.discogs.com/6rvPaPmW884fcBnzGwt3_r4sbQADgXXvRFnCAZknf-o/rs:fit/g:sm/q:90/h:320/w:320/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTY1Mjgx/NTktMTQyMTI5Nzgx/Ny0xNzcxLmpwZWc.jpeg",
    discogs: "https://www.discogs.com/release/6528159-Emicida-O-Glorioso-Retorno-De-Quem-Nunca-Esteve-Aqui" },
  { artist: "Kendrick Lamar", title: "Damn.", format: "Vinyl", genres: ["Conscious"],
    cover: "https://i.discogs.com/rKFmsNag6lSOzDCbGZmWXMalB1QxnVTnSq7_HU1zWcg/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI1Njgz/ODIwLTE2NzMyODgy/OTUtNzQ5Mi5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/25683820-Kendrick-Lamar-Damn" },
  { artist: "Eminem", title: "Curtain Call: The Hits", format: "Vinyl", genres: ["Gangsta"],
    cover: "https://i.discogs.com/vE1aazdVwuFaX77FU_bXOGZfTNkfPF_eb5BqJuFEQfQ/rs:fit/g:sm/q:90/h:600/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTM0MTk3/OTMtMTUwMTM4MDkz/MC0xMTMwLmpwZWc.jpeg",
    discogs: "https://www.discogs.com/release/3419793-Eminem-Curtain-Call-The-Hits" },
  { artist: "B.B. King & Eric Clapton", title: "Riding With The King", format: "Vinyl", genres: ["Blues Rock"],
    cover: "https://i.discogs.com/iBBJnpmbp4zTdmtljB0INLKgvWAJcZg36OmSPcgw5bw/rs:fit/g:sm/q:90/h:588/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTk4MTc5/NS0xMTgwNDQ2NzA5/LmpwZWc.jpeg",
    discogs: "https://www.discogs.com/release/981795-BB-King-Eric-Clapton-Riding-With-The-King" },
  { artist: "Péricles", title: "Feito Pra Durar", format: "Vinyl", genres: ["Samba"],
    cover: "https://i.discogs.com/pw4pN8Qbk9kOiUiCJvVFyza3byZ3aBLTpIUCMI196gg/rs:fit/g:sm/q:90/h:594/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI1NjAy/MDg4LTE2NzIzMTky/NDgtNDU5MS5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/25602088-P%C3%A9ricles-Feito-Pra-Durar" },
  { artist: "Legião Urbana", title: "Música P/ Acampamentos", format: "Vinyl", genres: ["Pop Rock", "Punk", "Synth-pop"],
    cover: "https://i.discogs.com/INyu-41M6YpdOJ1mrsdxHA4CMo-JEMa1SeSFAFg3BMM/rs:fit/g:sm/q:90/h:595/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE1Mjk0/NTItMTU4NjkwMzky/My03OTU1LmpwZWc.jpeg",
    discogs: "https://www.discogs.com/release/1529452-Legi%C3%A3o-Urbana-M%C3%BAsica-P-Acampamentos" },
  { artist: "Childish Gambino", title: "This Is America", format: "Vinyl", genres: ["Gospel", "Trap", "Conscious"],
    cover: "https://i.discogs.com/vRS-7rVSYNM6959p0-cEW6u88-fgDLq0TOiCUGphBb4/rs:fit/g:sm/q:90/h:482/w:481/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTE0NDUx/Mjg3LTE1OTA3ODM2/ODMtMzYzOC5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/14451287-Childish-Gambino-This-Is-America" },
  { artist: "Criolo & Emicida", title: "Ao Vivo", format: "CD", genres: ["Pop Rap"],
    cover: "https://i.discogs.com/f-uHfk2a1QzNIB36_pE94E30GTfRddiJRQogv9iM6z4/rs:fit/g:sm/q:90/h:541/w:600/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTYzMDIy/NTYtMTQyMTI5Nzgx/Ny0xNzcxLmpwZWc.jpeg",
    discogs: "https://www.discogs.com/release/6302256-Criolo-Emicida-Ao-Vivo" },
  { artist: "The Fevers", title: "Meus Momentos", format: "CD", genres: ["MPB"],
    cover: "https://i.discogs.com/PGR3ko20Dv1zmWM7V9zZqdaT5JoErgw2IKd2YjJj8FI/rs:fit/g:sm/q:90/h:550/w:548/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTEyMjYx/OTI1LTE1NTM4OTIx/NTktMzEwOC5qcGVn.jpeg",
    discogs: "https://www.discogs.com/release/12261925-The-Fevers-Meus-Momentos" },
];

const lcd = document.getElementById("lcd");
const surface = document.getElementById("surface");
const viewLabel = document.getElementById("viewLabel");
const positionLabel = document.getElementById("positionLabel");
const letterEl = document.getElementById("letterIndicator");

let view = "coverflow"; // "split" | "coverflow" — Cover Flow is the home view
let filter = "All";
let selected = 0;
let scrollY = 0; // continuous vertical scroll (split)
let isSelected = false; // active cover flipped to its backside (CoverFlow's selectedAlbum)
let playing = false; // CoverFlow's playingAlbum: Select on the backside enters Now Playing
let wheelAccum = 0;
let wheelScrolled = false; // ClickWheel handlePanEnd: a press after a wheel tick is not a click
let lastWheelAt = 0, wheelVelocity = 0, wheelDir = 0, lastTickDir = 0; // reference ClickWheel: EMA velocity (ticks/sec), reset on direction change / >250ms gap
let letterTimer = null;
let backsideIndex = 0; // reference BacksideContent's SelectableList activeIndex

const ROW_H = 56;
const HEADER_H = 86;

// Exact offset formula from tvillarete/ipod-classic-js AlbumCover.getOffsetPx
function getOffsetPx(offset, midpoint) {
  if (offset === 0) return 0;
  const val = midpoint - 46 + offset * 48;
  return val + (offset < 0 ? -48 : 24);
}

function filtered() {
  return filter === "All" ? ALBUMS : ALBUMS.filter(a => a.format === filter);
}
function clampSelected() {
  selected = Math.max(0, Math.min(selected, filtered().length - 1));
}
function clampScrollY() {
  const max = Math.max(0, filtered().length * ROW_H - (lcd.clientHeight - 60 - HEADER_H));
  scrollY = Math.min(Math.max(scrollY, 0), max);
}
function clampScrollX() { /* Cover Flow steps discretely; no continuous scrollX */ }

// Fast-scroll letter indicator (Apple's accelerated scrolling)
function showLetter() {
  const a = filtered()[selected];
  if (!a) return;
  letterEl.textContent = a.artist.charAt(0).toUpperCase();
  letterEl.classList.add("show");
  clearTimeout(letterTimer);
  letterTimer = setTimeout(() => letterEl.classList.remove("show"), 650);
}

let cfContainer = null; // persistent Cover Flow container (reference reuses DOM nodes, so transform transitions animate)
let cfEls = new Map(); // index -> cover element
let cfInnerKey = new Map(); // index -> innerHTML state key (skip rebuild when unchanged, preserving backside scroll)
let cfFooter = null, cfFooterKey = ""; // persistent Info/NowPlaying footer (reference AnimatePresence fades only on change)
let backsideMountAt = 0, prevFlippedIndex = -1; // index of the cover that was flipped last render; its backside gets a fadeScale exit when it leaves that state

function render() {
  clampSelected();
  const list = filtered();

  if (view === "split") {
    if (cfFooter) { cfFooter.remove(); cfFooter = null; cfFooterKey = ""; }
    cfContainer = null; cfEls.clear(); cfInnerKey.clear();
    viewLabel.textContent = "Albums";
    positionLabel.textContent = `${selected + 1} / ${list.length}`;
    const a = list[selected];
    surface.innerHTML = `
      <div class="split">
        <div class="split-list">
          <div class="split-head">
            <h2>Wish Disc — ${filter === "All" ? "All Albums" : filter}</h2>
            <div class="filter-row">
              ${["All","Vinyl","CD"].map(f => `<button class="${f===filter?"active":""}" data-filter="${f}">${f}</button>`).join("")}
            </div>
          </div>
          <div class="list-scroll" id="listScroll">
            ${list.map((x,i) => `<div class="row ${i===selected?"selected":""}" data-index="${i}">
              <img class="thumb" src="${x.cover}" alt="${x.title}">
              <div class="meta"><b>${x.artist}</b><span>${x.title}</span></div>
              <span class="format">${x.format.toUpperCase()}</span>
            </div>`).join("")}
          </div>
        </div>
        <div class="split-art">
          <img src="${a.cover}" alt="${a.title}">
          <div class="art-caption"><b>${a.title}</b><span>${a.artist}</span></div>
        </div>
      </div>`;
    document.getElementById("listScroll").style.transform = `translateY(${scrollY * -1}px)`;
    bindSplit();
  } else {
    // Cover Flow — faithful port: covers are absolute, active cover centered at
    // translate3d(midpoint.x - 60, 4px, 20px); sides scale(1.1) translateZ(-65px) rotateY(±70°)
    // Reference: setHeaderTitle("Now Playing") on play, "Cover Flow" on Menu
    viewLabel.textContent = playing ? "Now Playing" : "Cover Flow";
    positionLabel.textContent = `${selected + 1} / ${list.length}`;
    // Reuse the container + cover nodes across renders (reference AlbumCover
    // reuses DOM nodes, so .25s/.3s transform transitions actually animate).
    // Only the info/now-playing sibling is replaced.
    if (!cfContainer || !surface.contains(cfContainer)) {
      cfContainer = document.createElement("div");
      cfContainer.className = "coverflow-container";
      cfEls.clear(); cfInnerKey.clear();
    }
    [...surface.children].forEach(el => { if (el !== cfContainer && el !== cfFooter) el.remove(); });
    if (!surface.contains(cfContainer)) surface.appendChild(cfContainer);
    // Reference updateMidpoint: midpoint from the AlbumsContainer rect
    // (containerRef.getBoundingClientRect()), not the whole LCD.
    const cfRect = cfContainer.getBoundingClientRect();
    const midpoint = { x: cfRect.width / 2, y: cfRect.height / 2 };
    const visible = new Set();
    list.forEach((x, i) => {
      // Reference AlbumCover: isVisible = index > activeIndex - 15 && index < activeIndex + 15 (diff <= 14)
      if (Math.abs(i - selected) > 14) return;
      visible.add(i);
      const offset = getOffsetPx(i - selected, midpoint.x);
      const isActive = i === selected;
      const isPlaying = isActive && isSelected && playing;
      const transform = isPlaying
        ? `translate(${midpoint.x / 9}px, 8px) rotateY(35deg)`
        : isActive
          ? `translate3d(${midpoint.x - 60}px, 4px, 20px) ${isSelected ? "rotateY(-180deg) translateY(25%) scale(0.96)" : ""}`
          : `translateX(${offset}px) scale(1.1) translateZ(-65px) rotateY(${i < selected ? "70deg" : "-70deg"})`;
      // Reference SelectableListItem: Label (track name) + Sublabel (track number),
      // active row gets the arrow icon on the right (arrow_right.svg)
      // Reference BacksideContent: header + SelectableList only — no footer
      // Reference fadeScale exit: when a flipped cover leaves the backside
      // state (unselect or playing), the backside fades/scales out over 0.3s
      // instead of disappearing instantly. Keep it one render, then re-render.
      // Reference AnimatePresence exit: any cover that was flipped last render
      // and is no longer in the flipped state (unselected, playing, or replaced
      // by a side-cover click) keeps its backside for one fadeScale exit.
      const isUnflip = i === prevFlippedIndex && !(isActive && isSelected && !playing);
      const innerKey = `${isActive}|${isSelected}|${playing}|${backsideIndex}|${x.title}|${isUnflip ? 'out' : ''}`;
      let el = cfEls.get(i);
      if (!el) {
        el = document.createElement("div");
        el.dataset.index = i;
        el.addEventListener("click", e => {
          if (dragScrolled || dragDist >= dragPanThreshold || wheelScrolled) { dragDist = 0; dragScrolled = false; wheelScrolled = false; return; }
          // Reference: centerclick acts on the active cover only. A click on a
          // side cover makes that cover active (unselecting any flipped cover),
          // instead of flipping the currently active one.
          if (playing) return; // Reference forwardScroll/backwardScroll block while playingAlbum: a cover press must not unplay or move
          if (isSelected && +el.dataset.index !== selected) return; // Reference forwardScroll/backwardScroll block while selectedAlbum: a side-cover press must not move or unflip
          if (+el.dataset.index !== selected) { isSelected = false; playing = false; moveTo(+el.dataset.index); return; }
          if (isSelected && !playing && surface.querySelector(".backside-list")) {
            // Reference BacksideContent/SelectableList: centerclick plays the
            // currently scrolled track (activeIndex from useSelectableList).
            // A tap on a row does not change the selection — only wheel/drag/
            // keyboard scroll moves it.
            playing = true; render(); return;
          }
          selectCurrent();
        });
        cfEls.set(i, el);
        cfContainer.appendChild(el);
      }
      el.className = `cover-item${isActive ? " selected" : ""}${isPlaying ? " playing" : ""}${isActive && isSelected ? " flipped" : ""}`;
      el.style.zIndex = 1 - Math.abs(i - selected);
      el.style.opacity = (playing && !isActive) ? "0" : "";
      el.style.transform = transform;
      if (cfInnerKey.get(i) !== innerKey) {
        cfInnerKey.set(i, innerKey);
        if (isActive && isSelected && !playing && prevFlippedIndex !== i) backsideMountAt = Date.now(); // backside first mount only (reference mountDelay is one-time)
        // Reference fadeScale mounts once: only the first mount gets the
        // .mount animation; track-index rebuilds keep the panel static.
        const backsideHTML = `<div class="backside${isUnflip ? ' fading-out' : ''}${!isUnflip && prevFlippedIndex !== i ? ' mount' : ''}"><div class="backside-header"><b>${x.title}</b><span>${x.artist}</span></div><div class="backside-list">${x.genres.map((g, gi) => `<div class="${gi === backsideIndex ? "selected-track" : ""}" data-track="${gi}"><div class="track-label"><span class="label">${g}</span><span class="sublabel">${String(gi + 1).padStart(2, "0")}</span></div>${gi === backsideIndex ? '<svg class="track-arrow" aria-hidden="true" viewBox="0 0 24 24"><path fill="white" d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>' : ""}</div>`).join("")}</div></div>`;
        // Reference AlbumCover always renders Artwork; when selected it fades
        // to opacity 0 (0.5s) underneath the Backside overlay, rather than
        // being swapped out. Keep the img in every state.
        el.innerHTML = `<img class="artwork" src="${x.cover}" alt="${x.title}">`
          + (((isActive && isSelected && !playing) || isUnflip) ? backsideHTML : "");
        // Reference BacksideContent remounts fresh: useScrollHandler
        // re-initializes activeIndex to 0 and the list starts at scrollTop 0.
        // Reusing the element would otherwise keep the previous session's
        // scroll position, so reset it on a fresh mount only.
        if (isActive && isSelected && !playing && prevFlippedIndex !== i) {
          const freshList = el.querySelector(".backside-list");
          if (freshList) freshList.scrollTop = 0;
        }
        if (isUnflip) setTimeout(() => { if (!isSelected || playing) render(); }, 320); // clear after fadeScale exit
      }
    });
    cfEls.forEach((el, i) => { if (!visible.has(i)) { el.remove(); cfEls.delete(i); cfInnerKey.delete(i); } });
    // Reuse the footer when nothing it displays changed (reference fades
    // only on album/state change, not on every render).
    const footerKey = `${selected}|${playing}|${backsideIndex}`;
    if (cfFooter && cfFooterKey === footerKey && surface.contains(cfFooter)) {
      // keep existing footer; its fade animation does not replay
    } else {
      // Reference AnimatePresence: keep the outgoing footer for its 0.3s
      // fade-out while the incoming footer fades in, then remove it.
      if (cfFooter && surface.contains(cfFooter)) {
        const outgoing = cfFooter;
        outgoing.classList.add("fading-out");
        setTimeout(() => { if (outgoing.isConnected) outgoing.remove(); }, 320);
      }
      const footer = document.createElement("div");
      if (playing) {
        footer.className = "now-playing";
        // Reference NowPlaying: StatusBar (empty when shuffle/repeat are off),
        // MetadataContainer (70%), then ControlsContainer (30%) with
        // TrackProgress: current-time label, ProgressBar, remaining-time label.
        // No audio is playing here, so both labels are --:-- and percent is 0.
        // Reference Controls: Container (relative, padding 0 MD MD) holding
        // ScrubberContainer (VolumeBar) + MainContainer (TrackProgress), both
        // absolute inset Unit.XS with 0.3s transform transitions. Default
        // useVolumeHandler active=false: VolumeBar hidden translateX(-110%),
        // MainContainer visible. VolumeBar percent is 0 (no volume set).
        footer.innerHTML = `<div class="np-statusbar"></div><div class="np-meta"><div class="np-artwork"><img src="${list[selected].cover}" alt="${list[selected].title} album artwork"></div><div class="np-info"><div class="np-title">${list[selected].genres[backsideIndex] || list[selected].title}</div><div class="np-sub">${list[selected].artist}</div><div class="np-sub">${list[selected].title}</div></div></div><div class="np-controls"><div class="np-volume-wrap"><div class="np-volumebar"><span class="np-vol-icon">◀</span><div class="np-progress np-volume-progress"><div class="np-progress-fill"></div></div><span class="np-vol-icon">▶</span></div></div><div class="np-main"><div class="np-trackprogress"><span class="np-label left">--:--</span><div class="np-progress"><div class="np-progress-fill"></div></div><span class="np-label right">--:--</span></div></div></div>`;
      } else {
        footer.className = "info-container";
        footer.innerHTML = `<h3>${list[selected].title}</h3><h3>${list[selected].artist}</h3>`;
      }
      surface.appendChild(footer);
      cfFooter = footer; cfFooterKey = footerKey;
    }
    // Reference useScrollIntoView (block: "nearest"): scroll only when the
    // active row is not fully visible. Compare bounding rects against the list
    // viewport (offsetTop is relative to .backside, not the scroll container).
    if (isSelected && !playing && Date.now() - backsideMountAt >= 350) {
      const listEl = surface.querySelector(".backside-list");
      const active = surface.querySelector(".backside-list .selected-track");
      if (listEl && active) {
        const lr = listEl.getBoundingClientRect(), ar = active.getBoundingClientRect();
        if (ar.top < lr.top) listEl.scrollTop += ar.top - lr.top;
        else if (ar.bottom > lr.bottom) listEl.scrollTop += ar.bottom - lr.bottom;
      }
    }
    prevFlippedIndex = isSelected && !playing ? selected : -1;
  }

  surface.querySelectorAll("[data-filter]").forEach(b => {
    b.addEventListener("click", () => { filter = b.dataset.filter; selected = 0; scrollY = 0; isSelected = false; render(); });
  });
}

function bindSplit() {
  surface.querySelectorAll(".row").forEach(r => {
    r.addEventListener("click", () => moveTo(+r.dataset.index));
  });
}
function moveTo(index) {
  selected = Math.max(0, Math.min(index, filtered().length - 1));
  if (view === "split") {
    scrollY = selected * ROW_H - (lcd.clientHeight - 60 - HEADER_H) / 2 + ROW_H / 2;
    clampScrollY();
  }
  render();
}
function step(delta, skip = 1) {
  if (isSelected || playing) return; // Cover Flow blocks scrolling while selected / playing
  moveTo(selected + delta * skip);
}

// Reference BacksideContent: while the cover is selected, scroll moves the
// track list (SelectableList), not the cover. Shared by wheel, drag, and keyboard.
function scrollBackside(dir, skip = 1) {
  const max = filtered()[selected].genres.length - 1;
  backsideIndex = Math.max(0, Math.min(backsideIndex + dir * skip, max));
  render();
}

// Scroll: accumulate wheel delta, step per ~40px. Reference ClickWheel velocity:
// raw = 1000/dt (ticks/sec), smoothed (15*prev+raw)/16; reset on direction
// change or gap > VELOCITY_TIMEOUT_MS (250). VELOCITY_SKIP_THRESHOLDS: 0->1, 6->3, 10->5, 14->8.
function skipFromVelocity(v) {
  return v >= 14 ? 8 : v >= 10 ? 5 : v >= 6 ? 3 : 1;
}
function scrollBy(deltaX, deltaY) {
  // Dominant axis: a horizontal wheel spin (deltaX) must step covers the
  // same way a vertical spin (deltaY) does, not be dropped.
  const delta = Math.abs(deltaX) > Math.abs(deltaY) ? deltaX : deltaY;
  const now = Date.now();
  const dir = delta > 0 ? 1 : -1;
  // Reference ClickWheel: direction change discards accumulated delta so a
  // reversed spin does not cancel the previous one.
  if (dir !== wheelDir) wheelAccum = 0;
  wheelDir = dir;
  wheelAccum += delta;
  if (Math.abs(wheelAccum) < 40) return; // no tick yet — velocity untouched
  wheelScrolled = true; // a tick happened: suppress the next press, like hasScrolled
  const stepDir = wheelAccum > 0 ? 1 : -1;
  // Reference ClickWheel velocity is computed only when a tick fires:
  // raw = 1000/dt since the previous tick, EMA (15*prev+raw)/16, reset on
  // direction change or gap > 250ms. Per-event velocity (wheel events fire
  // far faster than ticks) would inflate raw and always skip 8.
  const dt = lastWheelAt === 0 ? 0 : now - lastWheelAt;
  if (stepDir !== lastTickDir || lastWheelAt === 0 || dt > 250) wheelVelocity = 0;
  else if (dt > 0) wheelVelocity = (15 * wheelVelocity + 1000 / dt) / 16;
  lastWheelAt = now; lastTickDir = stepDir;
  const skip = skipFromVelocity(wheelVelocity);
  if (wheelVelocity >= 6) showLetter(); // fast spin only (reference accelerated scrolling)
  wheelAccum = 0;
  if (isSelected && !playing) { // BacksideContent SelectableList (useScrollHandler): velocity skip
    scrollBackside(stepDir, skip);
  } else if (!isSelected && !playing) {
    step(stepDir, 1); // CoverFlow forwardScroll/backwardScroll: exactly ±1, velocity ignored
  }
}

// Drag: one tick per ~40px drag. Velocity skip (EMA 1000/dt, reset on
// direction change or >250ms gap, VELOCITY_SKIP_THRESHOLDS) applies only to
// the backside SelectableList (useScrollHandler); CoverFlow steps exactly ±1.
let dragging = false, dragStart = 0, dragStartX = 0, dragStartY = 0, dragStartScroll = 0, dragDist = 0, dragScrolled = false, lastDragX = 0, lastDragY = 0;
let dragPanThreshold = 5; // ClickWheel PAN_THRESHOLD (mouse) / TOUCH_PAN_THRESHOLD (touch)
let dragLastAt = 0, dragVelocity = 0, dragDir = 0;
let dragAngleThreshold = 15, dragLastAngle = 0, dragStartAngle = 0; // ClickWheel ANGLE_OFFSET_THRESHOLD (mouse) / TOUCH (touch)
function dragStep(dir) {
  const now = Date.now();
  const dt = now - dragLastAt;
  if (dir !== dragDir || dragLastAt === 0 || dt > 250) dragVelocity = 0;
  else if (dt > 0) dragVelocity = (15 * dragVelocity + 1000 / dt) / 16;
  dragLastAt = now; dragDir = dir;
  const skip = skipFromVelocity(dragVelocity);
  if (dragVelocity >= 6) showLetter(); // fast drag only, same gate as wheel
  if (isSelected && !playing) scrollBackside(dir, skip); // backside list: velocity skip
  else step(dir, 1); // CoverFlow: exactly ±1 per drag tick, velocity ignored
}
// Reference getAngleBetweenPoints: Math.round(atan2(...) * 180 / PI) — integer
// degrees, so a delta of exactly the threshold (15°/23°) does not tick.
function angleOf(x, y) {
  const r = lcd.getBoundingClientRect();
  return Math.round(Math.atan2(y - (r.top + r.height / 2), x - (r.left + r.width / 2)) * 180 / Math.PI);
}
function startDrag(x, y, target, pointerType) {
  if (target && target.closest && target.closest("button")) return; // let buttons click normally
  // Reference ClickWheel handlePanStart: touch uses TOUCH_PAN_THRESHOLD (15),
  // other pointer types use PAN_THRESHOLD (5).
  dragPanThreshold = pointerType === "touch" ? 15 : 5;
  dragAngleThreshold = pointerType === "touch" ? 23 : 15; // TOUCH_ANGLE_OFFSET_THRESHOLD / ANGLE_OFFSET_THRESHOLD
  wheelScrolled = false; // a new press starts fresh — only a tick during this press suppresses it
  dragging = true; dragDist = 0; dragScrolled = false; lastDragX = x; lastDragY = y;
  dragStartX = x; dragStartY = y;
  dragStart = view === "coverflow" ? x : y;
  dragStartScroll = scrollY;
  dragLastAngle = dragStartAngle = angleOf(x, y);
}
function dragMove(x, y) {
  if (!dragging) return;
  const d = (view === "coverflow" ? x : y) - dragStart;
  lastDragX = x; lastDragY = y;
  // Reference handlePanEnd uses the FINAL offset (info.offset), not the max
  // excursion: dragDist is the current Euclidean distance from press start.
  dragDist = Math.hypot(x - dragStartX, y - dragStartY);
  if (view === "coverflow") {
    // Reference ClickWheel handlePan: angular pan around the screen centre.
    // getScrollDirection: angleDelta > 0 = clockwise = forwardscroll (+1),
    // < 0 = counter-clockwise = backwardscroll (-1). One tick per threshold
    // (15° mouse / 23° touch); velocity skip only on the backside list.
    const ang = angleOf(x, y);
    // Reference getScrollDirection: raw delta (no ±180 wrap); a delta beyond
    // 2×threshold (a near-full-circle spin) reverses the direction for this tick.
    const delta = ang - dragLastAngle;
    if (Math.abs(delta) > dragAngleThreshold) {
      dragScrolled = true; // hasScrolled: suppresses the press on pan end
      const dir = Math.abs(delta) > dragAngleThreshold * 2 ? (delta > 0 ? -1 : 1) : (delta > 0 ? 1 : -1);
      dragStep(dir);
      dragLastAngle = ang;
    }
    return; // selected/playing covers step only via the angular tick above
  } else {
    scrollY = dragStartScroll - d; clampScrollY();
    selected = Math.round(scrollY / ROW_H);
    if (Math.abs(d) > 120) showLetter();
    render();
  }
}
function endDrag() {
  // Reference ClickWheel handlePanEnd: reset velocity, last tick time, and
  // direction when a pan/wheel press ends, so a later slow spin can't inherit
  // a stale fast-spin velocity (and any accumulated wheel delta is discarded).
  wheelVelocity = 0; lastWheelAt = 0; wheelDir = 0; lastTickDir = 0; wheelAccum = 0;
  dragVelocity = 0; dragLastAt = 0; dragDir = 0;
  if (!dragging) return;
  dragging = false;
  if (view === "split") moveTo(selected);
}

lcd.addEventListener("wheel", e => { e.preventDefault(); scrollBy(e.deltaX, e.deltaY); }, { passive: false });
lcd.addEventListener("pointerdown", e => startDrag(e.clientX, e.clientY, e.target, e.pointerType));
lcd.addEventListener("pointermove", e => dragMove(e.clientX, e.clientY));
lcd.addEventListener("pointerup", endDrag);

// Controls: Menu = back one level, Select = open / flip, Prev/Next = step
function selectCurrent() {
  if (view === "split") { view = "coverflow"; isSelected = false; playing = false; render(); }
  else if (!isSelected) { isSelected = true; backsideIndex = 0; render(); } // flip the active cover to its backside
  else if (!playing) { playing = true; render(); } // Select on the backside = BacksideContent's centerclick -> Now Playing
}
function menuBack() {
  // Reference handleMenuClick: playing -> clear playing only (selected stays, backside returns);
  // a second Menu clears selection. Never clear both in one step.
  if (playing) { playing = false; backsideIndex = 0; render(); } // reference BacksideContent remounts on Menu: useScrollHandler re-initializes to 0
  else if (isSelected) { isSelected = false; render(); } // unselect: flip back to the front cover
  else if (view === "coverflow") { view = "split"; render(); }
  else { view = "coverflow"; render(); } // from the split list, Menu returns to Cover Flow
}
document.getElementById("menuBtn").addEventListener("click", menuBack);
// Prev/Next match keyboard arrows: while the backside is shown they move the
// track list (reference SelectableList), not the cover — step() blocks there.
document.getElementById("prevBtn").addEventListener("click", () => isSelected && !playing ? scrollBackside(-1) : step(-1));
document.getElementById("nextBtn").addEventListener("click", () => isSelected && !playing ? scrollBackside(1) : step(1));
document.getElementById("selectBtn").addEventListener("click", selectCurrent);

// Recompute the midpoint on resize (phones / window resize), otherwise the
// active cover stays at the old desktop position
window.addEventListener("resize", render);

// Keyboard: ↑/↓ or ←/→ scroll, Enter selects, Esc = Menu
document.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); isSelected && !playing ? scrollBackside(1) : step(1); }
  if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); isSelected && !playing ? scrollBackside(-1) : step(-1); }
  if (e.key === "Enter") { e.preventDefault(); selectCurrent(); }
  if (e.key === "Escape") { e.preventDefault(); menuBack(); }
});

render();
