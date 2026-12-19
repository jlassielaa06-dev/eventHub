import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-en-tete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {

  private session = inject(Session);
  private reservations = inject(Reservations);
  private router = inject(Router);

  utilisateur = this.session.utilisateur;
  connecte = this.session.connecte;
  role = this.session.role;

  nbReservations = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return 0;
    }

    return this.reservations.liste().filter(
      reservation => reservation.email === utilisateur.email
    ).length;
  });

  deconnecter() {
    this.session.deconnecter();
    this.router.navigate(['/evenements']);
  }
}