import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TeamService } from '../../service/team-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-create-team',
  imports: [ CommonModule, ReactiveFormsModule ],
  templateUrl: './create-team.html',
  styleUrl: './create-team.css',
})
export class CreateTeam {
  teamForm: FormGroup;

  isEdit = false; // Flag to determine if we're in edit mode
  teamId?: number; // Store team ID when in edit mode

  constructor(private fb: FormBuilder,
              private teamService: TeamService,
              private router: Router,
              private route: ActivatedRoute) {
    this.teamForm = this.fb.group({
      name: ['', Validators.required],
      trainerName: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEdit = true;
      this.teamId = Number(id);

      this.teamService.getTeamById(this.teamId, (team) => {
        this.teamForm.patchValue({
          name: team.name,
          trainerName: team.trainerName,
          description: team.description
        });
      });
    }
  }

  onSubmit() {
    if (this.teamForm.invalid) return; // return if any form field is invalid

    const payload = {
      id: this.teamId, // Include ID for update, will be ignored for create
      name: this.teamForm.value.name,
      trainerName: this.teamForm.value.trainerName,
      description: this.teamForm.value.description,
      pokemon: [] // start with an empty list of Pokemon
    };

    if (this.isEdit && this.teamId !== undefined) {
      this.teamService.updateTeam(this.teamId, payload, (updatedTeam) => {
        console.log('Team updated:', updatedTeam);
        this.router.navigate(['/team-list']);
      });
      return;
    } else {
      this.teamService.createTeam(payload, (createdTeam) => {
        console.log('Team created:', createdTeam);
        this.router.navigate(['/team-list']);
      });
    }
  }
}
