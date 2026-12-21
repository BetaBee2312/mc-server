# Betabee MC Join

Landing page sederhana untuk membantu pemain Minecraft Bedrock Android menambahkan server Betabee.

## Server
- Host: `stalling-disturbance.tun.ply.gg`
- Port: isi **port publik** yang ditampilkan di dashboard Playit.gg.

## Deploy ke GitHub Pages
1. Buka repository **Settings → Pages**.
2. Pada **Build and deployment**, pilih **Deploy from a branch**.
3. Pilih branch `main` dan folder `/(root)`, lalu Save.
4. Tunggu GitHub Pages menerbitkan situs.

## Penting
Tombol memakai URI `minecraft://?addExternalServer=...`. Dukungan deep link dapat berbeda antarversi Android/Minecraft. Jika tidak terbuka, pemain dapat menambahkan server secara manual menggunakan host dan port di atas.

Jangan mengisi port lokal `19132` kecuali dashboard Playit memang menunjukkan port publik yang sama.