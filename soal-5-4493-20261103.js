const namaSiswa = [
    "Andi",
    "Budi",
    "Citra",
    "Dewi",
    "Eko"
];

const nilaiSiswa = [80, 75, 90, 85, 70];

console.log("Jumlah siswa:", namaSiswa.length);

console.log("Siswa pertama:", namaSiswa[0], "- Nilai:", nilaiSiswa[0]);

const indeksTerakhir = namaSiswa.length - 1;
console.log("Siswa terakhir:", namaSiswa[indeksTerakhir], "- Nilai:", nilaiSiswa[indeksTerakhir]);

nilaiSiswa[1] = 88;

nilaiSiswa[4] = 82;

console.log("Siswa ketiga:", namaSiswa[2], "- Nilai:", nilaiSiswa[2]);

console.log("Daftar Nama Siswa:", namaSiswa);
console.log("Daftar Nilai Siswa:", nilaiSiswa);

const indeksDicari = 5;

if (indeksDicari >= 0 && indeksDicari < namaSiswa.length) {
    console.log("Data ditemukan:", namaSiswa[indeksDicari], "- Nilai:", nilaiSiswa[indeksDicari]);
} else {
    console.log("Indeks", indeksDicari, "tidak tersedia.");
}