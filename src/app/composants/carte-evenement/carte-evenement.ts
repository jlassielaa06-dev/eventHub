import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Evenement } from '../../modeles/evenement';
import { BadgeCategorie } from '../badge-categorie/badge-categorie';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, BadgeCategorie],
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