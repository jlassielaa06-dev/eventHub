import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { evenements } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class Evenements {

  private _liste = signal<Evenement[]>(evenements);

  liste = this._liste.asReadonly();

  reserver(id: number, nbPlaces: number): void {
    this._liste.update(liste =>
      liste.map(e =>
        e.id === id
          ? {
              ...e,
              placesReservees: e.placesReservees + nbPlaces
            }
          : e
      )
    );
  }


  liberer(id: number, nbPlaces: number): void {
    this._liste.update(liste =>
      liste.map(e =>
        e.id === id
          ? {
              ...e,
              placesReservees: Math.max(
                0,
                e.placesReservees - nbPlaces
              )
            }
          : e
      )
    );
  }


  ajouter(evenement: Evenement): void {
    this._liste.update(liste => [...liste, evenement]);
  }

}
