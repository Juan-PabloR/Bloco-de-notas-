const noteColors = [
  "#f28b82",
  "#fbbc04",
  "#fff475",
  "#ccff90",
  "#a7ffeb",
  "#cbf0f8",
  "#aecbfa",
  "#d7aefb",
];
let colorIndex = 0;

const addNoteButton = document.getElementById("add-note");
const noteTitleInput = document.getElementById("note-title");
const noteContentInput = document.getElementById("note-content");
const noteTagsInput = document.getElementById("note-tags");
const notesList = document.getElementById("notes-list");

document.addEventListener("DOMContentLoaded", loadNotes);

addNoteButton.addEventListener("click", addNote);

function addNote() {
  const title = noteTitleInput.value;
  const content = noteContentInput.value;
  const tags = noteTagsInput.value.split(",").map((tag) => tag.trim());

  if (title && content) {
    const note = {
      id: Date.now(),
      title,
      content,
      tags,
      color: getNextColor(),
    };

    saveNoteToLocalStorage(note);
    displayNote(note);

    noteTitleInput.value = "";
    noteContentInput.value = "";
    noteTagsInput.value = "";
  }
}

function getNextColor() {
  const color = noteColors[colorIndex];
  colorIndex = (colorIndex + 1) % noteColors.length;
  return color;
}

function displayNote(note) {
  const noteItem = document.createElement("div");
  noteItem.classList.add("note-item");
  noteItem.setAttribute("data-id", note.id);
  noteItem.style.backgroundColor = note.color;

  noteItem.innerHTML = `
        <h3>${note.title}</h3>
        <p>${note.content}</p>
        <div class="tags">${note.tags.map((tag) => `#${tag}`).join(" ")}</div>
        <button onclick="deleteNote(${note.id})">Excluir</button>
    `;

  notesList.appendChild(noteItem);
}

function loadNotes() {
  const notes = getNotesFromLocalStorage();
  notes.forEach((note) => displayNote(note));
}

function saveNoteToLocalStorage(note) {
  const notes = getNotesFromLocalStorage();
  notes.push(note);
  localStorage.setItem("notes", JSON.stringify(notes));
}

function getNotesFromLocalStorage() {
  return localStorage.getItem("notes")
    ? JSON.parse(localStorage.getItem("notes"))
    : [];
}

function deleteNote(id) {
  let notes = getNotesFromLocalStorage();
  notes = notes.filter((note) => note.id !== id);
  localStorage.setItem("notes", JSON.stringify(notes));
  document.querySelector(`[data-id="${id}"]`).remove();
}
