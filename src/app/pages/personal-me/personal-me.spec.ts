import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalMe } from './personal-me';

describe('PersonalMe', () => {
  let component: PersonalMe;
  let fixture: ComponentFixture<PersonalMe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalMe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PersonalMe);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
