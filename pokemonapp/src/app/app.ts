import { Component, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokemonapp');

  constructor(private router: Router) {}

  displayTeamList() {
    this.router.navigate(['/team-list'], { queryParams: { data: new Date() } });
  }

  displayCreateTeam() {
    this.router.navigate(['/teams/create'], { queryParams: { data: new Date() } });
  }
}
