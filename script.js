const modal = document.getElementById("noteModal");

const newNoteButton = document.getElementById("newNoteButton");
const newRowButton = document.getElementById("newRowButton");
const addNoteButton = document.getElementById("addNoteButton");

const closeModal = document.getElementById("closeModal");
const createNote = document.getElementById("createNote");

const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");


// OPEN MODAL

function openModal() {
    modal.classList.add("show");
    noteInput.focus();
}

newNoteButton.addEventListener("click", openModal);
newRowButton.addEventListener("click", openModal);
addNoteButton.addEventListener("click", openModal);


// CLOSE MODAL

closeModal.addEventListener("click", function () {
    modal.classList.remove("show");
});


// CLICK OUTSIDE MODAL

modal.addEventListener("click", function (event) {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});


// CREATE NOTE

createNote.addEventListener("click", function () {

    const noteName = noteInput.value.trim();

    if (noteName === "") {
        alert("Please enter a note name.");
        return;
    }

    const newNote = document.createElement("div");

    newNote.className = "note-row";

    newNote.innerHTML = `
        <span class="document-icon">▤</span>
        <span>${noteName}</span>
    `;

    notesList.appendChild(newNote);

    noteInput.value = "";

    modal.classList.remove("show");

});


// ENTER KEY

noteInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        createNote.click();
    }

});


// SIDEBAR INTERACTION

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        menuItems.forEach(function (otherItem) {
            otherItem.classList.remove("selected");
        });

        item.classList.add("selected");

    });

});
/* =========================================================
   INTERACTIVE LIQUID GLASS
   ========================================================= */

const glassCard = document.querySelector(".glass-card");

if (glassCard) {

    glassCard.addEventListener("mousemove", function(event) {

        const rect = glassCard.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        glassCard.style.setProperty(
            "--mouse-x",
            `${x}px`
        );

        glassCard.style.setProperty(
            "--mouse-y",
            `${y}px`
        );

    });


    glassCard.addEventListener("mouseleave", function() {

        glassCard.style.setProperty(
            "--mouse-x",
            "50%"
        );

        glassCard.style.setProperty(
            "--mouse-y",
            "50%"
        );

    });

}
/* =========================================================
   SEARCH NOTES
   ========================================================= */

const searchButton = document.getElementById("searchButton");

const searchContainer =
    document.getElementById("searchContainer");

const searchInput =
    document.getElementById("searchInput");

const clearSearch =
    document.getElementById("clearSearch");


/* OPEN SEARCH */

searchButton.addEventListener("click", function () {

    searchContainer.classList.toggle("active");

    if (searchContainer.classList.contains("active")) {

        searchInput.focus();

    } else {

        searchInput.value = "";

        filterNotes("");

    }

});


/* SEARCH */

searchInput.addEventListener("input", function () {

    const searchText =
        searchInput.value.toLowerCase();

    filterNotes(searchText);

});


/* FILTER NOTES */

function filterNotes(searchText) {

    const notes =
        document.querySelectorAll(".note-row");

    notes.forEach(function (note) {

        const text =
            note.innerText.toLowerCase();

        if (text.includes(searchText)) {

            note.style.display = "flex";

        } else {

            note.style.display = "none";

        }

    });

}


/* CLEAR SEARCH */

clearSearch.addEventListener("click", function () {

    searchInput.value = "";

    filterNotes("");

    searchInput.focus();

});

/* =========================================================
   CLICKABLE NOTES + SAVE
   ========================================================= */

document.addEventListener("click", function (event) {

    const note = event.target.closest(".note-row");

    if (!note) return;

    const title = note.getAttribute("data-note");

    const savedText =
        localStorage.getItem("note_" + title) || "";

    const overlay = document.createElement("div");

    overlay.id = "noteOverlay";

    overlay.innerHTML = `
        <div class="note-popup">

            <button class="close-note" id="closeNote">×</button>

            <div class="popup-icon">📒</div>

            <h1>${title}</h1>

            <p>
                This is your personal note space.
                Start writing your thoughts, ideas,
                debugging notes, or anything you want
                to remember.
            </p>

            <textarea
                id="noteEditor"
                placeholder="Start writing..."
            >${savedText}</textarea>

            <div class="popup-footer">
                ✦ Autosaved
            </div>

        </div>
    `;

    document.body.appendChild(overlay);

    const editor = document.getElementById("noteEditor");

    /* SAVE WHILE TYPING */

    editor.addEventListener("input", function () {

        localStorage.setItem(
            "note_" + title,
            editor.value
        );

    });


    /* CLOSE BUTTON */

    document.getElementById("closeNote").onclick =
        function () {
            overlay.remove();
        };


    /* CLICK OUTSIDE TO CLOSE */

    overlay.onclick = function (e) {

        if (e.target === overlay) {
            overlay.remove();
        }

    };

});
// =====================================
// LIQUID GLASS - CURSOR REACTION
// =====================================

const glassElements = document.querySelectorAll(
    ".glass-panel, .modal-box"
);

document.addEventListener("mousemove", (e) => {

    glassElements.forEach((glass) => {

        const rect = glass.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;

        glass.style.setProperty("--mouse-x", `${x}%`);
        glass.style.setProperty("--mouse-y", `${y}%`);

    });

});
/* =====================================================
   ROUND 2 — CURSOR REACTIVE TEXT
   ===================================================== */

const reactiveTitle =
    document.getElementById("reactive-title");

if (reactiveTitle) {

    reactiveTitle.addEventListener("mousemove", function(event) {

        const rect =
            reactiveTitle.getBoundingClientRect();

        const mouseX =
            event.clientX - rect.left;

        const mouseY =
            event.clientY - rect.top;

        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;

        const moveX =
            (mouseX - centerX) / 7;

        const moveY =
            (mouseY - centerY) / 7;

        reactiveTitle.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

        reactiveTitle.style.textShadow =
            `${-moveX / 2}px ${-moveY / 2}px 18px rgba(120,190,255,0.7)`;

    });


    reactiveTitle.addEventListener("mouseleave", function() {

        reactiveTitle.style.transform =
            "translate(0, 0)";

        reactiveTitle.style.textShadow =
            "none";

    });

}
const reactiveTexts = document.querySelectorAll(".reactive-text");

reactiveTexts.forEach((text) => {

    text.addEventListener("mousemove", (event) => {

        const rect = text.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const moveX = (x - rect.width / 2) / 10;
        const moveY = (y - rect.height / 2) / 10;

        text.style.transform =
            `translate(${moveX}px, ${moveY}px)`;

        text.style.textShadow =
            `${-moveX / 2}px ${-moveY / 2}px 12px rgba(120,190,255,0.5)`;
    });

    text.addEventListener("mouseleave", () => {

        text.style.transform = "translate(0, 0)";
        text.style.textShadow = "none";

    });

});
/* ===== MOVING GLASS REFLECTION ===== */

const notesGlass = document.querySelector(".notes-container");

if (notesGlass) {
    notesGlass.addEventListener("mousemove", (e) => {
        const rect = notesGlass.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        notesGlass.style.setProperty("--reflection-x", `${x}px`);
        notesGlass.style.setProperty("--reflection-y", `${y}px`);
    });
}