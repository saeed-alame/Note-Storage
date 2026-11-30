const newform = document.getElementById("new-note-form");
const noteinput = document.getElementById("note");
const notelist = document.getElementById("note-list");
let notes = JSON.parse(localStorage.getItem('notes')) || [];

newform.addEventListener('submit', e => {
    e.preventDefault();

    if (noteinput.value.trim() === '') {
        alert('Please enter a valid note!');
        return;
    }

    notes.push(noteinput.value.trim());
    localStorage.setItem('notes', JSON.stringify(notes));

    e.target.reset();
    DisplayNotes();
});

function DisplayNotes () {
    notelist.innerHTML = "";

    notes.forEach((note, index) => {
        const noteItem = document.createElement('li');
        const content = document.createElement('span');
        const deletebutton = document.createElement('button');

        noteItem.classList.add('note-item');
        content.classList.add('note-content');
        deletebutton.classList.add('delete');

        content.textContent = note + ' ';
        deletebutton.innerHTML = 'Delete';

        noteItem.appendChild(content);
        noteItem.appendChild(deletebutton);

        notelist.appendChild(noteItem);

        deletebutton.addEventListener('click', e => {
            notes = notes.filter((n, i) => i !== index);
            localStorage.setItem('notes', JSON.stringify(notes));
            DisplayNotes();
        })
    })
}

DisplayNotes();