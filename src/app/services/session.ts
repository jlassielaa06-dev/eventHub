import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class Session {

  private _utilisateur = signal<Utilisateur | null>(null); 
  //On déclare un signal privé _utilisateur de type Utilisateur | null, 
  // initialisé à null 
  //pour indiquer qu'aucun utilisateur n'est connecté au démarrage.

  utilisateur = this._utilisateur.asReadonly();
  //On veut empêcher les autres composants de modifier directement l'utilisateur.

  connecte = computed(() => this._utilisateur() !== null);
  //Vérifier si l'utilisateur est connecté

  role = computed(() => this._utilisateur()?.role ?? null);
  //récupérer le rôle
  //?? : nullish coalescing:
  //Si le résultat est null ou undefined, on retourne null.
  
  connecter(utilisateur: Utilisateur) {
    this._utilisateur.set(utilisateur);
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}
