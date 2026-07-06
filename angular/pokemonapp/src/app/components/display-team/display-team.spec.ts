import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayTeam } from './display-team';

describe('DisplayTeam', () => {
  let component: DisplayTeam;
  let fixture: ComponentFixture<DisplayTeam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayTeam],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayTeam);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
