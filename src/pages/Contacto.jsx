import PageHero from "../components/PageHero.jsx";
import MapView from "../components/MapView.jsx";

// Coordenadas (por ahora chimbote)
const sede = [-9.1286675,-78.534098]; // chimbote

export default function Contacto() {
  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Hablemos"
        description="¿Tienes preguntas? Envíanos un mensaje y te responderemos pronto."
        ctaText="Escríbenos"
        ctaTo="#form-contacto"
        showBadges={false}
      />

      <main className="mx-auto max-w-7xl px-4 py-10 grid lg:grid-cols-2 gap-10">
        <div id="form-contacto" className="rounded-2xl border border-teal-100 bg-white p-6 shadow">
          <form onSubmit={(e)=>e.preventDefault()} className="grid gap-4">
            <label className="grid gap-1">
              <span className="text-sm text-teal-900/80">Nombre</span>
              <input className="rounded-xl border border-teal-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-teal-900/80">Correo</span>
              <input type="email" className="rounded-xl border border-teal-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-teal-900/80">Mensaje</span>
              <textarea rows="5" className="rounded-xl border border-teal-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"></textarea>
            </label>
            <button className="mt-2 rounded-xl bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800">
              Enviar
            </button>
          </form>
        </div>

        <div className="rounded-2xl border border-teal-100 bg-teal-50/60 p-6 shadow">
          <h2 className="text-xl font-semibold text-teal-900">Información</h2>
          <ul className="mt-4 space-y-3 text-teal-900/80">
            <li><strong>Email:</strong> soporte@farmaconecta.com</li>
            <li><strong>Teléfono:</strong> +51 999 888 777</li>
            <li><strong>Horario:</strong> 24/7</li>
            <li><strong>Dirección:</strong> Av. Salud 123, Chimbote</li>
          </ul>

          {/* Mapa integrado */}
          <div className="mt-6">
            <MapView
              center={sede}
              zoom={14}
              markerText="Farmaconecta - Av. Salud 123, Chimbote"
              // onPick={(latlng)=>console.log("Punto seleccionado:", latlng)} // opcional
            />
          </div>
        </div>
      </main>
    </>
  );
}
