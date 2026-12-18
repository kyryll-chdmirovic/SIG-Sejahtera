
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // RADIUS GUDANG
  radius: number = 15;

  ubahRadius(nilai: string): void {
    const angka = Number(nilai);

    if (Number.isFinite(angka)) {
      this.radius = Math.min(30, Math.max(5, angka));
    }
  }

  // FORMAT ANGKA
  formatAngka(nilai: number): string {
    return new Intl.NumberFormat('id-ID').format(nilai);
  }

  // EKSPOR GEOJSON
  eksporGeoJson(): void {
    window.alert(
      'Data GeoJSON belum tersedia. Fitur ini perlu dihubungkan ke backend.'
    );
  }

}
