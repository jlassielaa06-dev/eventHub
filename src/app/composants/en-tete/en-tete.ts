
import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {

  session = inject(Session);
  reservations = inject(Reservations);

  nbReservations = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (utilisateur === null) {
      return 0;
    }

    return this.reservations.liste().filter(
      r => r.email === utilisateur.email
    ).length;
  });

  deconnecter() {
    this.session.deconnecter();
  }
}
