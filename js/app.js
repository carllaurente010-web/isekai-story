// ONE PIECE: THE SECOND SUN
// Add future chapters by adding a file to this list and a matching navigation label.
const CHAPTERS = [
  { id: 1, title: "The Boy Who Had No Flag", nav: "Beginning", file: "chapters/chapter-01.html" },
  { id: 2, title: "A Boat, a Promise, and a Marine's Warning", nav: "Daybreak", file: "chapters/chapter-02.html" },
  { id: 3, title: "The Harbor After the Storm", nav: "Shells Town", file: "chapters/chapter-03.html" },
  { id: 4, title: "A Light Beyond the Squall", nav: "Gullstone", file: "chapters/chapter-04.html" },
  { id: 5, title: "The Town That Held Its Breath", nav: "Orange Town", file: "chapters/chapter-05.html" },
  { id: 6, title: "The Boy Beneath the Straw Hat", nav: "First Meeting", file: "chapters/chapter-06.html" },
  { id: 7, title: "The Boy Who Told the Sea Lies", nav: "Syrup Village", file: "chapters/chapter-07.html" },
  { id: 8, title: "The Captain Who Believed Every Story", nav: "The Meeting", file: "chapters/chapter-08.html" },
  { id: 9, title: "The Mansion Behind the Quiet Garden", nav: "Kaya’s Mansion", file: "chapters/chapter-09.html" },
  { id: 10, title: "The Warning Nobody Wanted", nav: "The Warning", file: "chapters/chapter-10.html" }
];

async function loadChapters() {
  const nav = document.getElementById("chapter-tabs");
  const content = document.getElementById("chapter-content");
  nav.innerHTML = CHAPTERS.map(chapter =>
    `<a href="#chapter-${chapter.id}">${String(chapter.id).padStart(2,"0")} <span>${chapter.nav}</span></a>`
  ).join("");

  try {
    const results = await Promise.all(CHAPTERS.map(async chapter => {
      const response = await fetch(chapter.file);
      if (!response.ok) throw new Error(`Could not load ${chapter.file} (${response.status})`);
      return response.text();
    }));
    content.innerHTML = results.join("\n");
    initializeChapterFeatures();
  } catch (error) {
    content.innerHTML = '<section class="panel load-error"><h3>Story could not load</h3><p></p><p>Refresh the page or check that the chapter files are present.</p></section>';
    content.querySelector(".load-error p").textContent = error.message;
  }
}

function initializeChapterFeatures() {
  const tabs = [...document.querySelectorAll(".chapter-tabs a")];
  const targets = tabs.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          tabs.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
    targets.forEach(target => observer.observe(target));
  }

  // Chapter 2 saved choice. Keep the original localStorage key for compatibility.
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

  // Chapter 4 saved choice. Keep the original localStorage key for compatibility.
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

loadChapters();
