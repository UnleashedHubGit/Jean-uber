import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export default function FAQ() {
  const faqs = [
    {
      question: "Ali je program primeren tudi za popolne začetnike?",
      answer: "Seveda! Večina mojih strank so začetniki. Program prilagodim tvojemu trenutnemu znanju in fizični pripravljenosti, tako da napreduješ varno in učinkovito."
    },
    {
      question: "Ali lahko sodelujem, če imam zelo malo časa?",
      answer: "Absolutno. Moj sistem je zasnovan prav za zaposlene ljudi. Treninge lahko prilagodiva tako, da trajajo le 45 minut, 3-krat na teden, in še vedno dosegava odlične rezultate."
    },
    {
      question: "Ali je prehrana prilagojena mojemu okusu?",
      answer: "Da. Ne verjamem v generične jedilnike. Skupaj bova našla način prehranjevanja, ki vključuje hrano, ki jo imaš rad/-a, hkrati pa podpira tvoje cilje."
    },
    {
      question: "Ali lahko treniram doma ali moram v fitnes?",
      answer: "Obe možnosti sta na voljo. Program lahko izdelam za fitnes ali za domačo uporabo z minimalno opremo. Rezultati so možni v obeh primerih."
    },
    {
      question: "Kako hitro lahko pričakujem prve rezultate?",
      answer: "Prve spremembe v energiji in počutju boš opazil/-a že po prvem tednu. Vidne vizualne spremembe pa se običajno pokažejo po 3-4 tednih doslednega sledenja programu."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-accent font-bold tracking-widest text-sm uppercase mb-4 block">FAQ</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Pogosta vprašanja</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-white/5 rounded-2xl overflow-hidden bg-white/5">
                <button 
                  className="w-full py-6 px-8 text-left flex items-center justify-between hover:bg-white/5 transition-colors"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="text-lg font-bold text-white/90">{faq.question}</span>
                  <div className="shrink-0 ml-4">
                    {openIndex === i ? <Minus size={20} className="text-accent" /> : <Plus size={20} className="text-white/40" />}
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-6 text-white/50 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
