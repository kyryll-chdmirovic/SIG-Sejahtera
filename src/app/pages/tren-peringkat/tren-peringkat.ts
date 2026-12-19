import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tren-peringkat',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tren-peringkat.html',
  styleUrl: './tren-peringkat.css',
})
export class TrenPeringkat {
  tahun = 2026;

  dataBulanan = [
    { bulan: 'Jan', nilai: 45 },
    { bulan: 'Feb', nilai: 58 },
    { bulan: 'Mar', nilai: 52 },
    { bulan: 'Apr', nilai: 68 },
    { bulan: 'Mei', nilai: 60 },
    { bulan: 'Jun', nilai: 75 },
    { bulan: 'Jul', nilai: 70 },
    { bulan: 'Agu', nilai: 85 },
    { bulan: 'Sep', nilai: 78 },
    { bulan: 'Okt', nilai: 92 },
    { bulan: 'Nov', nilai: 83 },
    { bulan: 'Des', nilai: 100 },
  ];

  peringkatWilayah = [
    { no: 1, wilayah: 'Kecamatan Lumajang', transaksi: 3420, persentase: 92 },
    { no: 2, wilayah: 'Kecamatan Sukodono', transaksi: 2860, persentase: 78 },
    { no: 3, wilayah: 'Kecamatan Tekung', transaksi: 2140, persentase: 65 },
    { no: 4, wilayah: 'Kecamatan Yosowilangun', transaksi: 1850, persentase: 52 },
    { no: 5, wilayah: 'Kecamatan Kunir', transaksi: 1570, persentase: 43 },
  ];

  ubahTahun(event: Event): void {
    this.tahun = Number((event.target as HTMLSelectElement).value);
  }
}