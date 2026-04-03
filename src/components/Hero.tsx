import { motion } from 'motion/react';

export default function Hero() {
  const avatars = [
    "https://i.pravatar.cc/150?u=1",
    "https://i.pravatar.cc/150?u=2",
    "https://i.pravatar.cc/150?u=3",
    "https://i.pravatar.cc/150?u=4",
    "https://i.pravatar.cc/150?u=5",
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-accent/10 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Social Proof */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 backdrop-blur-sm"
          >
            <div className="flex -space-x-2">
              {avatars.map((url, i) => (
                <img key={i} src={url} alt="User" className="w-6 h-6 rounded-full border-2 border-dark" />
              ))}
            </div>
            <span className="text-sm font-medium text-white/70">Pridruži se 12.000+ zadovoljnim strankam</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-accent font-bold tracking-widest text-sm uppercase mb-4 block">TVOJA ZADNJA TRANSFORMACIJA</span>
            <h1 className="text-4xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8 text-gradient">
              Preoblikuj svoje telo in življenje s sistemom, ki temelji na znanosti, ne na ugibanju.
            </h1>
            
            <p className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
              Tvoja transformacija ni nujno polna odrekanja. Pokazal ti bom, kako zgraditi zdrave navade, močno telo in neprebojno samozavest <span className="italic">brez</span> neskončnih ur kardia in strogih diet.
            </p>
          </motion.div>

          {/* Video Embed Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-full max-w-4xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl group cursor-pointer"
          >
            <img 
              src="https://picsum.photos/seed/jean-suber-gym/1200/675" 
              alt="Video Thumbnail" 
              className="w-full h-full object-cover brightness-50 group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center shadow-2xl shadow-accent/40 group-hover:scale-110 transition-transform">
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1" />
              </div>
            </div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <span className="text-white/80 font-medium text-sm bg-black/40 backdrop-blur-md px-4 py-2 rounded-lg">te tri stvari</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-12"
          >
            <a 
              href="#kontakt" 
              className="btn-primary px-12 py-5 text-lg uppercase tracking-widest"
            >
              POVEJ MI VEČ
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
