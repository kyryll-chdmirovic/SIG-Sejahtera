import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pengguna-hak-akses',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pengguna-hak-akses.html',
  styleUrl: './pengguna-hak-akses.css',
})
export class PenggunaHakAkses {
  totalPengguna = 12;
  admin = 3;
  penilai = 5;
  pembaca = 4;

  daftarPengguna = [
    {
      nama: 'Gunawan B.',
      email: 'gunawan@sigsejahtera.id',
      peran: 'Admin',
      status: 'Aktif',
      inisial: 'GB',
    },
    {
      nama: 'Siti Aminah',
      email: 'siti@sigsejahtera.id',
      peran: 'Penilai',
      status: 'Aktif',
      inisial: 'SA',
    },
    {
      nama: 'Budi Santoso',
      email: 'budi@sigsejahtera.id',
      peran: 'Admin',
      status: 'Aktif',
      inisial: 'BS',
    },
    {
      nama: 'Dewi Lestari',
      email: 'dewi@sigsejahtera.id',
      peran: 'Penilai',
      status: 'Aktif',
      inisial: 'DL',
    },
    {
      nama: 'Rizky Pratama',
      email: 'rizky@sigsejahtera.id',
      peran: 'Pembaca',
      status: 'Nonaktif',
      inisial: 'RP',
    },
    {
      nama: 'Andi Wijaya',
      email: 'andi@sigsejahtera.id',
      peran: 'Pembaca',
      status: 'Aktif',
      inisial: 'AW',
    },
  ];

  filterPeran = 'Semua';

  get penggunaTersaring() {
    if (this.filterPeran === 'Semua') {
      return this.daftarPengguna;
    }

    return this.daftarPengguna.filter(
      pengguna => pengguna.peran === this.filterPeran
    );
  }

  ubahFilter(event: Event): void {
    this.filterPeran = (event.target as HTMLSelectElement).value;
  }

    lihatHakAkses(pengguna: { nama: string; peran: string }): void {
    const hakAkses: Record<string, string> = {
      Admin: 'Akses penuh: melihat, menambah, mengubah, menghapus data, dan mengelola pengguna.',
      Penilai: 'Akses melihat data parsel, mengubah NJOP, memeriksa mutu data, dan melihat peta.',
      Pembaca: 'Akses hanya untuk melihat dashboard, peta, tren, peringkat, dan laporan.',
    };

    alert(
      'Hak Akses: ' + pengguna.nama +
      '\nPeran: ' + pengguna.peran +
      '\n\n' + hakAkses[pengguna.peran]
    );
  }
}