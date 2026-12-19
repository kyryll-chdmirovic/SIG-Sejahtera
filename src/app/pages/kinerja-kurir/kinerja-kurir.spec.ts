import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KinerjaKurir } from './kinerja-kurir';

describe('KinerjaKurir', () => {
  let component: KinerjaKurir;
  let fixture: ComponentFixture<KinerjaKurir>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KinerjaKurir],
    }).compileComponents();

    fixture = TestBed.createComponent(KinerjaKurir);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
