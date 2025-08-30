import { Link } from "react-router-dom";
import PhoneIllustration from "./PhoneIllustration.jsx";

function Badge({ text }) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 shadow">
      <span className="h-2 w-2 rounded-full bg-teal-600"></span>
      <span className="font-semibold text-teal-900">{text}</span>
    </div>
  );
}

export default function PageHero({
  eyebrow = "Farmacia en línea",
  title,
  description,
  ctaText,
  ctaTo = "/producto",
  showBadges = true,
  right = <PhoneIllustration />,
}) {
  return (
    <section className="pt-24 bg-hero">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="tracking-widest uppercase text-teal-800 font-semibold">{eyebrow}</p>
          <h1 className="mt-3 text-5xl md:text-6xl font-extrabold leading-tight text-teal-900">
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-teal-900/80 max-w-xl">{description}</p>
          )}
          {ctaText && (
            <div className="mt-8">
              <Link
                to={ctaTo}
                className="inline-flex items-center gap-2 rounded-2xl bg-teal-700 px-6 py-3 font-semibold text-white shadow hover:bg-teal-800 transition"
              >
                {ctaText}
                <svg viewBox="0 0 24 24" className="h-5 w-5"><path fill="currentColor" d="M13 5l7 7-7 7v-4H4v-6h9V5z"/></svg>
              </Link>
            </div>
          )}
          {showBadges && (
            <div className="mt-12 flex flex-wrap items-center gap-6">
              {["24/7","Soporte","Agenda","Salud"].map((t,i)=><Badge key={i} text={t} />)}
            </div>
          )}
        </div>
        <div className="relative">{right}</div>
      </div>
    </section>
  );
}
