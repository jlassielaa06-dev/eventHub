import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements',
  standalone: true,
  pure: true
})
export class FiltreEvenements implements PipeTransform {

  transform(
    evenements: Evenement[],
    recherche: string,
    categorie: string
  ): Evenement[] {

    const texte = recherche.toLowerCase().trim();

    return evenements.filter(evenement => {

      const correspondTexte =
        evenement.titre.toLowerCase().includes(texte) ||
        evenement.club.toLowerCase().includes(texte);

      const correspondCategorie =
        categorie === 'Toutes' ||
        evenement.categorie === categorie;

      return correspondTexte && correspondCategorie;
    });
  }
}
