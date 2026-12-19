import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Session } from '../../services/session';
import { Utilisateur } from '../../modeles/utilisateur';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {

  private fb = inject(FormBuilder);
  private session = inject(Session);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  erreur = '';

  formulaire = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  soumettre() {

    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();

    let utilisateur: Utilisateur | null = null;

    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      utilisateur = {
        email: 'etudiant@iset.tn',
        nom: 'Étudiant',
        role: 'etudiant'
      };
    }

    else if (email === 'club@iset.tn' && motDePasse === 'club123') {
      utilisateur = {
        email: 'club@iset.tn',
        nom: 'Club organisateur',
        role: 'organisateur'
      };
    }

    if (!utilisateur) {
      this.erreur = 'Adresse e-mail ou mot de passe incorrect.';
      return;
    }

    this.session.connecter(utilisateur);

    const retour = this.route.snapshot.queryParamMap.get('retour');

    this.router.navigateByUrl(retour || '/evenements');
  }
}