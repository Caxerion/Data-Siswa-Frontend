import { NavLink } from "react-router-dom";
import { LayoutDashboard, GraduationCap, Database, Menu, X } from "lucide-react";

const navItems = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/siswa", label: "Data Siswa", icon: GraduationCap },
  { to: "/masterdata", label: "Masterdata", icon: Database }
];

function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay saat sidebar dibuka di layar kecil */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 sm:hidden"
          onClick={onClose}
        />
      )}

      <aside
        id="default-sidebar"
        role="dialog"
        aria-label="Sidebar"
        className={`fixed sm:static inset-y-0 left-0 z-30 w-64 max-w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 transform transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } sm:translate-x-0`}
      >
        {/* Header / brand */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
          <div className="w-9 h-9 rounded-md bg-amber-500 flex items-center justify-center text-slate-900 font-bold">
            S
          </div>
          <div>
            <p className="text-white font-semibold leading-tight">SIM Siswa</p>
            <p className="text-xs text-slate-500">Sistem Informasi</p>
          </div>

          {/* Tombol close, hanya muncul di layar kecil */}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto sm:hidden text-slate-400 hover:text-white"
            aria-label="Tutup sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Menu */}
        <div className="drawer-body px-2 pt-4 flex-1 overflow-y-auto">
          <ul className="menu p-0 space-y-1">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors border-l-2 ${
                      isActive
                        ? "bg-slate-800 text-amber-400 border-amber-500"
                        : "border-transparent hover:bg-slate-800/60 hover:text-white"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-6 py-4 border-t border-slate-800 text-xs text-slate-500">
          Data Siswa · v1.0
        </div>
      </aside>
    </>
  );
}

export default Sidebar;