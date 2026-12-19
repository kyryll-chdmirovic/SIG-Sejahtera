
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  // FILTER
  periode = '2022-2025';
  wilayah = 'Semua Wilayah';
  kanal = 'Semua Kanal';
  status = 'Semua Status';

  daftarPeriode = ['2022-2025', '2025', '2024', '2023', '2022'];

  daftarWilayah = [
    'Semua Wilayah',
    'Lumajang',
    'Sukodono',
    'Tekung',
    'Yosowilangun',
    'Kunir',
    'Tempeh',
    'Pasirian',
    'Senduro'
  ];

  daftarKanal = ['Semua Kanal', 'Toko', 'Online', 'Distributor'];
  daftarStatus = ['Semua Status', 'Terkirim', 'Dalam Proses', 'Di Luar Jangkauan'];

  // KPI SIMULASI
  totalOmzet = 2450000000;
  totalKiriman = 12840;
  pelangganAktif = 3240;
  luarJangkauan = 216;
  anomaliLokasi = 35;

  // DATA WILAYAH
  dataWilayah = [
    { nama: 'Lumajang', omzet: 520000000, kiriman: 3420, kategori: 'Tinggi', persen: 92 },
    { nama: 'Sukodono', omzet: 430000000, kiriman: 2860, kategori: 'Tinggi', persen: 78 },
    { nama: 'Tekung', omzet: 350000000, kiriman: 2140, kategori: 'Sedang', persen: 65 },
    { nama: 'Yosowilangun', omzet: 290000000, kiriman: 1850, kategori: 'Sedang', persen: 52 },
    { nama: 'Kunir', omzet: 250000000, kiriman: 1570, kategori: 'Sedang', persen: 43 },
    { nama: 'Tempeh', omzet: 220000000, kiriman: 1250, kategori: 'Sedang', persen: 38 },
    { nama: 'Pasirian', omzet: 210000000, kiriman: 1100, kategori: 'Rendah', persen: 32 },
    { nama: 'Senduro', omzet: 180000000, kiriman: 950, kategori: 'Rendah', persen: 25 }
  ];

  dataPeringkat = this.dataWilayah;

  // LAYER PETA
  layer = {
    batas: true,
    gudang: true,
    zona: false,
    kiriman: false,
    parsel: false
  };

  wilayahDipilih = '';

  // RADIUS GUDANG
  radius = 15;

  ubahRadius(nilai: string): void {
    const angka = Number(nilai);

    if (Number.isFinite(angka)) {
      this.radius = Math.min(30, Math.max(5, angka));
    }
  }

  // FILTER DATA
  terapkanFilter(): void {
    let hasil = [...this.dataWilayah];

    if (this.wilayah !== 'Semua Wilayah') {
      hasil = hasil.filter(item => item.nama === this.wilayah);
    }

    this.dataPeringkat = hasil;

    const faktorPeriode: Record<string, number> = {
      '2022-2025': 1,
      '2025': 0.85,
      '2024': 0.72,
      '2023': 0.58,
      '2022': 0.45
    };

    const faktorKanal: Record<string, number> = {
      'Semua Kanal': 1,
      'Toko': 0.45,
      'Online': 0.35,
      'Distributor': 0.20
    };

    const faktorStatus: Record<string, number> = {
      'Semua Status': 1,
      'Terkirim': 0.82,
      'Dalam Proses': 0.12,
      'Di Luar Jangkauan': 0.06
    };

    const faktor =
      faktorPeriode[this.periode] *
      faktorKanal[this.kanal] *
      faktorStatus[this.status];

    const omzetDasar = hasil.reduce((total, item) => total + item.omzet, 0);
    const kirimanDasar = hasil.reduce((total, item) => total + item.kiriman, 0);

    this.totalOmzet = Math.round(omzetDasar * faktor);
    this.totalKiriman = Math.round(kirimanDasar * faktor);
    this.pelangganAktif = Math.round(this.totalKiriman * 0.25);
    this.luarJangkauan = Math.round(this.totalKiriman * 0.017);
    this.anomaliLokasi = Math.round(this.totalKiriman * 0.003);
  }

  // PILIH WILAYAH
  pilihWilayah(nama: string): void {
    this.wilayahDipilih = nama;
    this.wilayah = nama;
    this.terapkanFilter();
  }

  // FORMAT ANGKA
  formatAngka(nilai: number): string {
    return new Intl.NumberFormat('id-ID').format(nilai);
  }

  formatRupiah(nilai: number): string {
    return 'Rp ' + new Intl.NumberFormat('id-ID').format(nilai);
  }

  // EKSPOR GEOJSON
  eksporGeoJson(): void {
    window.alert(
      'Ekspor GeoJSON akan tersedia setelah data spasial terhubung ke backend.'
    );
  }
}
