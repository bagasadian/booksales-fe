import { useState } from "react";
import { createAuthor } from "../../../_services/authors";
import { useNavigate } from "react-router-dom";

export default function CreateAuthor() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createAuthor(form);
      navigate("/admin/authors");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <section className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-lg mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
          Create Author
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              Bio
            </label>
            <textarea
              name="bio"
              value={form.bio}
              onChange={handleChange}
              className="w-full border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5"
              rows="4"
            ></textarea>
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="reset"
              className="text-gray-700 bg-white border border-gray-400 hover:bg-gray-200 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 transition-all duration-200 ease-in-out"
            >
              Reset
            </button>
            <button
              type="submit"
              className="text-white bg-indigo-700 border border-indigo-700 hover:bg-indigo-600 hover:shadow-md hover:-translate-y-0.5 focus:ring-4 focus:outline-none focus:ring-indigo-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center transition-all duration-200 ease-in-out"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
