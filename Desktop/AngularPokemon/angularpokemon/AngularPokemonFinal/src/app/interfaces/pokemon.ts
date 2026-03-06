export interface Pokemon {
  name: string;
  url: string;
  image?: string; // nueva propiedad opcional
}

export interface PokemonResponse {
  count: number;
  next: string;
  previous: string;
  results: Pokemon[];
}