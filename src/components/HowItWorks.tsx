import { motion } from 'motion/react';
import { Target, Users, Layout, Zap, Rocket } from 'lucide-react';

export default function HowItWorks() {
  const timelineSteps = [
    {
      number: 1,
      title: "Analiza stanja",
      description: "Začnemo s podrobno analizo tvojega trenutnega stanja, navad, prehrane in ciljev, da ustvarimo popolnoma prilagojen načrt.",
      icon: <Users className="w-6 h-6" />,
      included: true
    },
    {
      number: 2,
      title: "Prilagojen načrt",
      description: "Dobiš svoj osebni načrt treninga in prehransko strategijo, ki upošteva tvoj življenjski slog in preference.",
      icon: <Target className="w-6 h-6" />,
      included: true
    },
    {
      number: 3,
      title: "Tedensko spremljanje",
      description: "Vsak teden preveriva tvoj napredek, prilagodiva načrt in poskrbiva, da ostaneš na pravi poti do cilja.",
      icon: <Layout className="w-6 h-6" />,
      included: true
    },
    {
      number: 4,
      title: "Skupnost strank",
      description: "Dostop do zaprte skupnosti, kjer se motiviramo, delimo recepte in proslavljamo zmage skupaj.",
      icon: <Zap className="w-6 h-6" />,
      included: true
    },
    {
      number: 5,
      title: "Trajni rezultati",
      description: "Naučiš se, kako vzdrževati doseženo formo celo življenje, brez nenehnega odrekanja.",
      icon: <Rocket className="w-6 h-6" />,
      included: true
    }
  ];

  return (
    <section className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left Side: Portrait */}
          <div className="lg:w-1/2">
            <div className="sticky top-32">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[3/4]">
                <img 
                  src="https://picsum.photos/seed/jean-portrait/800/1067" 
                  alt="Jean Šuber" 
                  className="w-full h-full object-cover grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-4">
                    Najbolj celovit in učinkovit program za tvojo rast.
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Timeline */}
          <div className="lg:w-1/2 relative">
            <div className="timeline-line hidden md:block" />
            
            <div className="space-y-24 relative">
              {timelineSteps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative flex flex-col md:flex-row gap-8 items-start"
                >
                  <div className="timeline-dot shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                    {step.number}
                  </div>
                  
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}>
                    <div className="flex items-center gap-3 mb-4 md:justify-end">
                      {step.included && <span className="badge-included">VKLJUČENO</span>}
                      <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center border border-white/10">
                        {step.icon}
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                    <p className="text-white/50 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
