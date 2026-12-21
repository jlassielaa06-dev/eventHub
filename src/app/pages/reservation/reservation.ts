import { Component, inject, input, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Reservation } from '../../modeles/reservation';

// Vérifie que le nom contient au moins deux mots
function nomComplet(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nom = String(control.value ?? '').trim();
    const mots = nom.split(/\s+/).filter(mot => mot.length > 0);

    return mots.length >= 2 ? null : { nomComplet: true };
  };
}

// Vérifie que le nombre demandé ne dépasse pas les places restantes
function placesDisponibles(restantes: () => number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nb = Number(control.value);

    if (
      !Number.isInteger(nb) ||
      nb < 1 ||
      nb > 4 ||
      nb > restantes()
    ) {
      return { placesDisponibles: true };
    }

    return null;
  };
}

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class ReservationPage implements OnInit {

  private fb = inject(FormBuilder);
  private session = inject(Session);
  private evenements = inject(Evenements);
  private reservations = inject(Reservations);

  id = input<string>();

  evenement = () =>
    this.evenements.liste().find(e => String(e.id) === this.id());

  messageConfirmation = '';

  get placesRestantes(): number {
    const evenement = this.evenement();

    if (!evenement) return 0;

    return evenement.capacite - evenement.placesReservees;
  }

  formulaire = this.fb.nonNullable.group({
    nomComplet: [
      this.session.utilisateur()?.nom ?? '',
      [Validators.required, nomComplet()]
    ],
    telephone: [
      '',
      [Validators.required, Validators.pattern(/^\d{8}$/)]
    ],
    nbPlaces: [
      1,
      [Validators.required, Validators.min(1), Validators.max(4)]
    ],
    reglementAccepte: [false, Validators.requiredTrue]
  });

  ngOnInit(): void {
    this.formulaire.controls.nbPlaces.addValidators(
      placesDisponibles(() => this.placesRestantes)
    );

    this.formulaire.controls.nbPlaces.updateValueAndValidity();
  }

  soumettre(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const evenement = this.evenement();
    const utilisateur = this.session.utilisateur();

    if (!evenement || !utilisateur) return;

    const valeurs = this.formulaire.getRawValue();

    const nouvelleReservation: Reservation = {
      id: Date.now(),
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces: valeurs.nbPlaces,
      telephone: valeurs.telephone,
      dateReservation: new Date()
    };

    this.reservations.ajouter(nouvelleReservation);

    this.evenements.reserver(
      evenement.id,
      valeurs.nbPlaces
    );

    this.messageConfirmation =
      'Votre réservation a été effectuée avec succès !';
  }
}
