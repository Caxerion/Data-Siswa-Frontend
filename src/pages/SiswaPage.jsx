import { useState, useEffect } from "react";
import axios from "axios";

const SISWA_API = "http://localhost:3000/api/siswa";
const MASTERDATA_API = "http://localhost:3000/api/masterdata";

function SiswaPage() {
  const [siswaList, setSiswaList] = useState([]);
  const [jurusanList, setJurusanList] = useState([]);
  const [form, setForm] = useState({
    nama_siswa: "",
    alamat_siswa: "",
    tgl_siswa: "",
    jurusan_siswa: "",
    no_telp: "",
  });
  const [editingKode, setEditingKode] = useState(null);
  const [message, setMessage] = useState("");

  const fetchSiswa = async () => {
    const res = await axios.get(SISWA_API);
    setSiswaList(res.data.data);
  };

  const fetchJurusan = async () => {
    const res = await axios.get(`${MASTERDATA_API}/jurusan`);
    setJurusanList(res.data.data);
  };

  useEffect(() => {
    Promise.all([fetchSiswa(), fetchJurusan()]);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      if (editingKode) {
        await axios.put(`${SISWA_API}/${editingKode}`, form);
        setMessage("Data berhasil diupdate");
        setEditingKode(null);
      } else {
        await axios.post(SISWA_API, form);
        setMessage("Data berhasil ditambahkan");
      }
      setForm({ nama_siswa: "", alamat_siswa: "", tgl_siswa: "", jurusan_siswa: "", no_telp: "" });
      fetchSiswa();
    } catch (err) {
      setMessage(err.response?.data?.message || "Terjadi kesalahan");
    }
  };

  const handleEdit = (s) => {
    setEditingKode(s.kode_siswa);
    setForm({
      nama_siswa: s.nama_siswa,
      alamat_siswa: s.alamat_siswa,
      tgl_siswa: s.tgl_siswa,
      jurusan_siswa: s.jurusan_siswa,
      no_telp: s.no_telp || "",
    });
  };

  const handleDelete = async (kode) => {
    if (!confirm("Hapus data siswa ini?")) return;
    await axios.delete(`${SISWA_API}/${kode}`);
    fetchSiswa();
  };

  const cancelEdit = () => {
    setEditingKode(null);
    setForm({ nama_siswa: "", alamat_siswa: "", tgl_siswa: "", jurusan_siswa: "", no_telp: "" });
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
          {editingKode ? "Edit Siswa" : "Tambah Siswa"}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Nama Siswa
            </label>
            <input
              type="text"
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.nama_siswa}
              onChange={(e) =>
                setForm({ ...form, nama_siswa: e.target.value })
              }
              required
              minLength={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Tanggal Lahir
            </label>
            <input
              type="date"
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.tgl_siswa}
              onChange={(e) =>
                setForm({ ...form, tgl_siswa: e.target.value })
              }
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Alamat
            </label>
            <textarea
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.alamat_siswa}
              onChange={(e) =>
                setForm({ ...form, alamat_siswa: e.target.value })
              }
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Jurusan
            </label>
            <select
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.jurusan_siswa}
              onChange={(e) =>
                setForm({ ...form, jurusan_siswa: e.target.value })
              }
              required
            >
              <option value="">Pilih jurusan</option>
              {jurusanList.map((j) => (
                <option key={j.id} value={j.nama_jurusan}>
                  {j.nama_jurusan}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              No. Telepon
            </label>
            <input
              type="tel"
              className="w-full border border-slate-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              value={form.no_telp}
              onChange={(e) =>
                setForm({ ...form, no_telp: e.target.value })
              }
              required
            />
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            className="bg-primary text-white px-4 py-2 rounded hover:bg-primary-dark"
          >
            {editingKode ? "Update" : "Simpan"}
          </button>

          {editingKode && (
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
              <th className="px-4 py-3">Kode</th>
              <th className="px-4 py-3">Nama</th>
              <th className="px-4 py-3">Alamat</th>
              <th className="px-4 py-3">Tgl Lahir</th>
              <th className="px-4 py-3">Jurusan</th>
              <th className="px-4 py-3">No. Telp</th>
              <th className="px-4 py-3">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {siswaList.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-4 py-6 text-center text-slate-500">
                  Belum ada data siswa
                </td>
              </tr>
            ) : (
              siswaList.map((s) => (
                <tr key={s.kode_siswa} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-mono text-xs">{s.kode_siswa}</td>
                  <td className="px-4 py-3">{s.nama_siswa}</td>
                  <td className="px-4 py-3">{s.alamat_siswa}</td>
                  <td className="px-4 py-3">{s.tgl_siswa}</td>
                  <td className="px-4 py-3">{s.jurusan_siswa}</td>
                  <td className="px-4 py-3">{s.no_telp}</td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleEdit(s)}
                      className="text-primary hover:underline mr-3"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(s.kode_siswa)}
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

export default SiswaPage;
