import { useState } from "react";
import NoteForm from "../components/NoteForm";
import NotesGrid from "../components/NotesGrid";

function Notes({ trashNotes, setTrashNotes, archiveNotes, setArchiveNotes, }) {
  const [notes, setNotes] = useState([]);
  const [editId, setEditId] = useState(null);

  const [initialValues, setInitialValues] = useState({
    title: "",
    description: "",
    color: "#ffffff",
  });

  const addOrUpdateNote = (values) => {
    if (editId) {
      const updatedNotes = notes.map((note) =>
        note.id === editId
          ? {
            ...note,
            title: values.title,
            description: values.description,
            color: values.color,
          }
          : note
      );

      setNotes(updatedNotes);
      setEditId(null);

      setInitialValues({
        title: "",
        description: "",
        color: "#ffffff",
      });

      return;
    }

    const newNote = {
      id: Date.now(),
      title: values.title,
      description: values.description,
      color: values.color,
    };

    setNotes([...notes, newNote]);

    setInitialValues({
      title: "",
      description: "",
      color: "#ffffff",
    });
  };

  const editNote = (note) => {
    setEditId(note.id);

    setInitialValues({
      title: note.title,
      description: note.description,
      color: note.color,
    });
  };

  const deleteNote = (id) => {
    const deletedNote = notes.find(
      (note) => note.id === id
    );

    if (deletedNote) {
      setTrashNotes([
        ...trashNotes,
        deletedNote,
      ]);
    }

    setNotes(
      notes.filter(
        (note) => note.id !== id
      )
    );
  };

  const archiveNote = (id) => {
    const noteToArchive = notes.find(
      (note) => note.id === id
    );

    if (noteToArchive) {
      setArchiveNotes([
        ...archiveNotes,
        noteToArchive,
      ]);
    }

    setNotes(
      notes.filter(
        (note) => note.id !== id
      )
    );
  };
  return (
    <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 py-4">

      <NoteForm
        addOrUpdateNote={addOrUpdateNote}
        initialValues={initialValues}
        editId={editId}
      />

      <NotesGrid
        notes={notes}
        editNote={editNote}
        deleteNote={deleteNote}
        archiveNote={archiveNote}
      />

    </div>
  );
}

export default Notes;