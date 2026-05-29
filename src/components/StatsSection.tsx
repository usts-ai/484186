import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { monthlyStats, kpis } from '../data/mockData';

const maxVal = Math.max(...monthlyStats.flatMap((d) => [d.current, d.previous]));

const StatsSection: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="statistiques" ref={ref} className="py-20 sm:py-28 bg-[#0a1628] relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1610835926462-d01cf63c0e61?w=1200&q=80"
          alt=""
          className="w-full h-full object-cover opacity-5"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-[#40E0D0] bg-[#40E0D0]/10 mb-4">
            Statistiques
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Pilotez vos performances en temps réel
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Comparatifs mensuels N/N-1, rapports PDF et indicateurs quotidiens pour chaque magasin.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10 sm:mb-14">
          {kpis.map((kpi, i) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors"
            >
              <p className="text-white/50 text-xs sm:text-sm mb-2">{kpi.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">{kpi.value}</p>
              <p className="text-[#40E0D0] text-sm font-medium">{kpi.change}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-white">Produits traités par mois</h3>
            <div className="flex gap-4 text-sm">
              <span className="flex items-center gap-2 text-white/70">
                <span className="w-3 h-3 rounded-sm bg-[#007BFF]" />
                2026
              </span>
              <span className="flex items-center gap-2 text-white/70">
                <span className="w-3 h-3 rounded-sm bg-[#40E0D0]/50" />
                2025
              </span>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 sm:h-56">
            {monthlyStats.map((data, i) => (
              <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end justify-center gap-1 h-36 sm:h-44">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={inView ? { height: `${(data.previous / maxVal) * 100}%` } : { height: 0 }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[40%] max-w-[24px] rounded-t-md bg-[#40E0D0]/40 min-h-[4px]"
                  />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={inView ? { height: `${(data.current / maxVal) * 100}%` } : { height: 0 }}
                    transition={{ delay: 0.55 + i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-[40%] max-w-[24px] rounded-t-md bg-gradient-to-t from-[#007BFF] to-[#40E0D0] min-h-[4px] shadow-lg shadow-[#007BFF]/30"
                  />
                </div>
                <span className="text-white/50 text-xs sm:text-sm">{data.month}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
