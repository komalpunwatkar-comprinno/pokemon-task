import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TrainerService {
  private TRAINER_KEY = 'trainer';
  

  setTrainer(name: string) {
    localStorage.setItem(this.TRAINER_KEY, name);
  }

  getTrainer() {
    return localStorage.getItem(this.TRAINER_KEY);
  }

  logout() {
     localStorage.removeItem(this.TRAINER_KEY);
  }

  private getCaughtKey(): string {
    const trainer = this.getTrainer();
    return `caught_${trainer}`;
  }

  getCaughtPokemon(): any[] {
    const key = this.getCaughtKey();
    return JSON.parse(localStorage.getItem(key) || '[]');
  }

  catchPokemon(pokemon: any) {

    const key = this.getCaughtKey();
    const list = this.getCaughtPokemon();

    const exists = list.find(p => p.name === pokemon.name);

    if (!exists) {
      list.push(pokemon);
      localStorage.setItem(key, JSON.stringify(list));
    }
  }

  clearCaughtPokemon() {
    const key = this.getCaughtKey();
    localStorage.removeItem(key);
  }

  releasePokemon(pokemonName: string) {

  const key = this.getCaughtKey();

  const updatedList = this
    .getCaughtPokemon()
    .filter(p => p.name !== pokemonName);

  localStorage.setItem(
    key,
    JSON.stringify(updatedList)
  );
}
}
