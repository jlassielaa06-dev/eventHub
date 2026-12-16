import { Component, inject, signal, computed } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {

  serviceEvenements = inject(Evenements);

  favoris = signal<Evenement[]>([]);

  nbFavoris = computed(() => this.favoris().length);

  ajouterFavori(evenement: Evenement) {
    this.favoris.update(liste => {
      const existe = liste.some(e => e.id === evenement.id);

      if (existe) {
        return liste;
      }

      return [...liste, evenement];
    });
  }
}
