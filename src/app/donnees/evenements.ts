
import { Evenement } from '../modeles/evenement';

export const evenements: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier de développement Angular',
    description: 'Découverte des composants et des fonctionnalités essentielles d Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date(2027, 0, 10, 14, 0),
    lieu: 'ISET Radès',
    capacite: 30,
    placesReservees: 12,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence sur l intelligence artificielle',
    description: 'Une conférence pour découvrir les applications de l intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date(2027, 0, 15, 10, 0),
    lieu: 'Amphithéâtre',
    capacite: 100,
    placesReservees: 45,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Compétition de programmation',
    description: 'Un challenge de programmation destiné aux étudiants passionnés.',
    categorie: 'competition',
    club: 'Club Programmation',
    date: new Date(2027, 0, 20, 9, 0),
    lieu: 'Laboratoire informatique',
    capacite: 25,
    placesReservees: 24,
    gratuit: true
  },
  {
    id: 4,
    titre: 'Sortie à Sidi Bou Saïd',
    description: 'Une journée de découverte et de partage entre étudiants.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: new Date(2027, 1, 5, 8, 0),
    lieu: 'Sidi Bou Saïd',
    capacite: 40,
    placesReservees: 40,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier de création de sites web',
    description: 'Apprentissage des bases de HTML et CSS à travers des exercices pratiques.',
    categorie: 'atelier',
    club: 'Club Web',
    date: new Date(2027, 1, 12, 13, 0),
    lieu: 'Salle informatique 2',
    capacite: 20,
    placesReservees: 8,
    gratuit: false
  },
  {
    id: 6,
    titre: 'Conférence sur la cybersécurité',
    description: 'Présentation des risques numériques et des bonnes pratiques de sécurité.',
    categorie: 'conference',
    club: 'Club Sécurité',
    date: new Date(2027, 1, 18, 11, 0),
    lieu: 'Salle de conférence',
    capacite: 80,
    placesReservees: 30,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Ancien atelier de robotique',
    description: 'Initiation à la robotique et découverte des petits robots programmables.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date(2026, 10, 15, 14, 0),
    lieu: 'ISET Radès',
    capacite: 25,
    placesReservees: 25,
    gratuit: true
  },
  {
    id: 8,
    titre: 'Compétition de design',
    description: 'Concours de création graphique entre les étudiants.',
    categorie: 'competition',
    club: 'Club Design',
    date: new Date(2027, 2, 2, 9, 0),
    lieu: 'Salle polyvalente',
    capacite: 35,
    placesReservees: 10,
    gratuit: false
  }
];
