import { useEffect, useState } from "react";
import { getAuthors, deleteAuthor } from "../../../_services/authors";
import { Link, useNavigate } from "react-router-dom";

export default function AdminAuthors() {
  const [authors, setAuthors] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAuthors();
  }, []);

  const fetchAuthors = async () => {
    try {
      const result = await getAuthors();
      setAuthors(result || []);
    } catch (error) {
      console.error("Failed to fetch authors:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Apakah kamu yakin ingin menghapus author ini?")) return;

    try {
      await deleteAuthor(id);
      alert("Author berhasil dihapus!");
      fetchAuthors(); // refresh data
    } catch (error) {
      console.error("Failed to delete author:", error);
      alert("Gagal menghapus author.");
    }
  };

  return (
    <section className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Authors</h1>
        <Link
          to={"/admin/authors/create"}
          className="flex items-center justify-center text-white bg-indigo-700 hover:bg-indigo-800 focus:ring-4 focus:ring-indigo-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-indigo-600 dark:hover:bg-indigo-700 focus:outline-none dark:focus:ring-indigo-800"
        >
          <svg
            className="h-3.5 w-3.5 mr-2"
            fill="currentColor"
            viewBox="0 0 20 20"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              clipRule="evenodd"
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            />
          </svg>
          Add Author
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Bio</th>
              <th className="border px-4 py-2 text-center w-24">Action</th>
            </tr>
          </thead>
          <tbody>
            {authors.length > 0 ? (
              authors.map((author, index) => (
                <tr key={author.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{author.name}</td>
                  <td className="border px-4 py-2">{author.bio}</td>
                  <td className="border px-4 py-2 text-center relative">
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === author.id ? null : author.id)
                      }
                      className="p-1 text-gray-600 hover:text-gray-900"
                    >
                      ⋮
                    </button>

                    {openDropdown === author.id && (
                      <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <button
                              onClick={() => navigate(`/admin/authors/edit/${author.id}`)}
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            >
                              Edit
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleDelete(author.id)}
                              className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                            >
                              Delete
                            </button>
                          </li>
                        </ul>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-4">
                  No authors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
