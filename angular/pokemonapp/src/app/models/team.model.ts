import { Pokemon } from "./pokemon.model";

export interface Team {
    id: number;
    name: string;
    trainerName: string;
    description: string;
    createdAt: string;
    pokemon: Pokemon[];
}
