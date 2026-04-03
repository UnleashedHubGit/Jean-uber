import { motion } from 'motion/react';

export default function Problem() {
  const stats = [
    { label: "Izgubljenih kg", value: "50k+" },
    { label: "Let izkušenj", value: "8" },
    { label: "Programov", value: "15+" },
    { label: "Zadovoljne stranke", value: "12k+" },
  ];

  return (
    <section className="py-24 bg-accent text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
            Tisoče transformacij, zgrajenih na znanosti.
          </h2>
          <p className="text-white/80 text-lg max-w-2xl">
            Moji sistemi niso teorija. So preizkušeni v realnem svetu z tisoči strankami, ki so dosegle trajne rezultate.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-6xl font-black mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-sm md:text-base font-bold uppercase tracking-widest opacity-70">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
