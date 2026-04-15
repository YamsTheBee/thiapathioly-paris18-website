import { useEffect } from "react";

const images = [
  {
    id: "mixologie",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070",
    alt: "Mixologie",
  },
  {
    id: "cuisine",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974",
    alt: "Cuisine",
  },
  {
    id: "plat",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070",
    alt: "Plat",
  },
  {
    id: "ambiance",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974",
    alt: "Ambiance",
  },
  {
    id: "restaurant",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070",
    alt: "Restaurant",
  },
];

function Gallery() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        }
      },
      { threshold: 0.1 },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="galerie"
      className="py-24 bg-black overflow-hidden border-b border-white/5"
    >
      {/* HEADER */}
      <div className="px-8 mb-12 reveal">
        <p className="text-[#A66D4F] uppercase tracking-[0.4em] text-[10px] mb-2">
          Immersion
        </p>
        <h3 className="text-4xl text-[#C5A059] italic">
          L'Expérience en images
        </h3>
      </div>

      {/* MARQUEE */}
      <div className="flex overflow-hidden gap-5 py-10 group">
        <div className="flex gap-5 min-w-full animate-marquee group-hover:[animation-play-state:paused]">
          {/* IMAGES */}
          {images.map((img) => (
            <img
              key={img.id}
              src={img.src}
              alt={img.alt}
              className="w-87.5 h-112.5 object-cover 
              hover:grayscale transition-all duration-700 hover:scale-[1.02]"
            />
          ))}

          {/* DUPLICATION */}
          {images.map((img) => (
            <img
              key={`duplicate-${img.id}`}
              src={img.src}
              alt={img.alt}
              className="w-87.5 h-112.5 object-cover 
              hover:grayscale transition-all duration-700 hover:scale-[1.02]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Gallery;
