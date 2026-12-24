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

const screen = document.getElementById("screen");
const scrollEl = document.getElementById("screenScroll");
const viewLabel = document.getElementById("viewLabel");
const positionLabel = document.getElementById("positionLabel");
const wheel = document.getElementById("clickWheel");
const wheelCenter = document.getElementById("wheelCenter");
const wheelNotch = document.querySelector(".wheel-notch");

let view = "list";           // "list" | "cover"
let filter = "All";         // "All" | "Vinyl" | "CD"
let scrollY = 0;           // continuous scroll, like the wheel
let selected = 0;          // index within the filtered list
let wheelAngle = 0;

const ROW_H = 56;
const HEADER_H = 74; // list header + filter row

function filtered() {
  return filter === "All" ? ALBUMS : ALBUMS.filter(a => a.format === filter);
}

function clampScroll() {
  const max = Math.max(0, filtered().length * ROW_H - (screen.clientHeight - 34 - HEADER_H));
  scrollY = Math.min(Math.max(scrollY, 0), max);
}

function render() {
  const list = filtered();
  selected = Math.min(selected, Math.max(0, list.length - 1));

  if (view === "list") {
    viewLabel.textContent = filter === "All" ? "Albums" : filter;
    positionLabel.textContent = `${selected + 1} / ${list.length}`;
    const rows = list.map((a, i) => `
      <div class="row ${i === selected ? "selected" : ""}" data-index="${i}">
        <img class="thumb" src="${a.cover}" alt="${a.title}">
        <div class="meta"><b>${a.artist}</b><span>${a.title}</span></div>
        <span class="format">${a.format.toUpperCase()}</span>
      </div>`).join("");

    scrollEl.innerHTML = `
      <div class="view-list">
        <h2>Wish Disc — ${filter === "All" ? "All Albums" : filter}</h2>
        <div class="filter-row">
          ${["All", "Vinyl", "CD"].map(f => `<button class="${f === filter ? "active" : ""}" data-filter="${f}">${f}</button>`).join("")}
        </div>
        ${rows}
      </div>`;
    scrollEl.style.transform = `translateY(${scrollY * -1}px)`;
    // Keep selection visible: if the selected row is scrolled off, the scroll follows it
    // (handled in moveTo).
  } else {
    const a = list[selected];
    if (!a) return;
    viewLabel.textContent = "Cover";
    positionLabel.textContent = `${selected + 1} / ${list.length}`;
    scrollEl.innerHTML = `
      <div class="view-cover">
        <img class="cover" src="${a.cover}" alt="${a.title}">
        <h2>${a.title}</h2>
        <p class="artist">${a.artist}</p>
        <div class="badges">
          <span>${a.format}</span>
          ${a.genres.map(g => `<span>${g}</span>`).join("")}
        </div>
        <a class="discogs" href="${a.discogs}" target="_blank" rel="noopener">View on Discogs ↗</a>
        <div class="nav">
          <button id="prevBtn">◀ Prev</button>
          <button id="nextBtn">Next ▶</button>
        </div>
      </div>`;
    scrollEl.style.transform = "";
  }

  // Bind row/filter/nav clicks
  scrollEl.querySelectorAll(".row").forEach(r => {
    r.addEventListener("click", () => moveTo(+r.dataset.index));
  });
  scrollEl.querySelectorAll("[data-filter]").forEach(b => {
    b.addEventListener("click", () => { filter = b.dataset.filter; selected = 0; scrollY = 0; render(); });
  });
  const prev = document.getElementById("prevBtn");
  const next = document.getElementById("nextBtn");
  if (prev) prev.addEventListener("click", () => step(-1, true));
  if (next) next.addEventListener("click", () => step(1, true));
}

// Move selection by one step, scrolling the list to keep the selected row in view
function moveTo(index) {
  const list = filtered();
  selected = Math.max(0, Math.min(index, list.length - 1));
  scrollY = selected * ROW_H - (screen.clientHeight - 34 - HEADER_H) / 2 + ROW_H / 2;
  clampScroll();
  render();
}

function step(delta, stayInCover = false) {
  if (view === "list") {
    moveTo(selected + delta);
  } else if (stayInCover) {
    moveTo(selected + delta); // re-renders cover with new selection
  }
}

// Wheel scrolling: one row per ~40px of wheel delta, with a smooth scroll
let wheelAccum = 0;
function scrollBy(delta) {
  wheelAccum += delta;
  wheelAngle += delta * 0.12;
  wheelNotch.style.transform = `translateX(-50%) rotate(${wheelAngle}deg)`;
  if (view !== "list") return;
  if (Math.abs(wheelAccum) < 40) return;
  const dir = wheelAccum > 0 ? 1 : -1;
  wheelAccum = 0;
  moveTo(selected + dir);
}

screen.addEventListener("wheel", e => {
  e.preventDefault();
  scrollBy(e.deltaY);
}, { passive: false });

wheel.addEventListener("wheel", e => {
  e.preventDefault();
  scrollBy(e.deltaY);
}, { passive: false });

// Drag on the screen / wheel: vertical drag = scroll
let dragging = false, dragStartY = 0, dragStartScroll = 0;
function startDrag(y) {
  dragging = true;
  dragStartY = y;
  dragStartScroll = scrollY;
  wheel.classList.add("dragging");
}
function dragMove(y) {
  if (!dragging || view !== "list") return;
  const dy = y - dragStartY;
  scrollY = dragStartScroll - dy; // drag down = scroll up, like a finger on the wheel
  clampScroll();
  selected = Math.round(scrollY / ROW_H);
  scrollEl.style.transform = `translateY(${scrollY * -1}px)`;
  positionLabel.textContent = `${selected + 1} / ${filtered().length}`;
  // Mark the row nearest the scroll position as selected (re-render only on release)
}
function endDrag() {
  if (!dragging) return;
  dragging = false;
  wheel.classList.remove("dragging");
  moveTo(selected);
}

screen.addEventListener("pointerdown", e => startDrag(e.clientY));
screen.addEventListener("pointermove", e => dragMove(e.clientY));
screen.addEventListener("pointerup", endDrag);
wheel.addEventListener("pointerdown", e => startDrag(e.clientY));
wheel.addEventListener("pointermove", e => dragMove(e.clientY));
wheel.addEventListener("pointerup", endDrag);

// Center click / Select: open cover, or go back if already in cover
function selectCurrent() {
  if (view === "list") {
    view = "cover";
    render();
  } else {
    view = "list";
    render();
  }
}
wheelCenter.addEventListener("click", selectCurrent);
document.getElementById("selectBtn").addEventListener("click", selectCurrent);

document.getElementById("backBtn").addEventListener("click", () => {
  if (view === "cover") { view = "list"; render(); }
});

// Keyboard: classic iPod behaviour
document.addEventListener("keydown", e => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    step(e.key === "ArrowDown" ? 1 : -1);
  }
  if (e.key === "Enter") { e.preventDefault(); selectCurrent(); }
  if (e.key === "Escape" && view === "cover") { view = "list"; render(); }
});

render();
