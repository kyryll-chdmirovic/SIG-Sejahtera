
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mutu-data-spasial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mutu-data-spasial.html',
  styleUrl: './mutu-data-spasial.css',
})
export class MutuDataSpasial {
  totalParsel = 5000;
  geometriValid = 4820;
  geometriTidakValid = 125;
  parselDiLuarWilayah = 55;
  kelengkapanData = 96.4;

  daftarPemeriksaan = [
    {
      nop: '35.08.010.001.0001',
      masalah: 'Geometri tidak valid',
      keterangan: 'Bentuk poligon mengalami self-intersection',
      status: 'Perlu Perbaikan',
    },
    {
      nop: '35.08.010.001.0002',
      masalah: 'Di luar wilayah',
      keterangan: 'Lokasi parsel melewati batas administrasi',
      status: 'Perlu Perbaikan',
    },
    {
      nop: '35.08.010.002.0003',
      masalah: 'Data belum lengkap',
      keterangan: 'Informasi luas tanah belum tersedia',
      status: 'Pemeriksaan',
    },
    {
      nop: '35.08.011.001.0004',
      masalah: 'Geometri tidak valid',
      keterangan: 'Terdapat bagian poligon yang saling tumpang tindih',
      status: 'Perlu Perbaikan',
    },
    {
      nop: '35.08.012.001.0005',
      masalah: 'Data belum lengkap',
      keterangan: 'Informasi NJOP belum tersedia',
      status: 'Pemeriksaan',
    },
  ];
}
