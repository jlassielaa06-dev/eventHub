import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';

@Injectable({
  providedIn: 'root'
})
export class Reservations {

  private _liste = signal<Reservation[]>([]);
  //On déclare un signal privé _liste qui contient un tableau de réservations, initialement vide.
  
  liste = this._liste.asReadonly();

  ajouter(reservation: Reservation) {
    this._liste.update(liste => [...liste, reservation]);
  }

  annuler(id: number) {
    this._liste.update(liste =>
      liste.filter(r => r.id !== id)
    );
  }
}
