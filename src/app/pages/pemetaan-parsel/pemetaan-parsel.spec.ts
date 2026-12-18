import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PemetaanParsel } from './pemetaan-parsel';

describe('PemetaanParsel', () => {
  let component: PemetaanParsel;
  let fixture: ComponentFixture<PemetaanParsel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PemetaanParsel],
    }).compileComponents();

    fixture = TestBed.createComponent(PemetaanParsel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
