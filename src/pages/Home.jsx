import { Link } from "react-router-dom";
import PageHero from "../components/PageHero.jsx";
export default function Home() {
  return (
    <section className="pt-24 bg-hero">
        <PageHero
        title={<>Compra tus medicamentos <br/> de forma segura</>}
        description="Atención 24/7, entrega rápida y asesoría profesional. Busca, compara disponibilidad por farmacia y realiza tu pedido en minutos."
        ctaText="Comprar ahora"
        ctaTo="/producto"
        showBadges
      />
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
      </div>
    </section>
  );
}
