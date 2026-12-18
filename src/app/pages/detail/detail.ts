import { Component, inject, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe ,DecimalPipe} from '@angular/common';

import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { EtatPlaces } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-detail',
  imports: [RouterLink, DatePipe,DecimalPipe,EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {

  // Récupération automatique de l'ID depuis l'URL
  id = input<string>();

  // Injection des services
  serviceEvenements = inject(Evenements);
  serviceReservations = inject(Reservations);
  session = inject(Session);

  // Recherche de l'événement correspondant à l'ID
  evenement = computed(() =>
    this.serviceEvenements.liste().find(
      e => e.id === Number(this.id())
    )
  );

  // Vérifier si l'événement est terminé
  estTermine = computed(() => {
    const event = this.evenement();
    return event ? event.date < new Date() : false;
  });

  // Calculer le pourcentage de remplissage
  pourcentageRemplissage = computed(() => {
    const event = this.evenement();

    if (!event || event.capacite <= 0) {
      return 0;
    }

    return Math.min(
      100,
      (event.placesReservees / event.capacite) * 100
    );
  });

  // Vérifier si l'utilisateur est déjà inscrit
  dejaInscrit = computed(() => {
    const event = this.evenement();
    const utilisateur = this.session.utilisateur();

    if (!event || !utilisateur) {
      return false;
    }

    return this.serviceReservations.liste().some(
      reservation =>
        reservation.evenementId === event.id &&
        reservation.email === utilisateur.email
    );
  });

}