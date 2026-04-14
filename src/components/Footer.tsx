function Footer() {
  return (
    <footer className="py-16 text-center border-t border-white/5 bg-black">
      <div className="max-w-6xl mx-auto px-6 space-y-8">
        {/* Nom restaurant */}
        <h3 className="text-2xl tracking-[0.3em] text-[#C5A059] uppercase">
          Thiapathioly
        </h3>

        {/* Adresse */}
        <p className="text-gray-400 text-sm">
          26 Rue Doudeauville — 75018 Paris
        </p>

        {/* Réseaux */}
        <nav
          aria-label="Réseaux sociaux"
          className="flex justify-center space-x-8 text-xs uppercase tracking-widest text-gray-500"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C5A059] transition"
          >
            Instagram
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C5A059] transition"
          >
            Facebook
          </a>

          <a href="#contact" className="hover:text-[#C5A059] transition">
            Contact
          </a>
        </nav>

        {/* Signature */}
        <p className="text-[10px] uppercase tracking-[0.5em] text-gray-600 pt-6">
          Thiapathioly Paris — Maison de Haute Gastronomie
        </p>

        {/* Copyright */}
        <p className="text-xs text-gray-700">
          © {new Date().getFullYear()} Thiapathioly. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
