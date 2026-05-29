import React from 'react';
import { motion } from 'framer-motion';

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com' },
  { name: 'Twitter', href: 'https://twitter.com' },
  { name: 'Facebook', href: 'https://facebook.com' },
];

const footerLinks = {
  Produit: ['Fonctionnalités', 'Tarifs', 'Sécurité', 'Mises à jour'],
  Entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
  Légal: ['Mentions légales', 'CGU', 'Confidentialité', 'Cookies'],
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060d18] text-white/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#007BFF] to-[#40E0D0] flex items-center justify-center">
                <span className="text-white font-bold text-sm">DP</span>
              </div>
              <span className="text-white font-bold text-lg">
                DLC <span className="text-[#40E0D0]">Pilot</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-xs">
              La solution SaaS de référence pour le contrôle des DLC et DDM en magasin alimentaire.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#40E0D0] hover:border-[#40E0D0]/50 transition-colors text-xs font-medium"
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4 text-sm">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="/#accueil"
                      whileHover={{ x: 4, color: '#40E0D0' }}
                      className="text-sm hover:text-[#40E0D0] transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2026 DLC Pilot. Tous droits réservés.
          </p>
          <p className="text-xs text-white/40">
            150 € HT / magasin / mois · Prélèvement SEPA
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
