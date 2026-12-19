import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrenPeringkat } from './tren-peringkat';

describe('TrenPeringkat', () => {
  let component: TrenPeringkat;
  let fixture: ComponentFixture<TrenPeringkat>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrenPeringkat],
    }).compileComponents();

    fixture = TestBed.createComponent(TrenPeringkat);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
