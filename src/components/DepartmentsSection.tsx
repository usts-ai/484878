import { motion } from 'framer-motion';
import { departments } from '../data/mockData';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
};

export default function DepartmentsSection() {
  return (
    <section id="departements" className="py-20 md:py-28 bg-[#1a3a4a] relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 border border-[#40E0D0] rounded-full" />
        <div className="absolute bottom-20 right-10 w-96 h-96 border border-[#FFA500] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#40E0D0] font-semibold text-sm tracking-widest uppercase">
            Nos départements
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Explorez la France authentique
          </h2>
          <p className="mt-4 text-white/60 max-w-xl mx-auto">
            Plus de 100 pages départementales personnalisées pour une immersion totale dans le patrimoine français.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {departments.map((dept) => (
            <motion.article
              key={dept.id}
              variants={item}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={dept.image}
                  alt={dept.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a4a] via-[#1a3a4a]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="inline-block self-start px-3 py-1 rounded-full bg-[#40E0D0]/20 backdrop-blur text-[#40E0D0] text-xs font-semibold mb-3 border border-[#40E0D0]/30">
                  {dept.code} · {dept.region}
                </span>
                <h3
                  className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#40E0D0] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {dept.name}
                </h3>
                <p className="mt-2 text-white/70 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                  {dept.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-white/60 text-sm">{dept.villages} villages</span>
                  <span className="w-8 h-8 rounded-full bg-[#FFA500] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
