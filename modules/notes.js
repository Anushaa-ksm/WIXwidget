import { api } from "../services/api.js";

let notes = [];

export async function loadNotes() {
  notes = await api.getTodayNotes();
  renderNotes();
}

export function newNote() {
  document.getElementById("noteInput").value = "";
}

export async function saveNote() {
  const text = document.getElementById("noteInput").value.trim();
  if (!text) return;

  await api.createNote(text);
  document.getElementById("noteInput").value = "";
  await loadNotes();
}

function renderNotes() {
  const list = document.getElementById("notesList");
  list.innerHTML = "";

  if (notes.length === 0) {
    list.innerHTML = "<p>No notes for today 🌱</p>";
    return;
  }

  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note-item";
    div.innerText = note.content;
    list.appendChild(div);
  });
}
