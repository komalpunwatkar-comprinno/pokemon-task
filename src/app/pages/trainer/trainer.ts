import { Component, OnInit } from '@angular/core';
import { TrainerService } from '../../services/trainer';
import { Router } from '@angular/router';

@Component({
  selector: 'app-trainer',
  standalone: true,
  templateUrl: './trainer.html',
  styleUrl: './trainer.css'
})
export class Trainer implements OnInit {

  trainerName: string | null = '';
  caughtPokemon: any[] = [];

  constructor(
    private trainerService: TrainerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.trainerName = this.trainerService.getTrainer();
    this.caughtPokemon = this.trainerService.getCaughtPokemon();
    this.loadCaughtPokemon();
  }

  logout() {
    this.trainerService.logout();
    this.router.navigate(['/']);
  }

  goToCatalogue() {
  this.router.navigate(['/catalogue']);
}
releasePokemon(pokemon: any) {

  this.trainerService.releasePokemon(
    pokemon.name
  );

  this.loadCaughtPokemon();
}

loadCaughtPokemon() {
  this.caughtPokemon =
    this.trainerService.getCaughtPokemon();
}
}
