import { RouterLink } from '@angular/router';
import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';

import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {

  private session = inject(Session);
  private reservations = inject(Reservations);
  private evenements = inject(Evenements);

  // Récupérer uniquement les réservations de l'utilisateur connecté
  mesReservations = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur) return [];

    return this.reservations.liste().filter(
      r => r.email === utilisateur.email
    );
  });

  // Récupérer l'événement correspondant à une réservation
  trouverEvenement(id: number) {
    return this.evenements.liste().find(
      e => e.id === id
    );
  }

  // Annuler une réservation
  annulerReservation(id: number): void {
    const reservation = this.mesReservations().find(
      r => r.id === id
    );

    if (!reservation) return;

    this.reservations.annuler(reservation.id);

    this.evenements.liberer(
      reservation.evenementId,
      reservation.nbPlaces
    );
  }
}
