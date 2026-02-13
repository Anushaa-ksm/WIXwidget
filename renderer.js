// renderer.js (ES MODULE)

// Electron IPC (Electron-safe way)
const { ipcRenderer } = window.require("electron");

// Notes module
import { loadNotes, newNote, saveNote } from "./modules/notes.js";

/* =========================
   NAVIGATION
========================= */

function show(id) {
  ["start", "home", "notesModule", "water"].forEach(v => {
    const el = document.getElementById(v);
    if (el) el.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}

/* expose to HTML */
window.enterApp = function () {
  show("home");
};

window.openNotes = function () {
  show("notesModule");
  loadNotes();
};

window.openWater = function () {
  show("water");
  loadWater();
};

window.goHome = function () {
  show("home");
};

/* =========================
   NOTES (expose functions)
========================= */
window.newNote = newNote;
window.saveNote = saveNote;

/* =========================
   WATER LOGIC
========================= */

async function loadWater() {
  const data = await ipcRenderer.invoke("get-water");

  document.getElementById("count").innerText =
    `${data.count} glasses today`;

  document.getElementById("bar").style.width =
    Math.min((data.count / 8) * 100, 100) + "%";

  document.getElementById("water-msg").innerText =
    data.count < 4
      ? "drink more water 💧"
      : "good job 💙 keep going!";
}

/* background updates */
ipcRenderer.on("water-updated", (_, total) => {
  document.getElementById("count").innerText =
    `${total} glasses today`;

  document.getElementById("bar").style.width =
    Math.min((total / 8) * 100, 100) + "%";
});
