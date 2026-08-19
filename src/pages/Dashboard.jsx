import { useEffect, useState } from "react";
import axios from "axios";
import { Users } from "lucide-react";

const API_URL = "http://localhost:3000/api/siswa";

function Dashboard() {
  const [total, setTotal] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [totalRes, listRes] = await Promise.all([
          axios.get(`${API_URL}/stats/total`),
          axios.get(API_URL),
        ]);
        setTotal(totalRes.data.total);
        setRecent(listRes.data.data.slice(0, 5));
      } catch (err) {
        console.error("Gagal memuat data dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-slate-200 p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center">
            <Users size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total Siswa</p>
            <p className="text-2xl font-semibold text-slate-800">
              {loading ? "…" : total}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="font-semibold text-slate-800">Siswa Terbaru</h2>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-2.5">Kode</th>
              <th className="px-5 py-2.5">Nama</th>
              <th className="px-5 py-2.5">Jurusan</th>
            </tr>
          </thead>
          <tbody>
            {recent.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-5 py-6 text-center text-slate-400">
                  {loading ? "Memuat data…" : "Belum ada data siswa"}
                </td>
              </tr>
            ) : (
              recent.map((s) => (
                <tr key={s.kode_siswa} className="border-t border-slate-100">
                  <td className="px-5 py-2.5 font-mono">{s.kode_siswa}</td>
                  <td className="px-5 py-2.5">{s.nama_siswa}</td>
                  <td className="px-5 py-2.5">{s.jurusan_siswa}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;