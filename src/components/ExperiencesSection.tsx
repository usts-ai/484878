import { motion } from 'framer-motion';
import { experiences } from '../data/mockData';

const categoryColors: Record<string, string> = {
  Nature: 'from-[#66BB6A] to-[#40E0D0]',
  Gastronomie: 'from-[#DEB887] to-[#FFA500]',
  Culture: 'from-[#7B1FA2] to-[#00BFFF]',
  Aventure: 'from-[#00BFFF] to-[#40E0D0]',
};

export default function ExperiencesSection() {
  return (
    <section id="experiences" className="py-20 md:py-28 bg-gradient-to-b from-[#F0FAFA] to-[#FFF8F0] relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#40E0D0]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#00BFFF] font-semibold text-sm tracking-widest uppercase">
            Expériences culturelles
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a3a4a]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Vivez la France autrement
          </h2>
          <p className="mt-4 text-[#5a7a8a] max-w-xl mx-auto">
            Des activités uniques sélectionnées pour sublimer votre découverte des villages français.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex flex-col sm:flex-row bg-white rounded-2xl overflow-hidden shadow-lg shadow-[#40E0D0]/5 border border-gray-100 hover:shadow-2xl hover:shadow-[#40E0D0]/10 transition-all duration-500"
            >
              <div className="relative sm:w-2/5 aspect-[16/10] sm:aspect-auto overflow-hidden">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r ${categoryColors[exp.category]} text-white text-xs font-bold shadow-lg`}>
                  {exp.category}
                </div>
              </div>
              <div className="flex-1 p-5 sm:p-6 flex flex-col justify-center">
                <h3
                  className="text-lg sm:text-xl font-bold text-[#1a3a4a] group-hover:text-[#00BFFF] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {exp.title}
                </h3>
                <div className="mt-4 flex items-center gap-4 text-sm text-[#5a7a8a]">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {exp.duration}
                  </span>
                  <span className="flex items-center gap-1.5 font-semibold text-[#FFA500]">
                    {exp.price}
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-4 self-start text-sm font-semibold text-[#40E0D0] hover:text-[#00BFFF] flex items-center gap-1 transition-colors group/btn"
                >
                  En savoir plus
                  <svg className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
