import { useState } from "react";

type PlatJour = {
  id: number;
  jour: string;
  plats: string[];
  price: string;
  highlight?: boolean;
};

type Boisson = {
  id: number;
  name: string;
  price: string;
};

function MenuSignature() {
  // ✅ sélection propre (évite conflit entre plats identiques)
  const [selected, setSelected] = useState<{
    jour: string;
    plat: string;
  } | null>(null);

  const menuDejeuner: PlatJour[] = [
    {
      id: 1,
      jour: "Lundi",
      plats: ["Thieb blanc ou rouge poisson", "Domada", "Thiou diwr tir"],
      price: "13€",
    },
    {
      id: 2,
      jour: "Mardi",
      plats: ["Thieb blanc ou rouge poisson", "Mafé yapp", "Mborokhé"],
      price: "13€",
    },
    {
      id: 3,
      jour: "Mercredi",
      plats: [
        "Thieb blanc ou rouge poisson",
        "Kaldou poisson",
        "Yassa guinaar",
      ],
      price: "13€",
    },
    {
      id: 4,
      jour: "Jeudi",
      plats: ["Thieb blanc ou rouge poisson", "C'BON Signature"],
      price: "15€",
      highlight: true,
    },
    {
      id: 5,
      jour: "Vendredi",
      plats: ["Thieb blanc ou rouge poisson", "Soupou Kandja"],
      price: "15€",
      highlight: true,
    },
  ];

  const boissons: Boisson[] = [
    { id: 1, name: "Bissap", price: "5€" },
    { id: 2, name: "Gingembre", price: "5€" },
    { id: 3, name: "Bouye", price: "5€" },
    { id: 4, name: "Sodas", price: "3€" },
    { id: 5, name: "Cocktail Maison", price: "5€" },
    { id: 6, name: "Maad", price: "10€" },
    { id: 7, name: "Thé / Café", price: "2€" },
    { id: 8, name: "Gingembre chaud", price: "3€" },
  ];

  return (
    <section id="carte" className="bg-[#111] text-white">
      {/* HEADER */}
      <div className="py-24 text-center bg-black">
        <h2 className="text-[#A66D4F] uppercase tracking-[0.6em] text-xs mb-4">
          Gastronomie
        </h2>
        <h1 className="text-5xl md:text-7xl text-[#C5A059] italic">La Carte</h1>
      </div>

      {/* ================= DÉJEUNER ================= */}
      <div className="bg-[#F9F7F2] text-[#1A1A1A] py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <h3 className="text-4xl italic mb-2">Le Déjeuner</h3>
            <p className="text-xs uppercase tracking-[0.3em] text-[#A66D4F]">
              12h00 - 15h30 • Service rapide
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {menuDejeuner.map((item) => (
              <div
                key={item.id}
                className={`pl-6 py-4 border-l transition-all duration-300 ${
                  item.highlight
                    ? "bg-black/5 border-l-2 border-[#A66D4F] rounded-r-lg"
                    : "border-[#A66D4F]/20"
                }`}
              >
                {/* JOUR + PRIX */}
                <div className="flex justify-between mb-3">
                  <h4 className="text-sm uppercase tracking-widest font-semibold">
                    {item.jour}
                    {item.highlight && (
                      <span className="ml-4 text-[#A66D4F]">• Spécial</span>
                    )}
                  </h4>

                  <span className="text-xl italic text-[#A66D4F] font-serif">
                    {item.price}
                  </span>
                </div>

                {/* PLATS */}
                <div className="flex flex-col gap-1">
                  {item.plats.map((plat) => {
                    const isSelected =
                      selected?.plat === plat && selected?.jour === item.jour;

                    return (
                      <button
                        key={`${item.jour}-${plat}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setSelected((prev) =>
                            prev?.plat === plat && prev?.jour === item.jour
                              ? null
                              : { jour: item.jour, plat },
                          )
                        }
                        className={`text-left text-sm transition-all duration-300 ${
                          isSelected
                            ? "text-[#C5A059] scale-[1.03] ring-1 ring-[#C5A059]"
                            : "text-gray-600 hover:text-black"
                        }`}
                      >
                        {plat}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ TRANSITION FIX */}
      <div className="h-24 bg-linear-to-b from-[#F9F7F2] to-black" />

      {/* ================= SOIR ================= */}
      <div className="bg-black py-24 px-6 text-center">
        <h3 className="text-4xl italic text-[#C5A059] mb-6">Menu du Soir</h3>

        <p className="text-gray-300 italic mb-6">
          Dibi • Forokh thiaya • Pintade braisée • Dibi laxass • Dibi d’agneau •
          Poisson braisé
        </p>

        <p className="text-xs text-[#A66D4F] uppercase tracking-widest mb-6">
          Accompagnements : Frites • Salade • Alloco • Riz • Attiéké
        </p>

        <p className="text-4xl text-[#C5A059] font-serif mb-8">15€</p>
      </div>

      {/* ================= BOISSONS ================= */}
      <div className="bg-[#111] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-2xl italic text-[#C5A059] mb-10">
            Rafraîchissements Maison
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {boissons.map((boisson) => (
              <div
                key={boisson.id}
                className="border border-white/10 p-4 hover:border-[#C5A059] transition group"
              >
                <p className="text-sm uppercase tracking-widest text-gray-200 group-hover:text-white">
                  {boisson.name}
                </p>

                <p className="text-[#C5A059] font-serif text-lg mt-1">
                  {boisson.price}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MenuSignature;
