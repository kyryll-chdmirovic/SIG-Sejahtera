
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface ParcelCell {
  id: number;
  color: string;
  road: boolean;
  nop: string;
  owner: string;
  ownerType: string;
  village: string;
  areaValue: number;
  njopValue: number;
}

interface ParcelDetail {
  id: number;
  nop: string;
  owner: string;
  area: string;
  njop: string;
  total: string;
  centroid: string;
  distance: string;
}

@Component({
  selector: 'app-pemetaan-parsel',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pemetaan-parsel.html',
  styleUrl: './pemetaan-parsel.css',
})
export class PemetaanParsel {

  // FORMAT ANGKA
  formatAngka(nilai: number): string {
    return new Intl.NumberFormat('id-ID', {
      maximumFractionDigits: 1
    }).format(nilai);
  }

  // DATA PARSEL SIMULASI
  parcels: ParcelCell[] = Array.from(
    { length: 420 },
    (_, index) => {
      const id = index + 1;
      const row = Math.floor(index / 30);
      const col = index % 30;

      const road = row === 7 || row === 8;

      const colors = [
        '#16834a',
        '#259d59',
        '#43ad68',
        '#70c77f',
        '#8bd18e',
        '#b1dda8',
        '#d0e8c5',
        '#168d50',
        '#36a45e'
      ];

      const colorIndex =
        (row * 13 + col * 7 + row * col) % colors.length;

      const villages = [
        'Ditotrunan',
        'Jogotrunan',
        'Rogotrunan'
      ];

      const ownerType = id % 2 === 0
        ? 'Perorangan'
        : 'PT Cahaya Mandiri';

      const owner = ownerType === 'Perorangan'
        ? `Pemilik Perorangan ${String(id).padStart(3, '0')}`
        : 'PT Cahaya Mandiri';

      return {
        id,
        color: colors[colorIndex],
        road,
        nop: `35.08.012.047.${String(id).padStart(4, '0')}`,
        owner,
        ownerType,
        village: villages[(id - 1) % villages.length],
        areaValue: 500 + ((id * 137) % 15000) / 10,
        njopValue: 200000 + ((id * 137000) % 2800001)
      };
    }
  );

  // PARSEL TERPILIH
  selectedParcel: ParcelDetail = this.buatDetail(this.parcels[0]);

  // FILTER
  selectedVillage = 'Semua';
  selectedOwner = 'Semua (12)';
  selectedNjop = 'Rp200rb – 2jt';

  appliedVillage = 'Semua';
  appliedOwner = 'Semua (12)';
  appliedNjop = 'Rp200rb – 2jt';

  appliedFilter = false;

  get filteredParcels(): ParcelCell[] {
    return this.parcels.filter(parcel => {
      const villageMatch =
        this.appliedVillage === 'Semua' ||
        parcel.village === this.appliedVillage;

      const ownerMatch =
        this.appliedOwner === 'Semua (12)' ||
        parcel.ownerType === this.appliedOwner;

      let njopMatch = true;

      if (this.appliedNjop === 'Rp200rb – 2jt') {
        njopMatch =
          parcel.njopValue >= 200000 &&
          parcel.njopValue <= 2000000;
      } else if (this.appliedNjop === 'Di bawah Rp200rb') {
        njopMatch = parcel.njopValue < 200000;
      } else if (this.appliedNjop === 'Di atas Rp2jt') {
        njopMatch = parcel.njopValue > 2000000;
      }

      return villageMatch && ownerMatch && njopMatch;
    });
  }

  terapkanFilter(): void {
    this.appliedVillage = this.selectedVillage;
    this.appliedOwner = this.selectedOwner;
    this.appliedNjop = this.selectedNjop;
    this.appliedFilter = true;
  }

  // MEMBUAT DETAIL PARSEL
  buatDetail(parcel: ParcelCell): ParcelDetail {
    const total = parcel.areaValue * parcel.njopValue;

    return {
      id: parcel.id,
      nop: parcel.nop,
      owner: parcel.owner,
      area: `${this.formatAngka(parcel.areaValue)} m²`,
      njop: `Rp${this.formatAngka(parcel.njopValue)}`,
      total: `Rp${this.formatAngka(total)}`,
      centroid: `113.${(188500 + parcel.id * 3) % 1000000}, -8.${(165500 + parcel.id * 2) % 1000000}`,
      distance: `${(4000 + parcel.id * 17).toLocaleString('id-ID')} m`
    };
  }

  // MEMILIH PARSEL
  pilihParsel(id: number): void {
    const parcel = this.parcels.find(item => item.id === id);

    if (!parcel) return;

    this.selectedParcel = this.buatDetail(parcel);
    this.bukaFormEdit();
  }

  // FORM EDIT
  formEditTerbuka = true;

  formEdit = {
    owner: 'PT Cahaya Mandiri',
    area: '513.7',
    njop: '337000'
  };

  bukaFormEdit(): void {
    this.formEdit = {
      owner: this.selectedParcel.owner,
      area: this.selectedParcel.area
        .replace(/\./g, '')
        .replace(',', '.')
        .replace(' m²', ''),
      njop: this.selectedParcel.njop.replace(/\D/g, '')
    };

    this.formEditTerbuka = true;
  }

  // RESET FORM
  resetForm(): void {
    this.bukaFormEdit();
  }

  // SIMPAN PERUBAHAN
  simpanEdit(): void {
    const owner = this.formEdit.owner.trim();
    const area = Number(this.formEdit.area);
    const njop = Number(this.formEdit.njop);

    if (
      !owner ||
      !Number.isFinite(area) ||
      !Number.isFinite(njop) ||
      area <= 0 ||
      njop <= 0
    ) {
      window.alert('Isi semua data dengan benar.');
      return;
    }

    const parcel = this.parcels.find(
      item => item.id === this.selectedParcel.id
    );

    if (!parcel) return;

    const oldOwner = parcel.owner;
    const oldNjop = parcel.njopValue;

    // UPDATE DATA PARSEL
    parcel.owner = owner;
    parcel.ownerType = owner === 'PT Cahaya Mandiri'
      ? 'PT Cahaya Mandiri'
      : 'Perorangan';

    parcel.areaValue = area;
    parcel.njopValue = njop;

    this.selectedParcel = this.buatDetail(parcel);

    // AUDIT LOG
    const waktu = new Date().toLocaleTimeString('id-ID', {
      hour12: false
    });

    this.auditLogs.unshift({
      time: waktu,
      action: 'UPDATE',
      detail: `parsel #${parcel.id} · pemilik: ${oldOwner} → ${owner} · NJOP: ${oldNjop} → ${njop}`,
      user: 'admin_gis'
    });

    this.formEditTerbuka = false;

    window.alert('Data parsel berhasil diperbarui pada tampilan.');
  }

  // AUDIT LOG
  auditLogs = [
    {
      time: '15:12:08',
      action: 'UPDATE',
      detail: 'parsel #1204 · kolom njop_per_m2 · 1.150.000 → 1.742.300',
      user: 'admin_gis'
    },
    {
      time: '13:47:51',
      action: 'INSERT',
      detail: 'parsel #5001 · NOP 35.08.051.002.0001',
      user: 'penilai_02'
    },
    {
      time: '13:46:31',
      action: 'UPDATE',
      detail: 'pelanggan #4 · kolom pemilik · oleh admin_gis',
      user: 'admin_gis'
    },
    {
      time: '13:38:22',
      action: 'DELETE',
      detail: 'parsel #0877 · dideteksi trigger log_hapus',
      user: 'admin_gis'
    },
    {
      time: '13:28:17',
      action: 'UPDATE',
      detail: 'produk #5 · kolom harga, stok · oleh gudang_lmj',
      user: 'gudang_lmj'
    }
  ];

  // PEMERIKSAAN MUTU DATA
  qualityChecks = [
    { label: 'Geometri parsel tidak sah', count: '0', status: 'good' },
    { label: 'Parsel tanpa pemilik', count: '0', status: 'good' },
    { label: 'Batas wilayah tumpang tindih', count: '2', status: 'warning' },
    { label: 'Titik di luar batas wilayah', count: '6.382', status: 'danger' }
  ];

  // KINERJA KUERI
  queries = [
    {
      label: 'titik dalam poligon (ST_Within)',
      before: '174 ms',
      after: '39 ms',
      improvement: '4,4x'
    },
    {
      label: 'radius 10 km (index ekspresi)',
      before: '262 ms',
      after: '45 ms',
      improvement: '5,8x'
    },
    {
      label: '5 terdekat (KNN → <->)',
      before: '43 ms',
      after: '17 ms',
      improvement: '2,5x'
    },
    {
      label: 'rekap bulanan (materialized)',
      before: '295 ms',
      after: '0,6 ms',
      improvement: '492x'
    }
  ];
}
