import { useCart } from "../context/CartContext.jsx";

export default function Producto() {
  const { addItem } = useCart();

  const products = Array.from({ length: 6 }).map((_, i) => ({
    id: i + 1,
    name: `Producto ${i + 1}`,
    price: 14.9 + i,
  }));

  return (
    <main className="pt-24">
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-bold text-teal-900">Producto</h1>
        <p className="mt-2 text-teal-900/80">
          Explora el catálogo de medicamentos y productos de salud.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <article key={p.id} className="rounded-2xl border border-teal-100 bg-white p-5 shadow">
              <div className="h-36 rounded-xl bg-teal-50 border border-teal-100" />
              <h3 className="mt-4 font-semibold text-teal-900">{p.name}</h3>
              <p className="text-sm text-teal-900/70">Descripción breve del producto.</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-bold text-teal-700">S/ {p.price.toFixed(2)}</span>
                <button
                  onClick={() => addItem(p, 1)}
                  className="rounded-xl bg-teal-700 px-4 py-2 text-white hover:bg-teal-800"
                >
                  Añadir
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
