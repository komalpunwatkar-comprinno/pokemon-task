import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {

  constructor(private http: HttpClient) {}

  getPokemon(limit: number, offset: number) {
  return this.http.get(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`
  );
}
  searchPokemon(name: string) {
  return this.http.get(
    `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`
  );
}
  searchByType(type: string) {
  return this.http.get(
    `https://pokeapi.co/api/v2/type/${type}`
  );
}
}
