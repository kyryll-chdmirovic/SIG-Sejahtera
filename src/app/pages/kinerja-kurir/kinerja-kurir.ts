import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kinerja-kurir',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './kinerja-kurir.html',
  styleUrl: './kinerja-kurir.css',
})
export class KinerjaKurir {
  rataSebelum = 860;
  rataSesudah = 205;
  peningkatan = 76.2;
  penguranganBuffer = 68.5;

  dataPerforma = [
    {
      nama: 'Pencarian Kiriman Terdekat',
      sebelum: 820,
      sesudah: 145,
      bufferSebelum: 1250,
      bufferSesudah: 320,
    },
    {
      nama: 'Pencarian Data Parsel',
      sebelum: 640,
      sesudah: 190,
      bufferSebelum: 980,
      bufferSesudah: 410,
    },
    {
      nama: 'Pemeriksaan Zona Layanan',
      sebelum: 1120,
      sesudah: 280,
      bufferSebelum: 1680,
      bufferSesudah: 520,
    },
  ];
}