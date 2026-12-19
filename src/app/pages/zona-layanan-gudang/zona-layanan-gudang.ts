
import { Component } from '@angular/core';

@Component({
  selector: 'app-zona-layanan-gudang',
  standalone: true,
  imports: [],
  templateUrl: './zona-layanan-gudang.html',
  styleUrl: './zona-layanan-gudang.css',
})
export class ZonaLayananGudang {

  radius = 15;

  kirimanTerlayani = 1284;
  kirimanBelumTerlayani = 216;
  cakupan = 85.6;

  ubahRadius(event: Event): void {
    const input = event.target as HTMLInputElement;

    this.radius = Number(input.value);

    // Simulasi perubahan cakupan radius untuk frontend
    this.kirimanTerlayani = Math.min(
      1500,
      Math.round(600 + (this.radius * 45.6))
    );

    this.kirimanBelumTerlayani = 1500 - this.kirimanTerlayani;

    this.cakupan = Number(
      ((this.kirimanTerlayani / 1500) * 100).toFixed(1)
    );
  }

  resetRadius(): void {
    this.radius = 15;
    this.kirimanTerlayani = 1284;
    this.kirimanBelumTerlayani = 216;
    this.cakupan = 85.6;
  }

}
