import { motion } from 'motion/react';
import { Star, MessageCircle, Heart, Share2 } from 'lucide-react';

export default function Results() {
  const socialReviews = [
    {
      user: "Marko S.",
      handle: "@markos_fit",
      date: "27/01/2026",
      text: "V 12 tednih sem izgubil 10kg in se počutim kot nov človek. Jeanov sistem prehrane je resnično trajnosten!",
      stats: { likes: 6, hearts: 4, fire: 1 },
      image: "https://picsum.photos/seed/fitness-transformation-male-1/400/400"
    },
    {
      user: "Petra K.",
      handle: "@petra_lifestyle",
      date: "24/01/2026",
      text: "Končno sem našla trenerja, ki razume moj natrpan urnik. Treningi so kratki, a izjemno učinkoviti. Hvala Jean!",
      stats: { likes: 11, hearts: 2, fire: 1 },
      image: "https://picsum.photos/seed/fitness-transformation-female-1/400/400"
    },
    {
      user: "Miha L.",
      handle: "@miha_transform",
      date: "14/01/2026",
      text: "Moja moč v fitnesu je eksplodirala. Jean me je naučil pravilne tehnike in progresije. Rezultati so vidni vsak teden!",
      stats: { likes: 15, hearts: 8, fire: 3 },
      image: "https://picsum.photos/seed/fitness-transformation-male-2/400/400"
    }
  ];

  const videoTestimonials = [
    {
      name: "Katarina S.",
      text: "Bila sem izgorela in brez energije. V petih mesecih sem preoblikovala svoje telo in pridobila samozavest, ki je nisem imela nikoli.",
      videoThumb: "https://picsum.photos/seed/gym-transformation-1/400/600"
    },
    {
      name: "Ryan M.",
      text: "Sodelovanje z Jeanom je bila najboljša odločitev. Izgubil sem maščobo na trebuhu, ki se me je držala leta.",
      videoThumb: "https://picsum.photos/seed/gym-transformation-2/400/600"
    },
    {
      name: "Emma D.",
      text: "Jeanov pristop k prehrani je spremenil vse. Jem hrano, ki jo imam rada, in še vedno dosegam svoje cilje.",
      videoThumb: "https://picsum.photos/seed/gym-transformation-3/400/600"
    },
    {
      name: "Gerald L.",
      text: "Kot PT sem mislil, da vem vse, a Jean mi je pokazal nove nivoje programiranja treninga. Moja transformacija je bila neverjetna.",
      videoThumb: "https://picsum.photos/seed/gym-transformation-4/400/600"
    }
  ];

  return (
    <section id="rezultati" className="py-32 bg-dark overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Social Reviews Section */}
        <div className="text-center mb-20">
          <span className="text-accent font-bold tracking-widest text-sm uppercase mb-4 block">NAŠE OCENE</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Kaj pravijo moje stranke?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-32">
          {socialReviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card-dark border-white/5"
            >
              <div className="flex items-center gap-3 mb-6">
                <img src={review.image} alt={review.user} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-sm">{review.user} <span className="text-white/40 font-normal">{review.handle}</span></h4>
                  <p className="text-xs text-white/40">{review.date}</p>
                </div>
              </div>
              <p className="text-white/80 text-sm leading-relaxed mb-6">{review.text}</p>
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className="flex items-center gap-1 text-xs text-white/40">
                  <Heart size={14} className="text-red-500 fill-red-500" /> {review.stats.hearts}
                </div>
                <div className="flex items-center gap-1 text-xs text-white/40">
                  <MessageCircle size={14} /> {review.stats.likes}
                </div>
                <div className="flex items-center gap-1 text-xs text-white/40">
                  <Share2 size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Testimonials Section */}
        <div className="text-center mb-20">
          <span className="text-accent font-bold tracking-widest text-sm uppercase mb-4 block">VIDEO DOKAZI</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Poglej transformacije mojih strank</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {videoTestimonials.map((vid, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col"
            >
              <div className="bg-white/5 p-6 rounded-t-2xl border-x border-t border-white/10 min-h-[160px]">
                <p className="text-sm text-white/80 leading-relaxed italic">"{vid.text}"</p>
              </div>
              <div className="relative aspect-[9/16] rounded-b-2xl overflow-hidden border-x border-b border-white/10 group cursor-pointer">
                <img src={vid.videoThumb} alt={vid.name} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h4 className="font-bold text-lg">{vid.name}</h4>
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <div className="w-0 h-0 border-t-[8px] border-t-transparent border-l-[14px] border-l-white border-b-[8px] border-b-transparent ml-1" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
