import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'etatPlaces',
  standalone: true,
  pure: true
})
export class EtatPlaces implements PipeTransform {

  transform(
    capacite: number,
    placesReservees: number,
    seuil: number = 5
  ): string {

    const restantes = capacite - placesReservees;

    if (restantes <= 0) {
      return 'Complet';
    }

    if (restantes === 1) {
      return 'Dernière place !';
    }

    if (restantes < seuil) {
      return `Plus que ${restantes} places`;
    }

    return `${restantes} places disponibles`;
  }
}
