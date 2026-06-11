import { useState } from 'react';
import { motion } from 'framer-motion';
import { departments, Department } from '../data/mockData';

export default function SearchSection() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Department | null>(null);

  const filtered = departments.filter(
    (d) =>
      d.name.toLowerCase().includes(query.toLowerCase()) ||
      d.code.includes(query) ||
      d.region.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section id="carte" className="relative py-20 md:py-28 bg-gradient-to-b from-[#F0FAFA] to-white overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#40E0D0]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#FFA500]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="text-[#40E0D0] font-semibold text-sm tracking-widest uppercase">
            Exploration
          </span>
          <h2
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold text-[#1a3a4a]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Trouvez votre département
          </h2>
          <p className="mt-4 text-[#5a7a8a] max-w-xl mx-auto">
            Recherchez par nom ou code départemental, puis explorez la carte interactive de la France.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative flex items-center bg-white rounded-2xl shadow-xl shadow-[#40E0D0]/10 border border-[#40E0D0]/20 overflow-hidden">
              <svg className="w-5 h-5 text-[#40E0D0] ml-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un département (ex : Provence, 13, Bretagne...)"
                className="flex-1 px-4 py-4 sm:py-5 text-[#1a3a4a] placeholder-[#9ab5c0] bg-transparent outline-none text-sm sm:text-base"
              />
              <button
                type="button"
                className="mr-2 px-5 py-2.5 sm:py-3 bg-gradient-to-r from-[#40E0D0] to-[#00BFFF] text-white font-semibold rounded-xl text-sm hover:shadow-lg hover:shadow-[#40E0D0]/30 transition-all"
              >
                Rechercher
              </button>
            </div>
          </div>

          {query && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 bg-white rounded-xl shadow-lg border border-[#40E0D0]/10 overflow-hidden"
            >
              {filtered.length > 0 ? (
                filtered.map((dept) => (
                  <button
                    key={dept.id}
                    type="button"
                    onClick={() => {
                      setSelected(dept);
                      setQuery(dept.name);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-[#40E0D0]/5 transition-colors text-left border-b border-gray-50 last:border-0"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#40E0D0]/10 text-[#40E0D0] font-bold text-xs flex items-center justify-center">
                      {dept.code}
                    </span>
                    <div>
                      <p className="text-[#1a3a4a] font-medium text-sm">{dept.name}</p>
                      <p className="text-[#9ab5c0] text-xs">{dept.region}</p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-[#9ab5c0] text-sm">Aucun département trouvé</p>
              )}
            </motion.div>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-[#40E0D0]/10 to-[#00BFFF]/10 rounded-3xl p-6 sm:p-8 border border-[#40E0D0]/20">
              <svg viewBox="0 0 100 100" className="w-full max-w-md mx-auto">
                <defs>
                  <linearGradient id="franceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#40E0D0" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00BFFF" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  d="M45,8 L55,6 L62,10 L68,8 L72,14 L78,12 L82,18 L85,25 L88,32 L90,40 L88,48 L85,55 L82,62 L78,70 L72,78 L65,85 L58,90 L50,92 L42,90 L35,85 L28,78 L22,70 L18,62 L15,55 L12,48 L10,40 L12,32 L15,25 L18,18 L22,12 L28,8 L35,6 L42,8 Z"
                  fill="url(#franceGrad)"
                  stroke="#40E0D0"
                  strokeWidth="0.5"
                  className="drop-shadow-lg"
                />
                {departments.map((dept) => (
                  <g key={dept.id}>
                    <motion.circle
                      cx={dept.mapX}
                      cy={dept.mapY}
                      r={selected?.id === dept.id ? 4 : 2.5}
                      fill={selected?.id === dept.id ? '#FFA500' : '#40E0D0'}
                      stroke="white"
                      strokeWidth="0.5"
                      className="cursor-pointer"
                      whileHover={{ scale: 1.8 }}
                      onClick={() => setSelected(dept)}
                      style={{ filter: selected?.id === dept.id ? 'drop-shadow(0 0 6px #FFA500)' : 'none' }}
                    />
                    {selected?.id === dept.id && (
                      <motion.circle
                        cx={dept.mapX}
                        cy={dept.mapY}
                        r={6}
                        fill="none"
                        stroke="#FFA500"
                        strokeWidth="0.3"
                        initial={{ scale: 0, opacity: 1 }}
                        animate={{ scale: 2, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      />
                    )}
                  </g>
                ))}
              </svg>
              <p className="text-center text-[#9ab5c0] text-xs mt-4">
                Cliquez sur un point pour explorer un département
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-2xl shadow-[#40E0D0]/10 border border-[#40E0D0]/10"
              >
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img src={selected.image} alt={selected.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a4a]/80 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#40E0D0] text-white text-xs font-semibold">
                      {selected.code} · {selected.region}
                    </span>
                    <h3
                      className="mt-2 text-2xl font-bold text-white"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {selected.name}
                    </h3>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[#5a7a8a] leading-relaxed">{selected.description}</p>
                  <div className="mt-4 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#40E0D0]/10 flex items-center justify-center">
                        <span className="text-[#40E0D0] font-bold text-lg">{selected.villages}</span>
                      </div>
                      <span className="text-sm text-[#5a7a8a]">villages référencés</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-[#FFA500] to-[#FF8C00] text-white font-semibold hover:shadow-lg hover:shadow-[#FFA500]/30 transition-all"
                  >
                    Découvrir le département
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/60 backdrop-blur rounded-3xl p-8 sm:p-12 text-center border border-dashed border-[#40E0D0]/30">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#40E0D0]/10 flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-[#40E0D0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#1a3a4a] mb-2">Sélectionnez un département</h3>
                <p className="text-[#9ab5c0] text-sm">
                  Utilisez la recherche ou cliquez sur la carte pour afficher les détails.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
