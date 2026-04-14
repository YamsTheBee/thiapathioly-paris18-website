function Hero() {
  return (
    <section
      id="accueil"
      className="h-screen relative flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b')",
      }}
      role="img"
      aria-label="Ambiance élégante du restaurant Thiapathioly"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 text-center px-4 pt-88">
        <h1 className="text-6xl md:text-[120px] font-light text-[#C5A059] mb-6 leading-none tracking-tighter">
          THIAPATHIOLY
        </h1>

        <p className="text-xl md:text-2xl font-extralight max-w-3xl mx-auto italic tracking-wide text-gray-200">
          La quintessence de la gastronomie africaine au cœur de Paris.
        </p>

        {/* Scroll */}
        <div className="mt-16 flex justify-center animate-bounce">
          <a href="#concept" aria-label="Scroll to concept section">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-8 h-8 text-[#C5A059]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <title>Scroll down</title>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 13l5 5 5-5M7 6l5 5 5-5"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;