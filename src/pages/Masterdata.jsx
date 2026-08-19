import { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:3000/api/masterdata";

function Masterdata() {
  const [jurusanList, setJurusanList] = useState([]);
  const [form, setForm] = useState({ nama_jurusan: "" });
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchJurusan = async () => {
    const res = await axios.get(`${API_URL}/jurusan`);
    setJurusanList(res.data.data);
  };

  useEffect(() => {
    fetchJurusan();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingId) {
        await axios.put(`${API_URL}/jurusan/${editingId}`, form);
        setMessage("Data jurusan berhasil diupdate");
        setEditingId(null);
      } else {
        await axios.post(`${API_URL}/jurusan`, form);
        setMessage("Data jurusan berhasil ditambahkan");
      }
      setForm({ nama_jurusan: "" });
      fetchJurusan();
    } catch (err) {
      setMessage(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  const handleEdit = (j) => {
    setEditingId(j.id);
    setForm({ nama_jurusan: j.nama_jurusan });
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus data jurusan ini?")) return;
    await axios.delete(`${API_URL}/jurusan/${id}`);
    fetchJurusan();
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ nama_jurusan: "" });
  };

  return (
    <div className="space-y-6">
      {message && (
        <div className="p-3 rounded bg-blue-100 text-blue-800">
          {message}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm"
      >
        <h2 className="text-lg font-semibold mb-4">
          {editingId ? "Edit Jurusan" : "Tambah Jurusan"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nama Jurusan
            </label>
            <input
              type="text"
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.nama_jurusan}
              onChange={(e) =>
                setForm({ nama_jurusan: e.target.value })
              }
              required
              minLength={2}
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
          >
            {editingId ? "Update" : "Simpan"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="bg-slate-500 text-white px-4 py-2 rounded hover:bg-slate-600"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Nama Jurusan</th>
              <th className="px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {jurusanList.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-4 py-6 text-center text-slate-500">
                  Belum ada data jurusan
                </td>
              </tr>
            ) : (
              jurusanList.map((j) => (
                <tr key={j.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs">{j.id}</td>
                  <td className="px-4 py-3">{j.nama_jurusan}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEdit(j)}
                      className="text-primary hover:underline mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(j.id)}
                      className="text-danger hover:underline"
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Masterdata;
