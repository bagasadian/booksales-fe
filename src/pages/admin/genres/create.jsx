import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createGenre } from "../../../_services/genres";

export default function CreateGenre() {
  const [form, setForm] = useState({ name: "", description: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createGenre(form);
      navigate("/admin/genres");
    } catch (error) {
      console.error("Failed to create genre:", error);
    }
  };

  return (
    <section className="p-4 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-4">Add New Genre</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="border p-2 w-full rounded-md"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            className="border p-2 w-full rounded-md"
            value={form.description}
            onChange={handleChange}
          />
        </div>

        <div className="flex items-center space-x-4">
              <button
                type="submit"
                className="text-white bg-indigo-700 border border-indigo-700 hover:bg-indigo-600 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200 ease-in-out dark:bg-indigo-600 dark:hover:bg-indigo-700 dark:focus:ring-indigo-800"
              >
                Save
              </button>
              <button
                type="reset"
                className="text-gray-700 bg-white border border-gray-400 hover:bg-gray-200 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-all duration-200 ease-in-out"
              >
                Reset
              </button>
            </div>
      </form>
    </section>
  );
}
