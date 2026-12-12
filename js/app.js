// ONE PIECE: THE SECOND SUN
// One chapter is shown at a time. Reading position is saved on this device.
const CHAPTERS = [
  { id: 1, title: "The Boy Who Had No Flag", nav: "Beginning", file: "chapters/chapter-01.html" },
  { id: 2, title: "A Boat, a Promise, and a Marine's Warning", nav: "Daybreak", file: "chapters/chapter-02.html" },
  { id: 3, title: "The Harbor After the Storm", nav: "Shells Town", file: "chapters/chapter-03.html" },
  { id: 4, title: "A Light Beyond the Squall", nav: "Gullstone", file: "chapters/chapter-04.html" },
  { id: 5, title: "The Town That Held Its Breath", nav: "Orange Town", file: "chapters/chapter-05.html" },
  { id: 6, title: "The Boy Beneath the Straw Hat", nav: "First Meeting", file: "chapters/chapter-06.html" },
  { id: 7, title: "The Boy Who Told the Sea Lies", nav: "Syrup Village", file: "chapters/chapter-07.html" },
  { id: 8, title: "The Captain Who Believed Every Story", nav: "The Meeting", file: "chapters/chapter-08.html" },
  { id: 9, title: "The Mansion Behind the Quiet Garden", nav: "Kaya's Mansion", file: "chapters/chapter-09.html" },
  { id: 10, title: "The Warning Nobody Wanted", nav: "The Warning", file: "chapters/chapter-10.html" },
  { id: 11, title: "The Shoreline That Would Not Stay Quiet", nav: "The Shoreline", file: "chapters/chapter-11.html" }
];

const LAST_CHAPTER_KEY = "secondSunLastReadChapter";
const PROGRESS_KEY = "secondSunReadingPositions";
let activeChapter = 1;
let saveScrollTimer;

function getSavedChapter() {
  const saved = Number(localStorage.getItem(LAST_CHAPTER_KEY));
  return CHAPTERS.some(chapter => chapter.id === saved) ? saved : 1;
}

function getPositions() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}"); }
  catch { return {}; }
}

function saveReadingPosition() {
  if (!activeChapter) return;
  const positions = getPositions();
  positions[activeChapter] = Math.max(0, window.scrollY);
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(positions));
}

function renderNavigation() {
  const nav = document.getElementById("chapter-tabs");
  nav.innerHTML = CHAPTERS.map(chapter =>
    `<button type="button" data-chapter="${chapter.id}" aria-label="Open chapter ${chapter.id}: ${chapter.title}">
      <small>${String(chapter.id).padStart(2, "0")}</small><span>${chapter.nav}</span>
    </button>`
  ).join("");
  nav.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
    openChapter(Number(button.dataset.chapter), { restorePosition: false });
  }));
}

function updateNavigation() {
  document.querySelectorAll(".chapter-tabs button").forEach(button => {
    const active = Number(button.dataset.chapter) === activeChapter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });
  const current = CHAPTERS.find(chapter => chapter.id === activeChapter);
  document.getElementById("reading-label").textContent = current
    ? `READING CHAPTER ${String(current.id).padStart(2, "0")} · ${current.title}`
    : "YOUR READING PROGRESS";
}

async function openChapter(id, options = {}) {
  const chapter = CHAPTERS.find(item => item.id === id);
  if (!chapter) return;
  if (activeChapter) saveReadingPosition();
  activeChapter = id;
  localStorage.setItem(LAST_CHAPTER_KEY, String(id));
  updateNavigation();

  const content = document.getElementById("chapter-content");
  content.innerHTML = '<div class="loading">Opening your chapter...</div>';
  try {
    const response = await fetch(chapter.file);
    if (!response.ok) throw new Error(`Could not load ${chapter.file} (${response.status})`);
    content.innerHTML = await response.text();
    initializeChapterFeatures();
    const positions = getPositions();
    const targetY = options.restorePosition ? Number(positions[id] || 0) : 0;
    requestAnimationFrame(() => window.scrollTo({ top: targetY, behavior: "auto" }));
    document.getElementById("resume-reading").textContent = "Continue reading";
  } catch (error) {
    content.innerHTML = '<section class="panel load-error"><h3>Story could not load</h3><p></p><p>Refresh the page or check that the chapter files are present.</p></section>';
    content.querySelector(".load-error p").textContent = error.message;
  }
}

function initializeChapterFeatures() {
  // Chapter 2 choice. Preserve the original key for compatibility.
  const choiceButtons = [...document.querySelectorAll(".choice")];
  const custom = document.getElementById("customAction");
  const save = document.getElementById("saveChoice");
  if (custom && save) {
    let selected = "";
    choiceButtons.forEach(button => button.addEventListener("click", () => {
      choiceButtons.forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      selected = button.dataset.choice || "";
      custom.value = "";
    }));
    custom.addEventListener("input", () => {
      if (custom.value.trim()) {
        choiceButtons.forEach(item => item.classList.remove("selected"));
        selected = "custom";
      }
    });
    save.addEventListener("click", () => {
      const action = selected === "custom" ? custom.value.trim() : choiceButtons.find(b => b.dataset.choice === selected)?.textContent.trim();
      const note = document.getElementById("saveNote");
      if (!action) { if (note) note.textContent = "Choose an option or write your own action first."; return; }
      localStorage.setItem("secondSunChapter2Choice", action);
      if (note) note.textContent = "Saved: " + action + " — paste this into ChatGPT when continuing Chapter 2.";
    });
  }

  // Chapter 4 choice. Preserve the original key for compatibility.
  const options4 = [...document.querySelectorAll("[data-ch4]")];
  const custom4 = document.getElementById("customAction4");
  const save4 = document.getElementById("saveChoice4");
  if (custom4 && save4) {
    let selected4 = "";
    options4.forEach(button => button.addEventListener("click", () => {
      options4.forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
      selected4 = button.dataset.ch4 || "";
      custom4.value = "";
    }));
    custom4.addEventListener("input", () => {
      if (custom4.value.trim()) {
        options4.forEach(item => item.classList.remove("selected"));
        selected4 = "custom";
      }
    });
    save4.addEventListener("click", () => {
      const action = selected4 === "custom" ? custom4.value.trim() : options4.find(item => item.dataset.ch4 === selected4)?.textContent.trim();
      const note = document.getElementById("saveNote4");
      if (!action) { if (note) note.textContent = "Choose an option or write your own action first."; return; }
      localStorage.setItem("secondSunChapter4Choice", action);
      if (note) note.textContent = "Saved: " + action + " — paste this into ChatGPT when continuing Chapter 5.";
    });
  }
}

document.addEventListener("scroll", () => {
  clearTimeout(saveScrollTimer);
  saveScrollTimer = setTimeout(saveReadingPosition, 180);
}, { passive: true });

document.getElementById("resume-reading").addEventListener("click", () => {
  openChapter(getSavedChapter(), { restorePosition: true });
});

renderNavigation();
openChapter(getSavedChapter(), { restorePosition: true });
