import { motion } from 'motion/react';
import { Gift, CheckCircle2 } from 'lucide-react';

export default function Solution() {
  const bonuses = [
    "Dostop do Jeanovega AI Fitnes asistenta",
    "Predloge za pripravo obrokov",
    "Knjižnica video tehnik vaj",
    "Mesečni klici za vprašanja"
  ];

  return (
    <section className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="glass p-8 md:p-16 relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/20 blur-[100px] rounded-full" />
          
          <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest mb-6">
                <Gift size={14} />
                BREZPLAČEN BONUS
              </div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
                Dobiš tudi dostop do mojega osebnega AI Fitnes asistenta.
              </h2>
              <p className="text-white/60 text-lg mb-10 leading-relaxed">
                To ni le še en chatbot. To je orodje, ki sem ga natreniral na vseh svojih uspešnih programih, receptih in strategijah. Pomagal ti bo pri idejah za obroke, prilagoditvi treninga in motivaciji 24/7.
              </p>
 
              <div className="space-y-4 mb-12">
                {bonuses.map((bonus, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-accent" />
                    <span className="font-medium text-white/80">{bonus}</span>
                  </div>
                ))}
              </div>
 
              <a href="#join" className="btn-primary px-10 py-4 text-base uppercase tracking-widest">
                ZAČNI Z JEANOM ŠUBERJEM
              </a>
            </div>
 
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-charcoal rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
                  {/* Mock AI Interface */}
                  <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                    </div>
                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Jean AI Fitness Assistant</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent shrink-0" />
                      <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none text-xs text-white/70 max-w-[80%]">
                        Živijo! Kako ti lahko danes pomagam pri tvojem treningu ali prehrani?
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="bg-accent/20 p-3 rounded-2xl rounded-tr-none text-xs text-white/90 max-w-[80%] border border-accent/20">
                        Kaj naj jem po treningu za boljšo regeneracijo?
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent shrink-0" />
                      <div className="bg-white/5 p-3 rounded-2xl rounded-tl-none text-xs text-white/70 max-w-[80%]">
                        Tukaj je 3 hitri recepti z visoko vsebnostjo beljakovin...
                      </div>
                    </div>
                  </div>
                </div>
                {/* Floating Badge */}
                <div className="absolute -bottom-6 -left-6 bg-white text-black p-4 rounded-2xl shadow-2xl font-black italic text-sm rotate-[-5deg]">
                  VREDNOST: 997 €
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
