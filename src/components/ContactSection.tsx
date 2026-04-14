import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

function ContactSection() {
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    guests: "2 Personnes",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Erreur serveur");
      }

      const data = await response.json();

      if (data.success) {
        setMessage("Votre demande a bien été envoyée.");
        setFormData({
          name: "",
          email: "",
          date: "",
          guests: "2 Personnes",
        });
      }
    } catch (error) {
      setMessage("Erreur lors de l'envoi. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-32">
          {/* Infos restaurant */}
          <div>
            <h2 className="text-2xl md:text-5xl text-[#C5A059] mb-12">
              Nous rendre visite
            </h2>

            <div className="space-y-12">
              <div>
                <p className="text-[#C5A059] uppercase tracking-widest text-sm mb-2">
                  Lieu
                </p>

                <p className="text-lg font-light">
                  26 Rue Doudeauville
                  <br />
                  75018 Paris
                </p>
              </div>

              <div>
                <p className="text-[#C5A059] uppercase tracking-widest text-sm mb-2">
                  Contact
                </p>

                <p className="text-lg font-light">06 82 41 04 87</p>

                <p className="text-gray-500 mt-2 text-lg">
                  contact@thiapathioly.com
                </p>

                <div className="pt-8 border-t border-white/10">
                  <p className="uppercase tracking-widest text-[#C5A059] mb-2 text-sm">
                    Horaires
                  </p>
                  <p className="text-sm">Lun - Sam : 12h-15h / 19h-23h</p>
                  <p className="text-sm">Dim : Fermé</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-zinc-900/30 p-12 border border-white/5">
            <h3 className="text-3xl text-[#C5A059] mb-12">
              Réserver une table
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-8"
              aria-busy={loading}
            >
              <div className="grid md:grid-cols-2 gap-8">
                <input
                  type="text"
                  name="name"
                  placeholder="Nom"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#C5A059] outline-none text-sm"
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#C5A059] outline-none text-sm"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#C5A059] outline-none text-sm"
                />

                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 py-4 focus:border-[#C5A059] outline-none text-sm"
                >
                  <option className="bg-black">2 Personnes</option>
                  <option className="bg-black">4 Personnes</option>
                  <option className="bg-black">6+ Personnes</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#C5A059] text-black font-bold py-6 uppercase tracking-[0.3em] hover:bg-white transition duration-500"
              >
                {loading ? "Envoi..." : "Confirmer ma demande"}
              </button>

              {message && (
                <p className="text-sm text-gray-300 pt-4" aria-live="polite">
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
