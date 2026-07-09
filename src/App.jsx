
// import { useState } from "react";
// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";
// import NoteForm from "./components/NoteForm";
// import NotesGrid from "./components/NotesGrid";

// function App() {
//   // All Notes
//   const [notes, setNotes] = useState([]);

//   // Edit Mode
//   const [editId, setEditId] = useState(null);

//   // Formik Initial Values
//   const [initialValues, setInitialValues] = useState({
//     title: "",
//     description: "",
//   });

//   // SEARCH
//   const [search, setSearch] = useState("");

//   // =========================
//   // CREATE + UPDATE
//   // =========================
//   const addOrUpdateNote = (values) => {
//     if (editId) {
//       // UPDATE NOTE
//       const updatedNotes = notes.map((note) =>
//         note.id === editId
//           ? {
//               ...note,
//               title: values.title,
//               description: values.description,
//             }
//           : note
//       );

//       setNotes(updatedNotes);

//       setEditId(null);
//     } else {
//       // CREATE NOTE
//       const newNote = {
//         id: Date.now(),
//         title: values.title,
//         description: values.description,
//       };

//       setNotes([...notes, newNote]);
//     }

//     // Reset Form Values
//     setInitialValues({
//       title: "",
//       description: "",
//     });
//   };

//   // =========================
//   // DELETE
//   // =========================
//   const deleteNote = (id) => {
//     const filteredNotes = notes.filter(
//       (note) => note.id !== id
//     );

//     setNotes(filteredNotes);
//   };

//   // =========================
//   // EDIT
//   // =========================
//   const editNote = (note) => {
//     setEditId(note.id);

//     setInitialValues({
//       title: note.title,
//       description: note.description,
//     });
//   };

//   // =========================
//   // SEARCH NOTES
//   // =========================
//   const filteredNotes = notes.filter(
//     (note) =>
//       note.title
//         .toLowerCase()
//         .includes(search.toLowerCase()) ||
//       note.description
//         .toLowerCase()
//         .includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-slate-100">
//       <Navbar
//         search={search}
//         setSearch={setSearch}
//       />

//       <div className="flex">
//         <Sidebar />

//         <main className="flex-1 p-6">

//           {/* FORM */}
//           <NoteForm
//             addOrUpdateNote={addOrUpdateNote}
//             initialValues={initialValues}
//             editId={editId}
//           />

//           {/* NOTES */}
//           <NotesGrid
//             notes={filteredNotes}
//             editNote={editNote}
//             deleteNote={deleteNote}
//           />

//         </main>
//       </div>
//     </div>
//   );
// }

// export default App;
// import { Routes, Route } from "react-router-dom";

// import Navbar from "./components/Navbar";
// import Sidebar from "./components/Sidebar";

// import Notes from "./pages/ Notes";
// import Reminders from "./pages/Reminders";
// import Labels from "./pages/ Labels";
// import Archive from "./pages/ Archive";
// import Trash from "./pages/Trash";

// function App() {
//   return (
//     <div className="min-h-screen bg-slate-200">

//       {/* Navbar */}
//       <Navbar />

//       <div className="flex">

//         {/* Sidebar */}
//         <Sidebar />

//         {/* Main Content */}
//         <main className="flex-1 p-6">
//           <Routes>
//             <Route path="/" element={<Notes />} />
//             <Route path="/reminders" element={<Reminders />} />
//             <Route path="/labels" element={<Labels />} />
//             <Route path="/archive" element={<Archive />} />
//             <Route path="/trash" element={<Trash trashNotes={trashNotes} />}/>
//           </Routes>
//         </main>

//       </div>

//     </div>
//   );
// }

// export default App;import { useState } from "react";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar"
import Sidebar from "./components/Sidebar"

import Notes from "./pages/ Notes";
import Reminders from "./pages/Reminders";
import Labels from "./pages/ Labels";
import Archive from "./pages/ Archive";
import Trash from "./pages/Trash";

function App() {
  const [notes, setNotes] = useState([]);
  const [archiveNotes, setArchiveNotes] = useState([]);
  const [trashNotes, setTrashNotes] = useState([]);

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <Navbar />

      <div className="flex">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 p-6">
          <Routes>

            {/* Notes Page */}
            <Route
              path="/"
              element={
                <Notes
                  notes={notes}
                  setNotes={setNotes}
                  trashNotes={trashNotes}
                  setTrashNotes={setTrashNotes}
                  archiveNotes={archiveNotes}
                  setArchiveNotes={setArchiveNotes}
                />
              }
            />

            {/* Reminders */}
            <Route
              path="/reminders"
              element={<Reminders />}
            />

            {/* Labels */}
            <Route
              path="/labels"
              element={<Labels />}
            />

            {/* Archive */}
            <Route
              path="/archive"
              element={
                <Archive
                  archiveNotes={archiveNotes}
                  setArchiveNotes={setArchiveNotes}
                  notes={notes}
                  setNotes={setNotes}
                />
              }
            />

            {/* Trash */}
            <Route
              path="/trash"
              element={
                <Trash
                  trashNotes={trashNotes}
                  setTrashNotes={setTrashNotes}
                />
              }
            />

          </Routes>
        </main>

      </div>
    </div>
  );
}

export default App;