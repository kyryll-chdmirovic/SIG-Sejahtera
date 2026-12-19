import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JejakAudit } from './jejak-audit';

describe('JejakAudit', () => {
  let component: JejakAudit;
  let fixture: ComponentFixture<JejakAudit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JejakAudit],
    }).compileComponents();

    fixture = TestBed.createComponent(JejakAudit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
