import { motion } from 'motion/react';
import { 
  Users, 
  Video, 
  Mail, 
  Layout, 
  BarChart, 
  Zap, 
  MessageSquare, 
  Globe, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export default function Services() {
  const modules = [
    { title: "Hipertrofija (mišična masa)", icon: <Users size={20} /> },
    { title: "Izguba maščobe", icon: <Video size={20} /> },
    { title: "Mobilnost in fleksibilnost", icon: <Mail size={20} /> },
    { title: "Prehranski vodnik", icon: <Layout size={20} /> },
    { title: "Suplementacija", icon: <BarChart size={20} /> },
    { title: "Mindset in disciplina", icon: <Zap size={20} /> },
    { title: "Tehnika vaj (Video)", icon: <MessageSquare size={20} /> },
    { title: "Domači treningi", icon: <Globe size={20} /> },
    { title: "Fitnes treningi", icon: <ShieldCheck size={20} /> },
  ];

  return (
    <section id="storitve" className="py-32 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            VSE, kar dobiš pri sodelovanju z mano
          </h2>
          <p className="text-white/50 text-lg">
            Celovit sistem, ki te popelje od začetnika do tvoje najboljše forme v življenju.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {modules.map((module, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="module-card group cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center border border-white/10 group-hover:bg-accent group-hover:border-accent transition-all">
                  <div className="text-white group-hover:text-white">
                    {module.icon}
                  </div>
                </div>
                <span className="font-bold text-white/80 group-hover:text-white transition-colors">
                  {module.title}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="badge-included opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">VKLJUČENO</span>
                <ChevronRight size={18} className="text-white/20 group-hover:text-accent transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <a href="#join" className="btn-primary px-12 py-5 text-lg uppercase tracking-widest inline-flex">
            ZAČNI SVOJO TRANSFORMACIJO
          </a>
        </div>
      </div>
    </section>
  );
}
