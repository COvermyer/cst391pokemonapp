import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayPokemon } from './display-pokemon';

describe('DisplayPokemon', () => {
  let component: DisplayPokemon;
  let fixture: ComponentFixture<DisplayPokemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayPokemon],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayPokemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
