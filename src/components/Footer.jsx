export default function Footer() {
  return (
    <footer className="border-t border-teal-100 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-teal-900/80">
          © {new Date().getFullYear()} Farmaconecta. Todos los derechos reservados.
        </p>
        <div className="flex items-center gap-6">
          <a className="hover:underline" href="#">Privacidad</a>
          <a className="hover:underline" href="#">Términos</a>
        </div>
      </div>
    </footer>
  );
}
