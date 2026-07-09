import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

function NoteForm({
  addOrUpdateNote,
  initialValues,
  editId,
}) {
  const colors = [
    "#FFFFFF",
    "#F28B82",
    "#F7B267",
    "#FFF1A8",
    "#D7EBC5",
    "#B7E1D3",
    "#D7EAF3",
    "#B7D3E8",
    "#D7C6E1",
    "#F3E1DC",
  ];

  const NoteSchema = Yup.object({
    title: Yup.string()
      .min(2, "Minimum 2 characters")
      .required("Title is required"),

    description: Yup.string()
      .min(5, "Minimum 5 characters")
      .required("Description is required"),
  });

  return (
    <div className="w-full max-w-3xl mx-auto px-3 sm:px-4 md:px-0 mb-8">
      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={NoteSchema}
        onSubmit={(values, { resetForm }) => {
          addOrUpdateNote(values);

          resetForm({
            values: {
              title: "",
              description: "",
              color: "#FFFFFF",
            },
          });
        }}
      >
        {({ setFieldValue, values }) => (
          <Form
            className="bg-white rounded-2xl shadow-md p-4 sm:p-5 md:p-6"
            style={{
              backgroundColor: values.color || "#FFFFFF",
            }}
          >
            {/* Title */}

            <Field
              type="text"
              name="title"
              placeholder="Title"
              className="w-full text-lg sm:text-xl font-medium outline-none border-none bg-transparent"
            />

            <ErrorMessage
              name="title"
              component="p"
              className="text-red-500 text-sm mt-1"
            />

            {/* Description */}

            <Field
              as="textarea"
              name="description"
              placeholder="Take a note..."
              rows="5"
              className="w-full mt-4 outline-none resize-none border-none bg-transparent text-sm sm:text-base"
            />

            <ErrorMessage
              name="description"
              component="p"
              className="text-red-500 text-sm"
            />

            {/* Color Palette */}

            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() =>
                    setFieldValue("color", color)
                  }
                  className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 rounded-full border-2 transition-transform hover:scale-110 ${
                    values.color === color
                      ? "border-purple-600"
                      : "border-gray-300"
                  }`}
                  style={{
                    backgroundColor: color,
                  }}
                />
              ))}
            </div>

            {/* Button */}

            <div className="flex justify-center sm:justify-end mt-5">
              <button
                type="submit"
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg transition"
              >
                {editId ? "Update Note" : "Add Note"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default NoteForm;