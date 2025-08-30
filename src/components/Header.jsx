import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext.jsx";
import CartDrawer from "./CartDrawer.jsx"; // se usa solo en desktop

const base = "text-teal-900/85 hover:text-teal-900 transition";

export default function Header() {
  // Drawer móvil unificado (menú + carrito)
  const [openMobile, setOpenMobile] = useState(false);
  const [mobileTab, setMobileTab] = useState("menu"); // "menu" | "cart"

  // Carrito desktop (sigue igual)
  const [openCart, setOpenCart] = useState(false);

  const { items, count, inc, dec, removeItem, clear, total } = useCart();

  // Evita scroll del body cuando el drawer móvil está abierto
  useEffect(() => {
    document.body.style.overflow = openMobile ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [openMobile]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-white border-b border-teal-100">
      <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6">
              <path fill="currentColor" d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z" />
            </svg>
          </span>
          <span className="text-2xl font-semibold text-teal-900">Farmaconecta</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-8">
            {[
              { to: "/", label: "Inicio" },
              { to: "/producto", label: "Producto" },
              { to: "/servicios", label: "Servicios" },
              { to: "/contacto", label: "Contacto" },
            ].map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                className={({ isActive }) =>
                  `${base} ${isActive ? "font-semibold text-teal-700" : ""}`
                }
                end={i.to === "/"}
              >
                {i.label}
              </NavLink>
            ))}
          </nav>

          {/* Carrito (solo desktop: abre CartDrawer) */}
          <button
            onClick={() => setOpenCart(true)}
            className="relative inline-flex items-center justify-center h-10 px-3 rounded-xl bg-teal-600 text-white hover:bg-teal-700"
            aria-label="Abrir carrito"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5">
              <path fill="currentColor" d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.2 14h9.45a2 2 0 001.93-1.5l1.4-5.6A1 1 0 0019 5H6.21L5.27 2.55A1 1 0 004.32 2H2v2h1.61l3.03 7.59L5.25 14A2 2 0 007.2 14z"/>
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[22px] h-[22px] text-xs grid place-items-center rounded-full bg-white text-teal-700 font-bold shadow">
                {count}
              </span>
            )}
          </button>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-white border px-4 py-2 text-teal-700 hover:bg-teal-50"
          >
            Login
          </Link>
        </div>

        {/* Móvil: carrito y hamburguesa abren el MISMO drawer con pestañas */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => { setMobileTab("cart"); setOpenMobile(true); }}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow"
            aria-label="Carrito"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-800">
              <path fill="currentColor" d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM7.2 14h9.45a2 2 0 001.93-1.5l1.4-5.6A1 1 0 0019 5H6.21L5.27 2.55A1 1 0 004.32 2H2v2h1.61l3.03 7.59L5.25 14A2 2 0 007.2 14z"/>
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[20px] h-[20px] text-[11px] grid place-items-center rounded-full bg-teal-600 text-white font-bold">
                {count}
              </span>
            )}
          </button>

          <button
            onClick={() => { setMobileTab("menu"); setOpenMobile(true); }}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white shadow"
            aria-label="Menú"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-800">
              <path fill="currentColor" d="M3 6h18v2H3m0 5h18v2H3m0 5h18v2H3"/>
            </svg>
          </button>
        </div>
      </div>

      {/* ===== Drawer móvil UNIFICADO (menú + carrito) ===== */}
      {openMobile && <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={()=>setOpenMobile(false)} />}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-[84%] max-w-sm transform transition-transform md:hidden
        ${openMobile ? "translate-x-0" : "-translate-x-full"} isolate`}
        style={{
          backgroundColor: "#0f766e",
          backgroundImage: "linear-gradient(180deg, #0f766e 0%, #0d9488 60%, #0f766e 100%)",
        }}
        aria-hidden={!openMobile}
      >
        {/* Encabezado */}
        <div className="flex items-center justify-between px-4 py-4 text-white">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-teal-700 shadow">
              <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/></svg>
            </span>
            <span className="text-lg font-semibold">Farmaconecta</span>
          </div>
          <button onClick={()=>setOpenMobile(false)} className="rounded-lg p-2 hover:bg-white/10" aria-label="Cerrar">
            <svg viewBox="0 0 24 24" className="h-6 w-6"><path fill="currentColor" d="M18.3 5.71L12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.18 12 2.89 5.71 4.3 4.29 10.59 10.6 16.89 4.29z"/></svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4">
          <div className="grid grid-cols-2 rounded-xl bg-white/15 p-1 text-white">
            <button
              onClick={() => setMobileTab("menu")}
              className={`py-2 rounded-lg ${mobileTab === "menu" ? "bg-white text-teal-700 font-semibold" : ""}`}
            >
              Menú
            </button>
            <button
              onClick={() => setMobileTab("cart")}
              className={`py-2 rounded-lg ${mobileTab === "cart" ? "bg-white text-teal-700 font-semibold" : ""}`}
            >
              Carrito {count ? `(${count})` : ""}
            </button>
          </div>
        </div>

        {/* Contenido */}
        <div className="mt-4 h-[calc(100%-160px)] overflow-y-auto px-4 pb-6">
          {mobileTab === "menu" ? (
            <>
              {/* Buscador */}
              <label className="block text-sm text-white/90">Buscar</label>
              <div className="mt-1 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-teal-700">
                  <path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 1015.5 14l4.5 4.5-1.5 1.5L15.5 14zM6 10a4 4 0 118 0 4 4 0 01-8 0z"/>
                </svg>
                <input className="w-full bg-transparent outline-none text-teal-900 placeholder-teal-700/60" placeholder="Medicamentos, productos..." />
              </div>

              {/* Links */}
              <nav className="mt-6 space-y-2">
                {[
                  { to: "/", label: "Inicio" },
                  { to: "/producto", label: "Producto" },
                  { to: "/servicios", label: "Servicios" },
                  { to: "/contacto", label: "Contacto" },
                ].map((i) => (
                  <NavLink
                    key={i.to}
                    to={i.to}
                    onClick={()=>setOpenMobile(false)}
                    className="block rounded-xl px-4 py-3 bg-white/10 text-white hover:bg-white/20"
                  >
                    {i.label}
                  </NavLink>
                ))}
              </nav>

              {/* Acciones */}
              <div className="mt-6 flex items-center justify-between">
                <Link to="/login" onClick={()=>setOpenMobile(false)} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-teal-700 font-semibold hover:bg-white/90">
                  Login
                </Link>
                <button onClick={() => setMobileTab("cart")} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-white hover:bg-white/20">
                  Ver carrito
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Carrito dentro del drawer móvil */}
              {items.length === 0 ? (
                <p className="text-white/90">Tu carrito está vacío.</p>
              ) : (
                <div className="space-y-3">
                  {items.map((p) => (
                    <div key={p.id} className="flex items-center gap-3 rounded-xl bg-white p-3">
                      <div className="h-12 w-12 rounded-lg bg-teal-50 border" />
                      <div className="flex-1">
                        <h3 className="font-semibold text-teal-900">{p.name}</h3>
                        <p className="text-sm text-teal-900/70">S/ {p.price.toFixed(2)}</p>
                        <div className="mt-2 flex items-center gap-2">
                          <button onClick={() => dec(p.id)} className="h-8 w-8 rounded-lg bg-teal-50 hover:bg-teal-100">-</button>
                          <span className="w-8 text-center">{p.qty}</span>
                          <button onClick={() => inc(p.id)} className="h-8 w-8 rounded-lg bg-teal-50 hover:bg-teal-100">+</button>
                          <button
                            onClick={() => {
                              if (confirm("¿Quitar este producto?")) removeItem(p.id);
                            }}
                            className="ml-3 text-sm text-rose-600 hover:underline"
                          >
                            Quitar
                          </button>
                        </div>
                      </div>
                      <div className="text-teal-900 font-semibold">S/ {(p.price * p.qty).toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Total y acciones */}
              <div className="mt-4 rounded-xl bg-white p-4">
                <div className="flex items-center justify-between text-teal-900 mb-3">
                  <span>Total</span>
                  <strong>S/ {total.toFixed(2)}</strong>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { if (confirm("¿Vaciar carrito?")) clear(); }}
                    className="flex-1 rounded-xl border px-4 py-2 hover:bg-teal-50"
                  >
                    Vaciar
                  </button>
                  <button className="flex-1 rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800">
                    Pagar
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
      {/* ===== /Drawer móvil UNIFICADO ===== */}

      {/* Carrito drawer SOLO DESKTOP */}
      <div className="hidden md:block">
        <CartDrawer open={openCart} onClose={() => setOpenCart(false)} />
      </div>
    </header>
  );
}
