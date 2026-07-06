import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Team } from '../../models/team.model';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TeamService } from '../../service/team-service';

@Component({
  selector: 'app-team-list',
  imports: [ CommonModule, RouterLink ],
  templateUrl: './team-list.html',
  styleUrl: './team-list.css',
})
export class TeamList {
  teams: Team[] = [];

  constructor(private route: ActivatedRoute,
              private teamService: TeamService,
              private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.teamService.getTeams((teams: Team[]) => {
        this.teams = teams;
        this.cdr.detectChanges(); // Manually trigger change detection after async data is loaded
      });
    });
  }
}
