import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'triEvenements',
  standalone: true,
  pure: true
})
export class TriEvenements implements PipeTransform {

  transform(
    evenements: Evenement[],
    critere: string
  ): Evenement[] {

    const resultat = [...evenements];

    switch (critere) {

      case 'dateCroissante':
        return resultat.sort(
          (a, b) => a.date.getTime() - b.date.getTime()
        );

      case 'dateDecroissante':
        return resultat.sort(
          (a, b) => b.date.getTime() - a.date.getTime()
        );

      case 'places':
        return resultat.sort(
          (a, b) =>
            (a.capacite - a.placesReservees) -
            (b.capacite - b.placesReservees)
        );

      default:
        return resultat;
    }
  }
}
