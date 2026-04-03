import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="o-meni" className="py-32 bg-dark overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[4/5]"
            >
              <img 
                src="https://picsum.photos/seed/jean-suber-trainer-pro/800/1000" 
                alt="Jean Šuber" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
            </motion.div>
          </div>

          <div className="lg:w-1/2">
            <span className="text-accent font-bold tracking-widest text-sm uppercase mb-4 block">SPOZNAJ ME</span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 leading-tight">
              Sem Jean Šuber in že 8 let pomagam strankam do njihove najboljše forme.
            </h2>
            
            <div className="space-y-6 text-lg text-white/60 leading-relaxed mb-10">
              <p>
                Moja pot se ni začela z milijoni. Začela se je v majhnem fitnesu, kjer sem ugotovil, da večina ljudi nima težav s treningom, ampak s sistemom in disciplino.
              </p>
              <p>
                Danes vodim uspešne spletne programe in mentoriram tiste, ki želijo trajno spremembo. Moja misija je preprosta: pokazati ti, kako zgraditi telo, ki ti daje svobodo in energijo, ne pa še ene skrbi.
              </p>
              <p>
                Brez nepotrebnega kompliciranja, brez 'guru' nesmislov. Le preizkušene strategije, ki delujejo v realnem življenju.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <div className="text-3xl font-bold text-white mb-1">12.000+</div>
                <div className="text-sm text-white/40 uppercase tracking-widest font-bold">Zadovoljnih strank</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">8 Let</div>
                <div className="text-sm text-white/40 uppercase tracking-widest font-bold">Izkušenj</div>
              </div>
            </div>

            <a href="#kontakt" className="btn-secondary px-10 py-4 text-base uppercase tracking-widest inline-flex">
              VEČ O MOJI POTI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
