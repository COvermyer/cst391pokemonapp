import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Pokemon } from '../models/pokemon.model';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {

  private host = "http://localhost:5000";
  constructor(private http: HttpClient) {}

  // -=-=-=-=-=-=-=-=-=- TASK LIST -=-=-=-=-=-=-=-=-=-
  // TODO: Implement CRUD methods for Pokemon using HTTP client
  // TODO: Finish doc comments for each method

  public getPokemon(callback: (pokemon: Pokemon[]) => void): void {
    this.http.get<Pokemon[]>(`${this.host}/pokemon`).subscribe((pokemon) => {
      callback(pokemon);
    });
  }

  public getPokemonById(id: number, callback: (pokemon: Pokemon) => void): void {
    this.http.get<Pokemon>(`${this.host}/pokemon/${id}`).subscribe((pokemon) => {
      callback(pokemon);
    });
  }

  // public createPokemon(pokemon: Omit<Pokemon, "id">, callback: (createdPokemon: Pokemon) => void): void {
  //   this.http.post<Pokemon>(`${this.host}/pokemon`, pokemon).subscribe((createdPokemon) => {
  //     callback(createdPokemon);
  //   });
  // }

  public createPokemonForTeam(teamId: number, pokemon: Omit<Pokemon, "id" | "teamId">, callback: (createdPokemon: Pokemon) => void): void {
    this.http.post<Pokemon>(`${this.host}/teams/${teamId}/pokemon`, pokemon).subscribe((createdPokemon) => {
      callback(createdPokemon);
    });
  }

  public updatePokemon(id: number, pokemon: Omit<Pokemon, "id">, callback: (updatedPokemon: Pokemon) => void): void {
    this.http.put<Pokemon>(`${this.host}/pokemon/${id}`, pokemon).subscribe((updatedPokemon) => {
      callback(updatedPokemon);
    });
  }

  public deletePokemon(id: number, callback: () => void): void {
    this.http.delete(`${this.host}/pokemon/${id}`).subscribe(() => {
      callback();
    });
  }

}
