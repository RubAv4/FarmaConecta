import PageHero from "../components/PageHero.jsx";

export default function Servicios() {
  const items = [
    { t: "Entrega rápida", d: "Recibe tus pedidos el mismo día en zonas habilitadas." },
    { t: "Asesoría farmacéutica", d: "Profesionales que te orientan en todo momento." },
    { t: "Recordatorios", d: "Programa alertas de toma de medicamentos." },
    { t: "Seguridad", d: "Tus datos y pagos están protegidos." },
  ];

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Todo para tu salud, en un solo lugar"
        description="Estas son las soluciones que ofrecemos para mejorar tu experiencia."
        ctaText="Empieza ahora"
        ctaTo="/producto"
        showBadges={false}
      />
      <main className="mx-auto max-w-7xl px-4 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((f, i) => (
          <article key={i} className="rounded-2xl border border-teal-100 bg-teal-50/40 p-6 shadow">
            <h3 className="font-bold text-teal-900">{f.t}</h3>
            <p className="mt-2 text-teal-900/80">{f.d}</p>
          </article>
        ))}
      </main>
    </>
  );
}
