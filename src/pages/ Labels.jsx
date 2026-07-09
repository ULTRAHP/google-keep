import { useState } from "react";

function Labels() {
  const [labels, setLabels] = useState([
    { id: 1, name: "Work" },
    { id: 2, name: "Study" },
  ]);

  const [labelName, setLabelName] = useState("");
  const [editId, setEditId] = useState(null);

  const handleSubmit = () => {
    if (!labelName.trim()) return;

    if (editId) {
      setLabels(
        labels.map((label) =>
          label.id === editId
            ? {
                ...label,
                name: labelName,
              }
            : label
        )
      );

      setEditId(null);
    } else {
      const newLabel = {
        id: Date.now(),
        name: labelName,
      };

      setLabels([...labels, newLabel]);
    }

    setLabelName("");
  };

  const handleEdit = (label) => {
    setLabelName(label.name);
    setEditId(label.id);
  };

  const handleDelete = (id) => {
    setLabels(
      labels.filter((label) => label.id !== id)
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-0">

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        ✏️ Edit Labels
      </h1>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow p-4 sm:p-5 mb-8">

        <input
          type="text"
          placeholder="Enter label name..."
          value={labelName}
          onChange={(e) =>
            setLabelName(e.target.value)
          }
          className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-indigo-500"
        />

        <div className="flex justify-center sm:justify-end mt-4">
          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition"
          >
            {editId
              ? "Update Label"
              : "Add Label"}
          </button>
        </div>

      </div>

      {/* Labels List */}
      {labels.length === 0 ? (
        <div className="bg-white rounded-xl shadow p-6 sm:p-8 text-center">
          <p className="text-gray-500 text-sm sm:text-base">
            No labels available
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {labels.map((label) => (
            <div
              key={label.id}
              className="bg-white rounded-xl shadow p-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
            >
              <span className="font-medium text-base sm:text-lg break-words">
                🏷️ {label.name}
              </span>

              <div className="flex flex-col sm:flex-row gap-2">

                <button
                  onClick={() =>
                    handleEdit(label)
                  }
                  className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(label.id)
                  }
                  className="w-full sm:w-auto bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Delete
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default Labels;