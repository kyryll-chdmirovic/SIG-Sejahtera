import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonaLayananGudang } from './zona-layanan-gudang';

describe('ZonaLayananGudang', () => {
  let component: ZonaLayananGudang;
  let fixture: ComponentFixture<ZonaLayananGudang>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZonaLayananGudang],
    }).compileComponents();

    fixture = TestBed.createComponent(ZonaLayananGudang);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
