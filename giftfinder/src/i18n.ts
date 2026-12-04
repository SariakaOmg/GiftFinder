export type Language = 'fr' | 'mg' | 'en';

export const messages = {
  fr: {
    login: 'Connexion', signup: 'Inscription', name: 'Nom', email: 'Email', password: 'Mot de passe',
    createAccount: 'Créer mon compte', signIn: 'Se connecter', google: 'Continuer avec Google',
    perfectGift: 'Trouvez le cadeau parfait', loginSubtitle: 'Connectez-vous pour enregistrer vos favoris et votre historique.',
    fillFields: 'Veuillez remplir tous les champs.', loginError: 'Impossible de se connecter.', signupError: 'Impossible de créer le compte.',
    networkError: 'Vérifiez votre connexion Internet puis réessayez.', googleError: 'Connexion Google impossible. Réessayez.',
    welcome: 'Que souhaitez-vous offrir ?', categories: 'Catégories', allGifts: 'Tous les cadeaux', gifts: 'cadeaux',
    favorites: 'Mes favoris', history: 'Historique', findGift: 'Trouver un cadeau', settings: 'Paramètres', darkMode: 'Mode sombre', language: 'Langue',
  },
  mg: {
    login: 'Miditra', signup: 'Hisoratra anarana', name: 'Anarana', email: 'Mailaka', password: 'Teny miafina',
    createAccount: 'Hamorona ny kaonty', signIn: 'Miditra', google: 'Tohizo amin’ny Google',
    perfectGift: 'Tadiavo ny fanomezana tsara', loginSubtitle: 'Midira mba hitahiry ny tianao sy ny tantara.',
    fillFields: 'Fenoy ny saha rehetra.', loginError: 'Tsy afaka miditra.', signupError: 'Tsy afaka mamorona kaonty.',
    networkError: 'Hamarino ny Internet, avy eo andramo indray.', googleError: 'Tsy afaka miditra amin’ny Google.',
    welcome: 'Inona no tianao homena ?', categories: 'Sokajy', allGifts: 'Fanomezana rehetra', gifts: 'fanomezana',
    favorites: 'Tiako indrindra', history: 'Tantara', findGift: 'Mitady fanomezana', settings: 'Fandrindrana', darkMode: 'Maizina', language: 'Tenim-pirenena',
  },
  en: {
    login: 'Login', signup: 'Sign up', name: 'Name', email: 'Email', password: 'Password',
    createAccount: 'Create account', signIn: 'Sign in', google: 'Continue with Google',
    perfectGift: 'Find the perfect gift', loginSubtitle: 'Sign in to save favorites and history.',
    fillFields: 'Please fill in all fields.', loginError: 'Unable to sign in.', signupError: 'Unable to create account.',
    networkError: 'Check your Internet connection and try again.', googleError: 'Google sign-in failed. Please try again.',
    welcome: 'What would you like to offer?', categories: 'Categories', allGifts: 'All gifts', gifts: 'gifts',
    favorites: 'My favorites', history: 'History', findGift: 'Find a gift', settings: 'Settings', darkMode: 'Dark mode', language: 'Language',
  },
} as const;

export function getLanguage(): Language {
  const value = localStorage.getItem('giftfinder-language');
  return value === 'mg' || value === 'en' ? value : 'fr';
}

export function setLanguage(language: Language) {
  localStorage.setItem('giftfinder-language', language);
  document.documentElement.lang = language;
  window.dispatchEvent(new CustomEvent('giftfinder-language-change', { detail: language }));
}

export function t(key: keyof typeof messages.fr, language = getLanguage()) {
  return messages[language][key as keyof typeof messages[typeof language]] as string;
}
