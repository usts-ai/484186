import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const pricingFeatures = [
  'Accès illimité utilisateurs magasin',
  'Page Aujourd\'hui et code couleur',
  'Ajout produit avec photo et scan',
  'Statistiques et export PDF',
  'Espace administrateur inclus',
  'Support prioritaire',
];

const Pricing: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="tarifs" ref={ref} className="py-20 sm:py-28 bg-[#f8fafc] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-[#007BFF] bg-[#007BFF]/10 mb-4">
            Tarification
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mb-4">Un tarif unique, transparent</h2>
          <p className="text-[#333333]/70 max-w-xl mx-auto">
            150 € HT par mois par magasin. Prélèvement bancaire automatique.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="max-w-lg mx-auto"
        >
          <div className="relative p-8 sm:p-10 rounded-3xl bg-white border-2 border-[#007BFF]/20 shadow-xl shadow-[#007BFF]/10 overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-[#007BFF]/20 to-[#7B1FA2]/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white">
                  Populaire
                </span>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl sm:text-6xl font-bold text-[#0a1628]">150</span>
                  <span className="text-2xl text-[#333333]/60">€ HT</span>
                </div>
                <p className="text-[#333333]/60 mt-1">par magasin / mois</p>
              </div>

              <ul className="space-y-4 mb-8">
                {pricingFeatures.map((item, i) => (
                  <motion.li
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    className="flex items-start gap-3 text-[#333333]/80 text-sm sm:text-base"
                  >
                    <svg className="w-5 h-5 text-[#40E0D0] shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </motion.li>
                ))}
              </ul>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 text-base font-semibold text-white rounded-2xl bg-gradient-to-r from-[#007BFF] via-[#7B1FA2] to-[#007BFF] bg-[length:200%_100%] hover:bg-right transition-all duration-500 shadow-lg shadow-[#007BFF]/25"
              >
                Commencer maintenant
              </motion.button>

              <p className="text-center text-xs text-[#333333]/50 mt-4">
                Prélèvement SEPA · Blocage automatique en cas d&apos;impayé
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
