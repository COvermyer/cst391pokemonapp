import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Team } from '../../models/team.model';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TeamService } from '../../service/team-service';
import { PokemonService } from '../../service/pokemon-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-display-team',
  imports: [ CommonModule, RouterLink ],
  templateUrl: './display-team.html',
  styleUrl: './display-team.css',
})
export class DisplayTeam implements OnInit {
  teamId!: number;
  team?: Team;

  constructor(private route: ActivatedRoute,
              private teamService: TeamService,
              private pokemonService: PokemonService,
              private cdr: ChangeDetectorRef,
              private router: Router) {}

  ngOnInit() {
    this.teamId = Number(this.route.snapshot.paramMap.get('id'));
    // console.log("Team ID from route:", this.teamId); // TESTING LOG

    this.teamService.getTeamById(this.teamId, (team: Team) => {
        // console.log("callback firing with team:", team); // TESTING LOG
        this.team = team;
        this.cdr.detectChanges(); // Manually trigger change detection after async data is loaded
      });

    // this.route.queryParams.subscribe(params => {
    //   this.teamService.getTeamById(this.teamId, (team: Team) => {
    //     // console.log("callback firing with team:", team); // TESTING LOG
    //     this.team = team;
    //     this.cdr.detectChanges(); // Manually trigger change detection after async data is loaded
    //   });
    // });
  }

  deleteTeam() {
    if (!confirm("Are you sure you want to delete this team?")) return;

    this.teamService.deleteTeam(this.teamId, () => {
      alert("Team deleted successfully!");
      // Navigate back to team list after deletion
      this.router.navigate(['/team-list']);
    });
  }
}
