import { Component, inject, signal, computed } from '@angular/core';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { Evenement } from '../../modeles/evenement';
import { Evenements } from '../../services/evenements';
import { FiltreEvenements } from '../../pipes/filtre-evenements-pipe';
import { TriEvenements } from '../../pipes/tri-evenements-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste',
  imports: [CarteEvenement,
            FormsModule,
            FiltreEvenements,
            TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {

  serviceEvenements = inject(Evenements);

  favoris = signal<Evenement[]>([]);

  nbFavoris = computed(() => this.favoris().length);

  recherche = signal('');

  categorie = signal('Toutes');

  tri = signal('dateCroissante');

  ajouterFavori(evenement: Evenement) {
    this.favoris.update(liste => {
      const existe = liste.some(e => e.id === evenement.id);
      //Nous l'utilisons pour éviter d'ajouter deux fois le même événement aux favoris.
      //some()	Vérifie si au moins un élément correspond
      
      if (existe) {
        return liste;
      }

      return [...liste, evenement];
      //Pourquoi utiliser ...liste ?
      //C'est le spread operator. Il permet de reprendre les éléments d'un tableau.
    });
  }
}
