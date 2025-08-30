import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";

export default function CartDrawer({ open, onClose }) {
  const { items, inc, dec, removeItem, total, clear } = useCart();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const askClear = () => setConfirmOpen(true);
  const cancelClear = () => setConfirmOpen(false);
  const doClear = () => {
    clear();
    setConfirmOpen(false);
  };

  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} />}

      <aside
        className={`fixed top-0 right-0 z-50 h-full w-[90%] max-w-md transform transition-transform bg-white
        ${open ? "translate-x-0" : "translate-x-full"} shadow-xl`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b">
          <h2 className="text-lg font-semibold text-teal-900">Tu carrito</h2>
          <button onClick={onClose} className="rounded-lg p-2 hover:bg-teal-50" aria-label="Cerrar carrito">
            <svg viewBox="0 0 24 24" className="h-6 w-6 text-teal-800">
              <path fill="currentColor" d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"/>
            </svg>
          </button>
        </div>

        <div className="p-5 space-y-4 overflow-y-auto h-[calc(100%-180px)]">
          {items.length === 0 && (
            <p className="text-teal-900/70">Tu carrito está vacío.</p>
          )}

          {items.map((p) => (
            <div key={p.id} className="flex items-center gap-3 border rounded-xl p-3">
              <div className="h-14 w-14 rounded-lg bg-teal-50 border" />
              <div className="flex-1">
                <h3 className="font-semibold text-teal-900">{p.name}</h3>
                <p className="text-sm text-teal-900/70">S/ {p.price.toFixed(2)}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button onClick={() => dec(p.id)} className="h-8 w-8 rounded-lg bg-teal-50 hover:bg-teal-100">-</button>
                  <span className="w-8 text-center">{p.qty}</span>
                  <button onClick={() => inc(p.id)} className="h-8 w-8 rounded-lg bg-teal-50 hover:bg-teal-100">+</button>
                  <button onClick={() => removeItem(p.id)} className="ml-3 text-sm text-rose-600 hover:underline">Quitar</button>
                </div>
              </div>
              <div className="text-teal-900 font-semibold">S/ {(p.price * p.qty).toFixed(2)}</div>
            </div>
          ))}
        </div>

        <div className="p-5 border-t bg-white">
          <div className="flex items-center justify-between text-teal-900 mb-3">
            <span>Total</span>
            <strong>S/ {total.toFixed(2)}</strong>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={askClear}
              className="flex-1 rounded-xl border px-4 py-2 hover:bg-teal-50"
            >
              Vaciar
            </button>
            <button className="flex-1 rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800">
              Pagar
            </button>
          </div>
        </div>
      </aside>

      {/* Modal de confirmación */}
      {confirmOpen && (
        <>
          <div className="fixed inset-0 z-[60] bg-black/40" onClick={cancelClear} />
          <div
            role="dialog"
            aria-modal="true"
            className="fixed z-[70] inset-0 grid place-items-center px-4"
          >
            <div className="w-full max-w-md rounded-2xl bg-white shadow-xl border border-teal-100">
              <div className="p-5">
                <h3 className="text-lg font-semibold text-teal-900">Vaciar carrito</h3>
                <p className="mt-2 text-teal-900/80">
                  ¿Seguro que deseas eliminar todos los productos del carrito?
                </p>
              </div>
              <div className="p-5 pt-0 flex items-center justify-end gap-3">
                <button
                  onClick={cancelClear}
                  className="rounded-xl border px-4 py-2 hover:bg-teal-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={doClear}
                  className="rounded-xl bg-rose-600 px-4 py-2 text-white hover:bg-rose-700"
                >
                  Sí, vaciar
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
