# Dashboard Penumpang Kereta Api Indonesia 2026

## Tujuan

Menyajikan perkembangan jumlah penumpang dan jarak perjalanan kereta api nasional secara ringkas dan mudah dipahami.

## Dataset

Data berasal dari Badan Pusat Statistik (BPS), periode Januari–Oktober 2026. November dan Desember belum tersedia.

- `data/penumpang.csv`: [Penumpang Angkutan Kereta Api Nasional Bulanan](https://www.bps.go.id/id/statistics-table/2/MjM1MyMy/penumpang-angkutan-kereta-api-nasional-bulanan.html), berisi jumlah penumpang (ribu orang), total jarak tempuh penumpang (juta km), dan rata-rata jarak perjalanan per penumpang (km).
- `data/layanan.csv`: [Jumlah Penumpang Kereta Api](https://www.bps.go.id/id/statistics-table/2/NzIjMg==/jumlah-penumpang-kereta-api.html), berisi jumlah penumpang per wilayah dan layanan (ribu orang).

Total kedua tabel dapat berbeda beberapa ribu orang, kemungkinan karena pembulatan.

## Visualisasi

1. **Line chart, tren jumlah penumpang per bulan:** terendah pada Februari (43,3 juta) dan tertinggi pada Juli (52,1 juta).
2. **Bar chart, total penumpang per layanan:** Jabodetabek paling ramai (303,8 juta), diikuti Jawa non-Jabodetabek (87,7 juta), MRT (40,8 juta), dan LRT (32,8 juta).
3. **Pie chart, komposisi penumpang per layanan:** Jabodetabek menyumbang 62,7% dari seluruh penumpang. Kereta bandara, Sumatera dan Sulawesi, serta Whoosh digabung menjadi "Lainnya" (4,0%).
4. **Bar chart, rata-rata jarak perjalanan:** tertinggi pada Maret (56 km) dan terendah pada Februari (47 km).

## Teknologi

HTML, CSS, JavaScript, Chart.js, GitHub, Vercel

## Menjalankan Secara Lokal

Buka folder proyek di VS Code, lalu jalankan `index.html` dengan ekstensi Live Server.

## Link Deployment

https://dashboard-kereta.vercel.app/

## Screenshot

![Tampilan desktop](screenshots/desktop.png)
![Tampilan smartphone](screenshots/mobile.png)
