
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jejak-audit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './jejak-audit.html',
  styleUrl: './jejak-audit.css',
})
export class JejakAudit {
  totalAktivitas = 128;
  aktivitasHariIni = 18;
  dataDiubah = 76;
  dataDihapus = 12;

  daftarAudit = [
    {
      waktu: '19 Des 2026, 14:32',
      pengguna: 'Gunawan B.',
      peran: 'Manajer Distribusi',
      tindakan: 'UPDATE',
      tabel: 'data_parsel',
      idData: '35.08.010.001.0001',
      kolom: 'njop_per_m2',
      sebelum: 'Rp850.000',
      sesudah: 'Rp900.000',
      status: 'Berhasil',
    },
    {
      waktu: '19 Des 2026, 13:15',
      pengguna: 'Siti Aminah',
      peran: 'Penilai',
      tindakan: 'INSERT',
      tabel: 'gudang',
      idData: 'GDG-009',
      kolom: 'nama_gudang, lokasi',
      sebelum: '-',
      sesudah: 'Gudang Utara, Lumajang',
      status: 'Berhasil',
    },
    {
      waktu: '19 Des 2026, 11:48',
      pengguna: 'Budi Santoso',
      peran: 'Admin',
      tindakan: 'UPDATE',
      tabel: 'titik_kirim',
      idData: 'KRM-1024',
      kolom: 'status_kirim',
      sebelum: 'Dalam Proses',
      sesudah: 'Terkirim',
      status: 'Berhasil',
    },
    {
      waktu: '19 Des 2026, 10:20',
      pengguna: 'Gunawan B.',
      peran: 'Manajer Distribusi',
      tindakan: 'DELETE',
      tabel: 'pelanggan',
      idData: 'PLG-0082',
      kolom: 'seluruh data',
      sebelum: 'Data pelanggan',
      sesudah: '-',
      status: 'Berhasil',
    },
    {
      waktu: '18 Des 2026, 16:05',
      pengguna: 'Siti Aminah',
      peran: 'Penilai',
      tindakan: 'UPDATE',
      tabel: 'data_parsel',
      idData: '35.08.010.002.0003',
      kolom: 'luas_tanah',
      sebelum: '120 m²',
      sesudah: '125 m²',
      status: 'Berhasil',
    },
    {
      waktu: '18 Des 2026, 14:40',
      pengguna: 'Budi Santoso',
      peran: 'Admin',
      tindakan: 'INSERT',
      tabel: 'titik_kirim',
      idData: 'KRM-1025',
      kolom: 'id_kirim, lokasi',
      sebelum: '-',
      sesudah: 'Kiriman baru',
      status: 'Berhasil',
    },
  ];

  filterTindakan = 'Semua';

  get auditTersaring() {
    if (this.filterTindakan === 'Semua') {
      return this.daftarAudit;
    }

    return this.daftarAudit.filter(
      item => item.tindakan === this.filterTindakan
    );
  }

  ubahFilter(event: Event): void {
    this.filterTindakan = (event.target as HTMLSelectElement).value;
  }
}
