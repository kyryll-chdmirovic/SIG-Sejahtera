import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MutuDataSpasial } from './mutu-data-spasial';

describe('MutuDataSpasial', () => {
  let component: MutuDataSpasial;
  let fixture: ComponentFixture<MutuDataSpasial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MutuDataSpasial],
    }).compileComponents();

    fixture = TestBed.createComponent(MutuDataSpasial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
