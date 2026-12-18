import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places-pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, BadgeCategorie,RouterLink,EtatPlaces],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css',
})

export class CarteEvenement {

  evenement = input.required<Evenement>();

  favoriAjoute = output<Evenement>();

  ajouterAuxFavoris() {
    this.favoriAjoute.emit(this.evenement());
  }

  get estTermine(): boolean {
    return this.evenement().date < new Date();
  }
}