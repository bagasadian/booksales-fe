import { useEffect, useState } from "react";
import { getGenres, deleteGenre } from "../../../_services/genres";
import { Link, useNavigate } from "react-router-dom";

export default function AdminGenres() {
  const [genres, setGenres] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchGenres();
  }, []);

  const fetchGenres = async () => {
    try {
      const result = await getGenres();
      setGenres(result || []);
    } catch (error) {
      console.error("Failed to fetch genres:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Apakah kamu yakin ingin menghapus genre ini?")) return;

    try {
      await deleteGenre(id);
      alert("Genre berhasil dihapus!");
      fetchGenres(); // refresh data
    } catch (error) {
      console.error("Failed to delete genre:", error);
      alert("Gagal menghapus genre.");
    }
  };

  return (
    <section className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Genres</h1>
        <Link
          to={"/admin/genres/create"}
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
          Add Genre
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Description</th>
              <th className="border px-4 py-2 text-center w-24">Action</th>
            </tr>
          </thead>
          <tbody>
            {genres.length > 0 ? (
              genres.map((genre, index) => (
                <tr key={genre.id} className="hover:bg-gray-50">
                  <td className="border px-4 py-2">{index + 1}</td>
                  <td className="border px-4 py-2">{genre.name}</td>
                  <td className="border px-4 py-2">{genre.description}</td>
                  <td className="border px-4 py-2 text-center relative">
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === genre.id ? null : genre.id)
                      }
                      className="p-1 text-gray-600 hover:text-gray-900"
                    >
                      ⋮
                    </button>

                    {openDropdown === genre.id && (
                      <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <button
                              onClick={() => navigate(`/admin/genres/edit/${genre.id}`)}
                              className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                            >
                              Edit
                            </button>
                          </li>
                          <li>
                            <button
                              onClick={() => handleDelete(genre.id)}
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
                  No genres found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
