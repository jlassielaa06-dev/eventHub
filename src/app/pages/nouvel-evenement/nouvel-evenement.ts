
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { Evenements } from '../../services/evenements';
import { Evenement, Categorie } from '../../modeles/evenement';

// Validateur personnalisé : la date doit être dans le futur
function dateFuture(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const dateChoisie = new Date(control.value);

    return dateChoisie.getTime() > Date.now()
      ? null
      : { dateFuture: true };
  };
}

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {

  private fb = inject(FormBuilder);
  private evenements = inject(Evenements);
  private router = inject(Router);

  categories: Categorie[] = [
    'atelier',
    'conference',
    'competition',
    'sortie'
  ];

  formulaire = this.fb.nonNullable.group({
    titre: [
      '',
      [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(60)
      ]
    ],

    description: [
      '',
      [
        Validators.required,
        Validators.minLength(20)
      ]
    ],

    categorie: [
      'atelier' as Categorie,
      Validators.required
    ],

    club: ['', Validators.required],

    lieu: ['', Validators.required],

    date: [
      '',
      [
        Validators.required,
        dateFuture()
      ]
    ],

    capacite: [
      5,
      [
        Validators.required,
        Validators.min(5),
        Validators.pattern(/^[0-9]+$/)
      ]
    ],

    gratuit: [false]
  });

  publier(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const valeurs = this.formulaire.getRawValue();

    const nouvelEvenement: Evenement = {
      id: Date.now(),
      titre: valeurs.titre,
      description: valeurs.description,
      categorie: valeurs.categorie,
      club: valeurs.club,
      date: new Date(valeurs.date),
      lieu: valeurs.lieu,
      capacite: valeurs.capacite,
      placesReservees: 0,
      gratuit: valeurs.gratuit
    };

    this.evenements.ajouter(nouvelEvenement);

    this.router.navigate(['/evenements', nouvelEvenement.id]);
  }
}
