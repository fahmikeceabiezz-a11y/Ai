# AI Belajar — proyek Android untuk build APK lewat GitHub Actions

## Isi proyek
- `MainActivity.kt`: chat utama, pilih foto, tombol asisten melayang.
- `FloatingService.kt`: bubble overlay dan panel tanya AI.
- `ChatStore.kt`: riwayat lokal memakai SQLite.
- `AiClient.kt`: menghubungkan aplikasi ke backend HTTPS.
- ML Kit Text Recognition: OCR dari gambar yang dipilih pengguna.
- `backend/`: contoh server Node.js yang meneruskan pertanyaan ke API AI.
- `.github/workflows/build.yml`: build APK otomatis.

## Build APK
1. Upload seluruh isi folder proyek ini ke root repositori GitHub (bukan folder ZIP-nya).
2. Pastikan branch bernama `main`.
3. Buka tab Actions, pilih workflow "Build Android APK", lalu tunggu sampai hijau.
4. Buka hasil workflow dan unduh artifact `AI-Belajar-debug`.
5. Ekstrak ZIP artifact, lalu pasang `app-debug.apk`.

## Backend AI wajib dikonfigurasi
1. Deploy folder `backend` ke hosting Node.js yang menyediakan HTTPS.
2. Atur environment variable di hosting:
   - `AI_API_URL`: endpoint chat-completions penyedia AI yang kompatibel.
   - `AI_API_KEY`: API key rahasia.
   - `AI_MODEL`: nama model dari penyedia (opsional).
3. Ubah `AiClient.BACKEND_URL` menjadi URL backend kamu + `/chat`, misalnya `https://domainmu.example/chat`.
4. Commit perubahan dan build APK ulang.

Jangan pernah menaruh API key di source code Android atau mengirimkannya ke orang lain.

## Catatan fitur dan izin
- Chat dan riwayat lokal tersedia setelah backend dikonfigurasi.
- OCR membaca foto yang dipilih sendiri melalui pemilih gambar Android.
- Asisten melayang membutuhkan izin "Tampil di atas aplikasi lain". Pengguna harus mengaktifkannya sendiri di Pengaturan Android.
- Ketuk bubble "AI" untuk membuka/menutup panel. Tekan lama bubble untuk mematikan layanan.
- Fitur tangkapan layar aplikasi lain tidak disertakan; Android memerlukan alur persetujuan pengguna tersendiri.
- Ini adalah proyek dasar yang perlu diuji di perangkat. Tidak ada jaminan langsung kompatibel dengan semua versi Android atau penyedia AI.
