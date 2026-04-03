import { motion } from 'motion/react';
import { Dumbbell, Utensils, Brain } from 'lucide-react';

export default function WhoItIsFor() {
  const skills = [
    {
      icon: <Dumbbell className="w-8 h-8 text-white" />,
      title: "Trening, ki prinaša rezultate",
      description: "Pozabi na generične plane. Dobiš strukturiran sistem treninga, ki je prilagojen tvojemu cilju, opremi in času, ki ga imaš na voljo."
    },
    {
      icon: <Utensils className="w-8 h-8 text-white" />,
      title: "Prehrana brez odrekanja",
      description: "Nauči se, kako jesti hrano, ki jo imaš rad/-a, in hkrati izgubljati maščobo ali pridobivati mišice. Brez 'prepovedanih' živil."
    },
    {
      icon: <Brain className="w-8 h-8 text-white" />,
      title: "Neprebojna mentalna trdnost",
      description: "Rezultati se začnejo v glavi. Pomagal ti bom zgraditi disciplino in navade, ki bodo poskrbele, da ne boš nikoli več odnehala."
    }
  ];

  return (
    <section className="py-32 bg-dark relative overflow-hidden">
      {/* Background Image/Portrait */}
      <div className="absolute left-0 bottom-0 w-1/3 h-full opacity-10 pointer-events-none">
        <img 
          src="https://picsum.photos/seed/fitness-portrait/800/1200" 
          alt="Portrait" 
          className="w-full h-full object-cover grayscale"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
            3 ključni stebri za tvojo trajno transformacijo telesa in počutja
          </h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
            Ne gre le za 12 tednov. Gre za učenje sistema, ki ga boš lahko vzdrževal/-a celo življenje, brez nenehnega nihanja teže in energije.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
          {skills.map((skill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-dark flex flex-col items-start text-left"
            >
              <div className="w-16 h-16 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                {skill.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 leading-tight">{skill.title}</h3>
              <p className="text-white/50 leading-relaxed text-sm">
                {skill.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center">
          <a href="#join" className="btn-primary px-12 py-5 text-lg uppercase tracking-widest">
            ZAČNI SVOJO POT Z JEANOM
          </a>
        </div>
      </div>
    </section>
  );
}
