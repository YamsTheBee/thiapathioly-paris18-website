function Heritage() {
  return (
    <section id="concept" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Texte */}
          <div className="lg:col-span-5 space-y-12">
            <h2 className="text-5xl md:text-7xl text-[#C5A059] leading-tight">
              Thiapathioly Paris
            </h2>

            <div className="text-lg md:text-xl text-gray-400 font-light leading-relaxed space-y-8">
              <p>
                Thiapathioly est né d'une volonté : porter les saveurs
                ancestrales du continent africain au sommet de l'élégance
                parisienne.
              </p>

              <p>
                Dans notre établissement du 18ème arrondissement, chaque produit
                est sourcé avec une rigueur absolue, chaque geste est une
                célébration de notre fierté culturelle.
              </p>

              <div className="pt-8 border-l-2 border-[#C5A059] pl-8">
                <p className="italic text-[#C5A059] text-2xl font-serif">
                  "Nous ne servons pas que des plats, nous partageons une part
                  de notre héritage."
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-7">
            <div className="relative">
              <div className="border-2 border-[#C5A059] p-4">
                <img
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070"
                  alt="Intérieur élégant du restaurant Thiapathioly à Paris 18"
                  loading="lazy"
                  className="w-full h-137.5 object-cover grayscale hover:grayscale-0 transition duration-700"
                />
              </div>

              {/* Badge */}
              <div className="absolute -bottom-8 -left-8 bg-[#C5A059] p-8 hidden md:block">
                <p className="text-black font-bold text-3xl">18ème</p>
                <p className="text-black text-xs uppercase tracking-widest">
                  Paris District
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Heritage;
