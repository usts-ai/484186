import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Contrôlez', 'vos', 'DLC', 'en', 'toute', 'simplicité'];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a1628]"
    >
      <motion.div style={{ y: yBg }} className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-[#0d2240] to-[#1a0a2e]" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #007BFF33 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, #7B1FA233 0%, transparent 40%),
              radial-gradient(circle at 60% 80%, #40E0D033 0%, transparent 45%)`,
          }}
        />
        <img
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1920&q=80"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-15 mix-blend-overlay"
        />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-[#40E0D0]/40"
            style={{ left: `${15 + i * 14}%`, top: `${20 + (i % 3) * 25}%` }}
            animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </div>

      <motion.div style={{ y: yText, opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 sm:mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#40E0D0] animate-pulse" />
              <span className="text-xs sm:text-sm text-white/80">SaaS pour magasins alimentaires</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-2 sm:mr-3 ${
                    word === 'DLC' ? 'text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] via-[#40E0D0] to-[#7B1FA2]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="text-base sm:text-lg text-white/70 max-w-xl mb-8 leading-relaxed"
            >
              DLC Pilot aide vos équipes en magasin à gérer les dates limites de consommation et
              les dates de durabilité minimale. Simple, rapide, optimisé mobile.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-base font-semibold text-white rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] shadow-xl shadow-[#007BFF]/25"
              >
                Démarrer maintenant
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 text-base font-semibold text-white/90 rounded-full border border-white/20 hover:bg-white/5 transition-colors"
              >
                Voir la démo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              className="flex items-center gap-6 mt-10 pt-8 border-t border-white/10"
            >
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white">127+</p>
                <p className="text-xs sm:text-sm text-white/50">Magasins équipés</p>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#40E0D0]">-32 %</p>
                <p className="text-xs sm:text-sm text-white/50">Gaspillage en moins</p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 mx-auto w-[280px] sm:w-[300px] rounded-[2.5rem] border-4 border-white/10 bg-[#111827] shadow-2xl shadow-[#007BFF]/20 overflow-hidden"
              >
                <div className="h-7 bg-[#0a1628] flex items-center justify-center">
                  <div className="w-20 h-1 rounded-full bg-white/20" />
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-semibold text-sm">Aujourd&apos;hui</span>
                    <span className="text-[#40E0D0] text-xs">12 alertes</span>
                  </div>
                  {[
                    { name: 'Yaourt nature', color: 'bg-red-500', tag: 'Retirer' },
                    { name: 'Jambon blanc', color: 'bg-orange-500', tag: '-30 %' },
                    { name: 'Salade', color: 'bg-yellow-400', tag: 'Demain' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.2 + i * 0.15 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5"
                    >
                      <div className={`w-2 h-8 rounded-full ${item.color}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-white text-sm truncate">{item.name}</p>
                        <p className="text-white/40 text-xs">Frais · DLC 29/05</p>
                      </div>
                      <span className="text-xs px-2 py-1 rounded-md bg-white/10 text-white/80">{item.tag}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -left-4 sm:-left-8 top-1/4 z-20 px-4 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl"
              >
                <p className="text-[#40E0D0] text-2xl font-bold">-50 %</p>
                <p className="text-white/60 text-xs">Remise appliquée</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-2 sm:-right-6 bottom-1/4 z-20 px-4 py-3 rounded-2xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] shadow-xl"
              >
                <p className="text-white text-lg font-bold">PDF</p>
                <p className="text-white/80 text-xs">Export rapport</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs">Découvrir</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border-2 border-white/30 flex justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#40E0D0]" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
