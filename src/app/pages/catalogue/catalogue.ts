import { Component, OnInit } from '@angular/core';
import { PokemonService } from '../../services/pokemon';
import { TrainerService } from '../../services/trainer';
import { ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalogue',
  imports: [FormsModule],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue implements OnInit {
  isSearchResult = false;
  limit = 12;
  offset = 0;
  currentPage = 1;
  totalCount = 0;
  totalPages = 0;
  selectedPokemon: any = null;
  showCatchPopup: boolean = false;  
  pokemonList: any[] = [];
  searchText = '';
  allFilteredPokemon: any[] = [];
  selectedType = '';

  constructor(
    private pokemonService: PokemonService,
    private trainerService: TrainerService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) {}

  ngOnInit(): void {
  this.loadPokemon();
  }

  loadPokemon() {
  this.pokemonService.getPokemon(this.limit, this.offset)
    .subscribe({
      next: (response: any) => {

        this.totalCount = response.count;
        this.totalPages = Math.ceil(this.totalCount / this.limit);

        this.pokemonList = response.results.map((pokemon: any) => {

          const id = pokemon.url.split('/').filter(Boolean).pop();

          return {
            name: pokemon.name,
            url: pokemon.url,
            id: id,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
          };
        });

        this.cd.detectChanges();
      },
      error: (err) => console.log(err)
    });
  }

  searchPokemon() {

  if (!this.searchText.trim()) {

    this.currentPage = 1;
    this.offset = 0;

    this.loadPokemon();
    return;
  }

  this.pokemonService.searchPokemon(this.searchText)
    .subscribe({
      next: (pokemon: any) => {

        this.pokemonList = [{
          id: pokemon.id,
          name: pokemon.name,
          image: pokemon.sprites.front_default
        }];
        this.isSearchResult = true;

      },
      error: () => {
        this.pokemonList = [];
      }
    });
}   
    
    filterByType(type: string) {

  this.selectedType = type;

  if (!type) {

    this.currentPage = 1;
    this.offset = 0;

    this.loadPokemon();
    return;
  }

  this.pokemonService
    .searchByType(type)
    .subscribe({
      next: (response: any) => {

        this.allFilteredPokemon = response.pokemon.map((p: any) => {

          const id = p.pokemon.url
            .split('/')
            .filter(Boolean)
            .pop();

          return {
            name: p.pokemon.name,
            id,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
          };
        });

        this.currentPage = 1;

        this.totalCount = this.allFilteredPokemon.length;
        this.totalPages = Math.ceil(
          this.totalCount / this.limit
        );

        this.updateFilteredPage();
        this.cd.detectChanges();
      }
    });
}

   updateFilteredPage() {

  const start =
    (this.currentPage - 1) * this.limit;

  const end =
    start + this.limit;

  this.pokemonList =
    this.allFilteredPokemon.slice(start, end);
}

 nextPage() {

  if (this.currentPage < this.totalPages) {

    this.currentPage++;

    if (this.selectedType) {
      this.updateFilteredPage();
    } else {
      this.offset += this.limit;
      this.loadPokemon();
    }
  }
}

 prevPage() {

  if (this.currentPage > 1) {

    this.currentPage--;

    if (this.selectedType) {
      this.updateFilteredPage();
    } else {
      this.offset -= this.limit;
      this.loadPokemon();
    }
  }
}



catchPokemon(pokemon: any) {
  this.trainerService.catchPokemon(pokemon);
  this.selectedPokemon = pokemon;
  this.showCatchPopup = true;
  
}

closePopup() {
  this.showCatchPopup = false;
  this.selectedPokemon = null;
}

logout() {
  localStorage.removeItem('trainer');
  this.router.navigate(['/']);
}

goToProfile() {
  this.router.navigate(['/trainer']);
}
clearSearch() {

  this.searchText = '';
   this.isSearchResult = false;
  this.currentPage = 1;
  this.offset = 0;

  this.loadPokemon();
}

}
