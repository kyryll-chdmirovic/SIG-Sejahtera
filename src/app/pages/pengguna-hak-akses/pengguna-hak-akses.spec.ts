import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PenggunaHakAkses } from './pengguna-hak-akses';

describe('PenggunaHakAkses', () => {
  let component: PenggunaHakAkses;
  let fixture: ComponentFixture<PenggunaHakAkses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PenggunaHakAkses],
    }).compileComponents();

    fixture = TestBed.createComponent(PenggunaHakAkses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
