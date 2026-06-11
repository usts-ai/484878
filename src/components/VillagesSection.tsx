import { motion } from 'framer-motion';
import { villages } from '../data/mockData';

export default function VillagesSection() {
  return (
    <section id="villages" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#FFA500] font-semibold text-sm tracking-widest uppercase">
              Villages d&apos;exception
            </span>
            <h2
              className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a3a4a]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Joyaux du patrimoine
            </h2>
          </motion.div>
          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            type="button"
            className="self-start md:self-auto px-6 py-3 rounded-full border-2 border-[#40E0D0] text-[#1a3a4a] font-semibold text-sm hover:bg-[#40E0D0] hover:text-white transition-all duration-300"
          >
            Voir tous les villages
          </motion.button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {villages.map((village, i) => (
            <motion.article
              key={village.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-[#40E0D0]/5 border border-gray-100 hover:shadow-xl hover:shadow-[#40E0D0]/15 transition-shadow duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={village.image}
                  alt={village.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-[#FFA500] text-xs font-bold">
                    {village.tag}
                  </span>
                </div>
                <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-[#1a3a4a]/70 backdrop-blur">
                  <svg className="w-3.5 h-3.5 text-[#FFA500]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-white text-xs font-semibold">{village.rating}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-[#9ab5c0] text-xs font-medium uppercase tracking-wider">{village.department}</p>
                <h3
                  className="mt-1 text-lg font-bold text-[#1a3a4a] group-hover:text-[#00BFFF] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {village.name}
                </h3>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
