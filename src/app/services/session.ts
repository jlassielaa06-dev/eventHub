
import { Injectable, signal, computed } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';

@Injectable({
  providedIn: 'root'
})
export class Session {

  private _utilisateur = signal<Utilisateur | null>(null);

  utilisateur = this._utilisateur.asReadonly();

  connecte = computed(() => this._utilisateur() !== null);

  role = computed(() => this._utilisateur()?.role ?? null);

  connecter(utilisateur: Utilisateur) {
    this._utilisateur.set(utilisateur);
  }

  deconnecter() {
    this._utilisateur.set(null);
  }
}
