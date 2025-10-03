import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PageHomePrincipal } from './page-home-principal';

describe('PageHomePrincipal', () => {
  let component: PageHomePrincipal;
  let fixture: ComponentFixture<PageHomePrincipal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PageHomePrincipal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PageHomePrincipal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
