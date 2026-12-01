export interface Gift {
  id: number;
  name: string;
  price: number;       // en Ariary
  emoji: string;       // remplace par photos: string[] quand tu auras les vraies images
  color: string;
  category: string;
  tags: string[];
  rating: number;
  description: string;
  comments: string[];
}

export const GIFTS: Gift[] = [
  { id: 0, name: 'Enceinte Bluetooth', price: 85000, emoji: '🔊', color: '#6C63FF', category: 'Tech', tags: ['Musique', 'Tech'], rating: 4.5, description: 'Son puissant, 12 h d’autonomie, résistante aux éclaboussures.', comments: ['Super son, parfaite pour les soirées !'] },
  { id: 1, name: 'Coffret de thé malgache', price: 25000, emoji: '🍵', color: '#2E9E6B', category: 'Cuisine', tags: ['Cuisine', 'Maison'], rating: 4.2, description: 'Six variétés de thé et de vanille, cultivées localement.', comments: [] },
  { id: 2, name: 'Sac en raphia', price: 45000, emoji: '👜', color: '#E58A3A', category: 'Mode', tags: ['Mode', 'Voyage'], rating: 4.7, description: 'Tissé à la main, doublure en coton, deux anses.', comments: ['Très joli et solide.'] },
  { id: 3, name: 'Livre de cuisine malgache', price: 30000, emoji: '📖', color: '#B5483A', category: 'Cuisine', tags: ['Cuisine', 'Lecture'], rating: 4.4, description: '120 recettes traditionnelles illustrées.', comments: [] },
  { id: 4, name: 'Montre élégante', price: 120000, emoji: '⌚', color: '#2B3A67', category: 'Mode', tags: ['Mode', 'Tech'], rating: 4.6, description: 'Boîtier acier, bracelet en cuir, étanche 30 m.', comments: [] },
  { id: 5, name: 'Bougie vanille', price: 15000, emoji: '🕯️', color: '#D9A441', category: 'Maison', tags: ['Maison', 'Beauté'], rating: 4.3, description: 'Cire naturelle, 40 h de combustion.', comments: [] },
  { id: 6, name: 'Parfum floral', price: 95000, emoji: '🌸', color: '#D1578A', category: 'Beauté', tags: ['Beauté', 'Mode'], rating: 4.8, description: 'Notes d’ylang-ylang et de jasmin, flacon 50 ml.', comments: [] },
  { id: 7, name: 'Casque audio', price: 150000, emoji: '🎧', color: '#3B7DD8', category: 'Musique', tags: ['Musique', 'Tech'], rating: 4.6, description: 'Réduction de bruit active, 30 h d’autonomie.', comments: [] },
];

export const CATEGORIES = [['🎵', 'Musique'], ['🍳', 'Cuisine'], ['👗', 'Mode'], ['💻', 'Tech'], ['🏡', 'Maison'], ['💄', 'Beauté']];
export const RECIPIENTS = [['👩', 'Maman'], ['👨', 'Papa'], ['💑', 'Conjoint(e)'], ['🧒', 'Enfant'], ['🧑‍🤝‍🧑', 'Ami(e)'], ['💼', 'Collègue']];
export const OCCASIONS = [['🎂', 'Anniversaire'], ['💍', 'Mariage'], ['🎄', 'Noël'], ['❤️', 'Saint-Valentin'], ['🎓', 'Diplôme'], ['🙏', 'Remerciement']];
export const BUDGETS: [string, number][] = [['Moins de 20 000 Ar', 20000], ['20 000 – 50 000 Ar', 50000], ['50 000 – 100 000 Ar', 100000], ['Plus de 100 000 Ar', 1e9]];
export const INTERESTS = ['Musique', 'Cuisine', 'Mode', 'Tech', 'Maison', 'Beauté', 'Lecture', 'Voyage'];

export const fmt = (n: number) => n.toLocaleString('fr-FR') + ' Ar';
export const stars = (r: number) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
