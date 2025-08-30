import { Link } from "react-router-dom";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botón hamburguesa */}
      <button
        onClick={() => setOpen(true)}
        className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-800">
          <path fill="currentColor" d="M3 6h18v2H3m0 5h18v2H3m0 5h18v2H3" />
        </svg>
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 z-40"
        />
      )}

      {/* Panel lateral */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-xl transform transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4 border-b border-teal-100">
          <h2 className="text-lg font-bold text-teal-800">Menú</h2>
          <button onClick={() => setOpen(false)}>
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-700">
              <path
                fill="currentColor"
                d="M18.3 5.71L12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.18 12 2.89 5.71 4.3 4.29 10.59 10.6 16.89 4.29z"
              />
            </svg>
          </button>
        </div>

        <div className="p-4 flex flex-col gap-6">
          {/* Buscador */}
          <div>
            <label className="text-sm text-teal-800">Buscar</label>
            <input
              type="text"
              placeholder="Medicamentos, productos..."
              className="mt-1 w-full rounded-xl border border-teal-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Enlaces */}
          <nav className="flex flex-col gap-3">
            <Link className="hover:text-teal-700" to="/" onClick={()=>setOpen(false)}>Inicio</Link>
            <Link className="hover:text-teal-700" to="/producto" onClick={()=>setOpen(false)}>Producto</Link>
            <Link className="hover:text-teal-700" to="/servicios" onClick={()=>setOpen(false)}>Servicios</Link>
            <Link className="hover:text-teal-700" to="/contacto" onClick={()=>setOpen(false)}>Contacto</Link>
          </nav>

          {/* Iconos de acción */}
          <div className="flex items-center gap-6 pt-4 border-t border-teal-100">
            <button className="flex items-center gap-2 text-teal-800 hover:text-teal-600">
              <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M20 2H4a2 2 0 00-2 2v18l4-4h14a2 2 0 002-2V4a2 2 0 00-2-2z"/></svg>
              Mensajes
            </button>
            <Link to="/login" className="flex items-center gap-2 text-teal-800 hover:text-teal-600">
              <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M12 12a5 5 0 100-10 5 5 0 000 10zm0 2c-5.33 0-8 2.67-8 4v2h16v-2c0-1.33-2.67-4-8-4z"/></svg>
              Login
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
