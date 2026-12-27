const WARNA = { utama: "#1d4e89", sorot: "#e76f51", lainnya: "#8794a3" };

// Baris "Jawa" dan "Total" di CSV sengaja tidak dipakai agar tidak terhitung ganda.
// Layanan tanpa warna digabung menjadi "Lainnya" di pie chart.
const LAYANAN = [
  { kolom: "Jabodetabek", nama: "Jabodetabek", warna: "#1d4e89" },
  { kolom: "Non Jabodetabek (Jawa)", nama: "Jawa non-Jabodetabek", warna: "#2a9d8f" },
  { kolom: "MRT", nama: "MRT", warna: "#e9a23b" },
  { kolom: "LRT", nama: "LRT", warna: "#b5548c" },
  { kolom: "Kereta Bandara", nama: "Kereta bandara" },
  { kolom: "Non Jawa (Sumatera + Sulawesi)", nama: "Sumatera dan Sulawesi" },
  { kolom: "Kereta cepat (Whoosh)", nama: "Whoosh" },
];

const angka = (n, desimal = 0) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: desimal, maximumFractionDigits: desimal });

const pecahCSV = (teks) =>
  teks.replace(/^\uFEFF/, "").trim().split(/\r?\n/).map((b) => b.split(","));

// Mengubah CSV nasional BPS menjadi array objek per bulan
function bacaBulanan(teks) {
  const baris = pecahCSV(teks);
  const header = baris.find((b) => b[1]?.trim() === "Januari");
  const ambil = (awalan) => baris.find((b) => b[0].startsWith(awalan));
  const penumpang = ambil("Penumpang (000)");
  const jarak = ambil("Rata-rata Jarak");

  return header
    .slice(1, 13)
    .map((bulan, i) => ({
      bulan: bulan.trim(),
      penumpang: parseFloat(penumpang[i + 1]) / 1000, // ribu -> juta
      jarak: parseFloat(jarak[i + 1]),
    }))
    .filter((d) => !Number.isNaN(d.penumpang)); // "-" berarti belum ada data
}

// Menjumlahkan penumpang tiap layanan dari semua bulan yang tersedia
function bacaLayanan(teks) {
  const baris = pecahCSV(teks);
  return LAYANAN.map((l) => {
    const nilai = baris.find((b) => b[0].trim() === l.kolom).slice(1, 13).map(parseFloat);
    const jumlah = nilai.filter((n) => !Number.isNaN(n)).reduce((a, b) => a + b, 0) / 1000;
    return { ...l, jumlah };
  }).sort((a, b) => b.jumlah - a.jumlah);
}

const maks = (data, kunci) => data.reduce((a, b) => (b[kunci] > a[kunci] ? b : a));

function isiKartu(data) {
  const total = data.reduce((jumlah, d) => jumlah + d.penumpang, 0);
  const ramai = maks(data, "penumpang");
  const jauh = maks(data, "jarak");
  const isi = (id, teks) => (document.getElementById(id).textContent = teks);

  isi("periode", `${data[0].bulan}–${data.at(-1).bulan} 2026`);
  isi("total", `${angka(total, 1)} juta`);
  isi("rata", `${angka(total / data.length, 1)} juta`);
  isi("ramai", `${ramai.bulan} (${angka(ramai.penumpang, 1)} juta)`);
  isi("jauh", `${jauh.bulan} (${angka(jauh.jarak)} km)`);
}

const judulSumbu = (text) => ({ display: true, text });

function buatLine(data) {
  new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
      labels: data.map((d) => d.bulan),
      datasets: [{
        label: "Jumlah penumpang",
        data: data.map((d) => d.penumpang),
        borderColor: WARNA.utama,
        backgroundColor: WARNA.utama,
        borderWidth: 2,
        pointRadius: 4,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${angka(c.parsed.y, 2)} juta penumpang` } },
      },
      scales: {
        x: { title: judulSumbu("Bulan"), grid: { display: false } },
        y: { title: judulSumbu("Penumpang (juta orang)"), suggestedMin: 40 },
      },
    },
  });
}

function buatJarak(data) {
  const tertinggi = maks(data, "jarak");
  new Chart(document.getElementById("jarakChart"), {
    type: "bar",
    data: {
      labels: data.map((d) => d.bulan),
      datasets: [{
        label: "Rata-rata jarak",
        data: data.map((d) => d.jarak),
        backgroundColor: data.map((d) => (d === tertinggi ? WARNA.sorot : WARNA.utama)),
        borderRadius: 4,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (c) => `${angka(c.parsed.y)} km per penumpang` } },
      },
      scales: {
        x: { title: judulSumbu("Bulan"), grid: { display: false } },
        y: { title: judulSumbu("Jarak (km)"), beginAtZero: true },
      },
    },
  });
}

function buatBar(layanan) {
  new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
      labels: layanan.map((l) => [l.nama, `${angka(l.jumlah, 1)} juta`]),
      datasets: [{
        label: "Total penumpang",
        data: layanan.map((l) => l.jumlah),
        backgroundColor: layanan.map((l) => l.warna ?? WARNA.lainnya),
        borderRadius: 4,
      }],
    },
    options: {
      indexAxis: "y",
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            title: (item) => layanan[item[0].dataIndex].nama,
            label: (c) => `${angka(c.parsed.x, 1)} juta penumpang`,
          },
        },
      },
      scales: {
        x: { title: judulSumbu("Penumpang (juta orang)"), beginAtZero: true },
        y: { title: judulSumbu("Layanan"), grid: { display: false }, ticks: { autoSkip: false } },
      },
    },
  });
}

function buatPie(layanan) {
  const total = layanan.reduce((s, l) => s + l.jumlah, 0);
  const kecil = layanan.filter((l) => !l.warna).reduce((s, l) => s + l.jumlah, 0);
  const bagian = [
    ...layanan.filter((l) => l.warna),
    { nama: "Lainnya", jumlah: kecil, warna: WARNA.lainnya },
  ];

  new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
      labels: bagian.map((l) => `${l.nama} (${angka((l.jumlah / total) * 100, 1)}%)`),
      datasets: [{ data: bagian.map((l) => l.jumlah), backgroundColor: bagian.map((l) => l.warna) }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom" },
        tooltip: { callbacks: { label: (c) => ` ${angka(c.parsed, 1)} juta penumpang` } },
      },
    },
  });
}

async function ambilTeks(url) {
  const respons = await fetch(url);
  if (!respons.ok) throw new Error(`${url}: HTTP ${respons.status}`);
  return respons.text();
}

async function mulai() {
  try {
    const [teksBulanan, teksLayanan] = await Promise.all([
      ambilTeks("data/penumpang.csv"),
      ambilTeks("data/layanan.csv"),
    ]);
    const bulanan = bacaBulanan(teksBulanan);
    const layanan = bacaLayanan(teksLayanan);
    isiKartu(bulanan);
    buatLine(bulanan);
    buatBar(layanan);
    buatPie(layanan);
    buatJarak(bulanan);
  } catch (err) {
    console.error(err);
    document.getElementById("pesan").textContent =
      "Data gagal dimuat. Jalankan lewat Live Server dan cek file CSV di folder data.";
  }
}

mulai();
