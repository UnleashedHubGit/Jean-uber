import { Check } from 'lucide-react';

export default function FinalCTA() {
  const features = [
    "Prilagojen načrt treninga",
    "Personalizirana prehranska strategija",
    "Tedensko spremljanje napredka",
    "Dostop do AI Fitnes asistenta",
    "Ekskluzivna skupnost strank"
  ];

  return (
    <section id="join" className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-accent rounded-[2rem] p-8 md:p-16 text-white shadow-2xl shadow-accent/20 relative overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] rounded-full -mr-32 -mt-32" />
            
            <div className="relative z-10">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 leading-tight">
                  Potrebuješ le 12 tednov, da spremeniš svoje življenje
                </h2>
                <p className="text-white/80 text-lg max-w-2xl mx-auto">
                  Pridruži se Jeanu Šuberju danes in začni graditi telo in navade, ki si jih vedno želel/-a.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  {features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center shrink-0">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-black/20 backdrop-blur-md rounded-3xl p-8 border border-white/10 text-center">
                  <span className="text-sm font-bold uppercase tracking-widest opacity-60 mb-2 block">MESEČNA NAROČNINA</span>
                  <div className="text-5xl md:text-6xl font-black mb-8 tracking-tighter">
                    299 €
                  </div>
                  <div className="space-y-4">
                    <button className="w-full bg-white text-accent hover:bg-white/90 py-4 rounded-xl font-black text-lg transition-all shadow-xl">
                      ZAČNI ZDAJ
                    </button>
                    <button className="w-full bg-transparent border border-white/20 hover:bg-white/5 py-4 rounded-xl font-bold text-sm transition-all uppercase tracking-widest">
                      PREVERI MOŽNOSTI PLAČILA
                    </button>
                  </div>
                  <p className="mt-6 text-xs opacity-60">
                    Vse cene so v EUR. Varen nakup s Stripe.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
