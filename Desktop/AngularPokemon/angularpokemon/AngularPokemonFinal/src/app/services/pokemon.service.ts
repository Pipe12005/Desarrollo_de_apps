import { Injectable } from '@angular/core';
import { Pokemon } from '../interfaces/pokemon';

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  constructor() { }

  filterByLetter(pokemons: Pokemon[], letter: string): Pokemon[] {
    return pokemons.filter(p => p.name.startsWith(letter.toLowerCase()));
  }

  uppercaseNames(pokemons: Pokemon[]): string[] {
    return pokemons.map(p => p.name.toUpperCase());
  }
}