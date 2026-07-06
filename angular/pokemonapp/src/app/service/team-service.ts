import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Team } from '../models/team.model';

@Injectable({
  providedIn: 'root',
})
export class TeamService {
  private host = "http://localhost:5000";

  constructor(private http: HttpClient) {}

  // -=-=-=-=-=-=-=-=-=- TASK LIST -=-=-=-=-=-=-=-=-=-
  // TODO: Implement error handling and loading states as needed
  // TODO: Consider using Observables instead of callbacks for better flexibility and composability
  // TODO: Finish doc comments for each method


  // IMPLEMENT CRUD METHODS FOR TEAMS USING HTTP CLIENT
  /**
   *
   * @param callback
   */
  public getTeams(callback: (teams: Team[]) => void): void {
    this.http.get<Team[]>(`${this.host}/teams`).subscribe((teams) => {
      callback(teams);
    });
  }

  /**
   *
   * @param id
   * @param callback
   */
  public getTeamById(id: number, callback: (team: Team) => void): void {
    this.http.get<Team>(`${this.host}/teams/${id}`).subscribe((team) => {
      callback(team);
    });
  }

  // public getTeamById(id: number) {
  //   return this.http.get<Team>(`${this.host}/teams/${id}`);
  // }

  /**
   *
   * @param team
   * @param callback
   */
  public createTeam(team: Omit<Team, "id" | "createdAt">, callback: (createdTeam: Team) => void): void {
    this.http.post<Team>(`${this.host}/teams`, team).subscribe((createdTeam) => {
      callback(createdTeam);
    });
  }

  /**
   *
   * @param id
   * @param team
   * @param callback
   */
  public updateTeam(id: number, team: Omit<Team, "id" | "createdAt">, callback: (updatedTeam: Team) => void): void {
    this.http.put<Team>(`${this.host}/teams/${id}`, team).subscribe((updatedTeam) => {
      callback(updatedTeam);
    });
  }

  /**
   *
   * @param id
   * @param callback
   */
  public deleteTeam(id: number, callback: () => void): void {
    this.http.delete(`${this.host}/teams/${id}`).subscribe(() => {
      callback();
    });
  }
}
