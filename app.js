// Replace this with your API Gateway Invoke URL once you create it
const API_URL = "YOUR_API_GATEWAY_URL_HERE"; 

document.addEventListener("DOMContentLoaded", fetchNotes);

async function fetchNotes() {
    const notesList = document.getElementById("notesList");
    notesList.innerHTML = "<p>Loading notes...</p>";
    
    try {
        const response = await fetch(API_URL);
        const notes = await response.json();
        
        notesList.innerHTML = "";
        if (notes.length === 0) {
            notesList.innerHTML = "<p>No notes found.</p>";
            return;
        }

        notes.forEach(note => {
            const noteDiv = document.createElement("div");
            noteDiv.className = "note-card";
            noteDiv.innerHTML = `
                <span>${note.content}</span>
                <button class="delete-btn" onclick="deleteNote('${note.noteId}')">Delete</button>
            `;
            notesList.appendChild(noteDiv);
        });
    } catch (error) {
        console.error("Error fetching notes:", error);
        notesList.innerHTML = "<p>Error loading notes.</p>";
    }
}

async function addNote() {
    const noteInput = document.getElementById("noteContent");
    const content = noteInput.value.trim();
    
    if (!content) return;
    
    try {
        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ content: content })
        });
        
        noteInput.value = "";
        fetchNotes(); // Refresh list
    } catch (error) {
        console.error("Error adding note:", error);
    }
}

async function deleteNote(noteId) {
    try {
        await fetch(`${API_URL}?noteId=${noteId}`, {
            method: "DELETE"
        });
        fetchNotes(); // Refresh list
    } catch (error) {
        console.error("Error deleting note:", error);
    }
}
