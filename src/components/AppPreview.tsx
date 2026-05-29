import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { mockProducts, statusColors } from '../data/mockData';

const AppPreview: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="application" ref={ref} className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium text-[#7B1FA2] bg-[#7B1FA2]/10 mb-4">
              Interface magasin
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0a1628] mb-4">
              Le code couleur qui parle à vos équipes
            </h2>
            <p className="text-[#333333]/70 text-base sm:text-lg mb-8 leading-relaxed">
              Rouge pour retirer, orange pour vérifier aujourd&apos;hui, jaune pour demain.
              Chaque produit est identifiable en un regard sur mobile, tablette ou ordinateur.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-8">
              {Object.entries(statusColors).map(([key, val], i) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-[#f8fafc] border border-gray-100"
                >
                  <div className={`w-3 h-3 rounded-full ${val.bg} shrink-0`} />
                  <span className="text-sm font-medium text-[#333333]">{val.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {['Recherche code-barres', 'Photo produit', 'Remises -30 % / -50 %'].map((tag, i) => (
                <motion.span
                  key={tag}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="px-4 py-2 text-xs sm:text-sm rounded-full bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10 text-[#007BFF] font-medium border border-[#007BFF]/20"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#007BFF]/15">
              <img
                src="https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=800&q=80"
                alt=""
                className="w-full h-48 sm:h-64 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1628] via-[#0a1628]/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 space-y-2">
                {mockProducts.map((product, i) => (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.12 }}
                    whileHover={{ scale: 1.02, x: 4 }}
                    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10"
                  >
                    <div className={`w-1.5 h-10 rounded-full ${statusColors[product.status].bg}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium text-sm truncate">{product.name}</p>
                      <p className="text-white/50 text-xs">
                        {product.rayon} · DLC {product.dlc}
                      </p>
                    </div>
                    <button
                      type="button"
                      className={`shrink-0 px-3 py-1.5 text-xs font-semibold rounded-lg ${
                        product.status === 'red'
                          ? 'bg-red-500/90 text-white'
                          : product.status === 'orange'
                          ? 'bg-orange-500/90 text-white'
                          : 'bg-white/20 text-white'
                      }`}
                    >
                      {product.action}
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;
