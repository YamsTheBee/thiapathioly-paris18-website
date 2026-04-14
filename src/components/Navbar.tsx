import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldScroll = window.scrollY > 100;
      setScrolled((prev) => (prev !== shouldScroll ? shouldScroll : prev));
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/95 backdrop-blur-xl py-4 border-b border-white/5"
          : "bg-transparent py-6"
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* LOGO LEFT */}
        <div className="text-xl font-light tracking-[0.4em] text-[#C5A059] z-10">
          THIAPATHIOLY
        </div>

        {/* MENU CENTER */}
        <div className="absolute left-1/2 -translate-x-1/2 hidden lg:flex space-x-12 uppercase text-[10px] tracking-[0.3em] text-white">
          <a href="#accueil" className="nav-link ">
            Accueil
          </a>
          <a href="#concept" className="nav-link ">
            Concept
          </a>
          <a href="#carte" className="nav-link ">
            Carte
          </a>
          <a href="#contact" className="nav-link ">
            Contact
          </a>
        </div>

        {/* CTA RIGHT */}
        <div className="z-10">
          <a
            href="#contact"
            className="btn-gold-glow border border-[#C5A059] text-[#C5A059] px-6 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] hover:bg-[#C5A059] hover:text-black transition-all"
          >
            Réserver
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
