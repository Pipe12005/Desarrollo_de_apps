import { Component, OnInit } from '@angular/core';
import { DataService } from './services/data.service';
import { PokemonService } from './services/pokemon.service';
import { Pokemon } from './interfaces/pokemon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Lista de Pokémon</h1>

    <div class="pokemon-list">
      <div class="pokemon-card" *ngFor="let pokemon of pokemons">
        <img [src]="pokemon.image" [alt]="pokemon.name" />
        <p>{{ pokemon.name }}</p>
      </div>
    </div>

    <h2>Filtrados por B</h2>
    <div class="pokemon-list">
      <div class="pokemon-card" *ngFor="let p of filtered">
        <img [src]="p.image" [alt]="p.name" />
        <p>{{ p.name }}</p>
      </div>
    </div>
  `,
  styles: [`
    .pokemon-list {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
    }
    .pokemon-card {
      border: 1px solid #ddd;
      padding: 10px;
      width: 120px;
      text-align: center;
      border-radius: 8px;
    }
    .pokemon-card img {
      width: 100px;
      height: 100px;
    }
  `]
})
export class App implements OnInit {

  pokemons: Pokemon[] = [];
  filtered: Pokemon[] = [];

  constructor(
    private dataService: DataService,
    private pokemonService: PokemonService
  ) {}

  ngOnInit(): void {
    this.dataService.getPokemons().subscribe(data => {
      // Añadir la imagen a cada Pokémon
      this.pokemons = data.results.map(p => ({
        ...p,
        image: this.getPokemonImage(p.url)
      }));

      // Filtrado por letra B
      this.filtered = this.pokemonService.filterByLetter(this.pokemons, 'b');
    });
  }

  // Generar URL de imagen a partir del URL de la API
  getPokemonImage(url: string): string {
    const id = url.split('/').filter(Boolean).pop(); // toma el último número
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
  }
}