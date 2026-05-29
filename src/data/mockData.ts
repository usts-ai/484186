export const navLinks = [
  { label: 'Fonctionnalités', href: '#fonctionnalites' },
  { label: 'Application', href: '#application' },
  { label: 'Statistiques', href: '#statistiques' },
  { label: 'Tarifs', href: '#tarifs' },
];

export const features = [
  {
    title: 'Page Aujourd\'hui',
    description:
      'Visualisez en un coup d\'oeil tous les produits nécessitant une vérification immédiate, triés par urgence.',
    color: 'from-[#007BFF] to-[#40E0D0]',
  },
  {
    title: 'Code couleur intelligent',
    description:
      'Rouge, orange, jaune : identifiez instantanément les produits à retirer, vérifier aujourd\'hui ou demain.',
    color: 'from-[#7B1FA2] to-[#007BFF]',
  },
  {
    title: 'Ajout rapide par scan',
    description:
      'Photo, code-barres, rayon, DLC/DDM, prix et UVC : enregistrez un produit en quelques secondes.',
    color: 'from-[#40E0D0] to-[#7B1FA2]',
  },
  {
    title: 'Actions en magasin',
    description:
      'Retirez un produit ou appliquez des remises de -30 % et -50 % directement depuis l\'interface.',
    color: 'from-[#007BFF] to-[#7B1FA2]',
  },
  {
    title: 'Statistiques avancées',
    description:
      'Suivez vos performances quotidiennes et mensuelles avec comparatifs N/N-1 et export PDF.',
    color: 'from-[#7B1FA2] to-[#40E0D0]',
  },
  {
    title: 'Espace administrateur',
    description:
      'Gérez les comptes magasins, supervisez les utilisateurs et contrôlez les abonnements.',
    color: 'from-[#40E0D0] to-[#007BFF]',
  },
];

export const mockProducts = [
  { name: 'Yaourt nature', rayon: 'Frais', dlc: '29/05', status: 'red', action: 'Retirer' },
  { name: 'Jambon blanc', rayon: 'Charcuterie', dlc: '30/05', status: 'orange', action: '-30 %' },
  { name: 'Salade mélangée', rayon: 'Frais', dlc: '31/05', status: 'yellow', action: 'Vérifier' },
  { name: 'Pain de mie', rayon: 'Épicerie', dlc: '02/06', status: 'green', action: 'OK' },
];

export const statusColors: Record<string, { bg: string; label: string }> = {
  red: { bg: 'bg-red-500', label: 'À retirer' },
  orange: { bg: 'bg-orange-500', label: 'Aujourd\'hui' },
  yellow: { bg: 'bg-yellow-400', label: 'Demain' },
  green: { bg: 'bg-emerald-500', label: 'Conforme' },
};

export const monthlyStats = [
  { month: 'Jan', current: 42, previous: 38 },
  { month: 'Fév', current: 55, previous: 48 },
  { month: 'Mar', current: 48, previous: 52 },
  { month: 'Avr', current: 61, previous: 45 },
  { month: 'Mai', current: 53, previous: 50 },
];

export const kpis = [
  { label: 'Produits vérifiés', value: '1 247', change: '+12 %' },
  { label: 'Gaspillage évité', value: '3,2 t', change: '+8 %' },
  { label: 'Remises appliquées', value: '384', change: '+15 %' },
  { label: 'Magasins actifs', value: '127', change: '+5 %' },
];

export const steps = [
  { num: '01', title: 'Connexion sécurisée', text: 'Accédez à votre espace magasin en toute sécurité.' },
  { num: '02', title: 'Vérification quotidienne', text: 'Consultez la page Aujourd\'hui et agissez sur les alertes.' },
  { num: '03', title: 'Suivi et rapports', text: 'Analysez vos statistiques et exportez vos rapports PDF.' },
];
