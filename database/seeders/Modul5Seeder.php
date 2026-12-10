<?php

namespace Database\Seeders;

use App\Models\PengumumanAdmin;
use App\Models\TargetOmzet;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use RuntimeException;

class Modul5Seeder extends Seeder
{
    public function run(): void
    {
        $database = realpath(config('database.connections.sqlite.database'));
        $sandbox = realpath(storage_path('app/modul5'));
        if (! app()->environment('testing') || config('database.default') !== 'sqlite'
            || $database === false || $sandbox === false || dirname($database) !== $sandbox) {
            throw new RuntimeException('Data Modul 5 hanya boleh dibuat di SQLite uji pada storage/app/modul5.');
        }

        $data = json_decode(file_get_contents(base_path('cypress/fixtures/modul5.json')), true, flags: JSON_THROW_ON_ERROR);
        $user = User::create($data['superadmin'] + ['role' => User::ROLE_SUPERADMIN]);
        $now = now();

        TargetOmzet::create(['bulan' => $now->month, 'tahun' => $now->year, 'target' => $data['targetAwal']]);
        PengumumanAdmin::create(['konten' => $data['pengumumanAwal'], 'user_id' => $user->id]);
        DB::table('obat')->insert($data['produk'] + [
            'diskon_persen' => 0,
            'created_at' => $now,
            'updated_at' => $now,
        ]);

        // --- Data tambahan untuk EP-007 dan EP-008 ---
        // Pelanggan pemilik pesanan uji (EP-007, EP-008). Hanya data, tidak dipakai untuk login.
        $pemesan = User::create($data['pemesan'] + ['role' => User::ROLE_PELANGGAN]);

        // Obat kategori UJI (untuk filter dashboard) dan obat dengan gambar yang ada
        // (path relatif ke public/assets agar halaman detail pesanan selesai dimuat).
        $obatUji = DB::table('obat')->insertGetId([
            'nama' => 'Produk UJI Kategori', 'kategori' => 'UJI', 'harga' => 100, 'stok' => 50,
            'diskon_persen' => 0, 'created_at' => $now, 'updated_at' => $now,
        ]);
        $obatBergambar = DB::table('obat')->insertGetId([
            'nama' => 'Produk Uji Pesanan', 'kategori' => 'Obat Bebas', 'harga' => 100000, 'stok' => 50,
            'diskon_persen' => 0, 'path_gambar' => '../assets/images/paracetamol.jpg',
            'created_at' => $now, 'updated_at' => $now,
        ]);
        $obatAwal = DB::table('obat')->where('nama', $data['produk']['nama'])->value('id');

        // [id, invoice, status, total, obat_id, subtotal]
        $pesanan = [
            [$data['pesanan']['idMenunggu'], 'INV-M5-0001', $data['pesanan']['statusAwal'], 100000, $obatBergambar, 100000],
            [2, 'INV-M5-0002', 'selesai', 100, $obatUji, 100],
            [3, 'INV-M5-0003', 'selesai', 200, $obatAwal, 200],
        ];
        foreach ($pesanan as [$id, $invoice, $status, $total, $obatId, $subtotal]) {
            DB::table('pesanan')->insert([
                'id' => $id, 'nomor_invoice' => $invoice, 'user_id' => $pemesan->id, 'ongkir' => 0,
                'total_harga' => $total, 'status_pesanan' => $status, 'metode_pembayaran' => 'transfer',
                'created_at' => $now, 'updated_at' => $now,
            ]);
            DB::table('detail_pesanan')->insert([
                'pesanan_id' => $id, 'obat_id' => $obatId, 'jumlah' => 1, 'harga_satuan_asli' => $subtotal,
                'persentase_diskon' => 0, 'harga_setelah_diskon' => $subtotal, 'subtotal' => $subtotal,
                'created_at' => $now, 'updated_at' => $now,
            ]);
        }
    }
}
