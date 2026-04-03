import { Instagram, Facebook, Mail, Phone, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-dark pt-32 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 mb-32">
          <div>
            <a href="#" className="flex items-center gap-0 group mb-12">
              <span className="text-3xl font-black tracking-tighter text-white uppercase leading-none group-hover:text-accent transition-colors duration-300">Jean</span>
              <span className="text-3xl font-light tracking-tighter text-accent uppercase leading-none ml-1 group-hover:text-white transition-colors duration-300">Šuber</span>
            </a>
            
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight mb-8">
              Pripravljen na <span className="text-accent">naslednji korak?</span>
            </h2>
            <p className="text-xl text-white/50 mb-16 max-w-md leading-relaxed">
              Izpolni obrazec in stopi v stik z mano. Skupaj bova ugotovila, ali je sodelovanje z mano prava izbira zate.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white group-hover:bg-accent transition-all border border-white/10">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Email</p>
                  <p className="text-lg font-bold text-white">info@jeansuber.si</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center text-white group-hover:bg-accent transition-all border border-white/10">
                  <Instagram size={20} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Instagram</p>
                  <p className="text-lg font-bold text-white">@jean_suber</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card-dark p-8 md:p-12">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Ime in priimek</label>
                  <input 
                    type="text" 
                    placeholder="Janez Novak"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-white/40">Email naslov</label>
                  <input 
                    type="email" 
                    placeholder="janez@email.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-white placeholder:text-white/20"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-white/40">Kaj je tvoj glavni cilj?</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-accent transition-colors text-white appearance-none cursor-pointer">
                  <option className="bg-dark">Izguba maščobe</option>
                  <option className="bg-dark">Pridobivanje mišične mase</option>
                  <option className="bg-dark">Boljše počutje</option>
                  <option className="bg-dark">Drugo</option>
                </select>
              </div>
              <button className="btn-primary w-full py-5 text-lg uppercase tracking-widest">
                POŠLJI POVPRAŠEVANJE
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <p className="text-sm font-medium text-white/30 uppercase tracking-widest">© 2026 Jean Šuber. Vse pravice pridržane.</p>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-medium text-white/30 hover:text-white transition-colors uppercase tracking-widest">Politika zasebnosti</a>
            <a href="#" className="text-xs font-medium text-white/30 hover:text-white transition-colors uppercase tracking-widest">Splošni pogoji</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
