import { useState } from "react";

function Reminders() {
  const [reminders, setReminders] = useState([]);
  const [reminderText, setReminderText] = useState("");
  const [editId, setEditId] = useState(null);

  // Add / Update Reminder
  const handleSubmit = () => {
    if (!reminderText.trim()) return;

    if (editId) {
      setReminders(
        reminders.map((reminder) =>
          reminder.id === editId
            ? {
                ...reminder,
                text: reminderText,
              }
            : reminder
        )
      );

      setEditId(null);
    } else {
      const newReminder = {
        id: Date.now(),
        text: reminderText,
      };

      setReminders([...reminders, newReminder]);
    }

    setReminderText("");
  };

  // Delete Reminder
  const deleteReminder = (id) => {
    setReminders(
      reminders.filter(
        (reminder) => reminder.id !== id
      )
    );
  };

  // Edit Reminder
  const editReminder = (reminder) => {
    setReminderText(reminder.text);
    setEditId(reminder.id);
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-0">

      <h1 className="text-2xl sm:text-3xl font-bold mb-6">
        🔔 Reminders
      </h1>

      {/* Reminder Form */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl shadow mb-8">

        <input
          type="text"
          placeholder="Add a reminder..."
          value={reminderText}
          onChange={(e) =>
            setReminderText(e.target.value)
          }
          className="w-full border p-3 rounded-lg mb-4 outline-none focus:border-indigo-500"
        />

        <div className="flex justify-center sm:justify-end">
          <button
            onClick={handleSubmit}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-lg transition"
          >
            {editId
              ? "Update Reminder"
              : "Add Reminder"}
          </button>
        </div>

      </div>

      {/* Empty State */}
      {reminders.length === 0 ? (
        <div className="bg-white rounded-xl p-6 sm:p-8 text-center shadow">
          <p className="text-gray-500 text-sm sm:text-base">
            No reminders available
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {reminders.map((reminder) => (
            <div
              key={reminder.id}
              className="bg-white rounded-xl p-4 shadow"
            >
              <h2 className="font-medium text-base sm:text-lg break-words">
                {reminder.text}
              </h2>

              <div className="flex flex-col sm:flex-row gap-2 mt-4">

                <button
                  onClick={() =>
                    editReminder(reminder)
                  }
                  className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    deleteReminder(reminder.id)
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

export default Reminders;