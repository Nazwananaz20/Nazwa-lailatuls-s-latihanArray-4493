const namaSiswa = [
    "Andi",
    "Budi",
    "Citra",
    "Dewi",
    "Eko"
];

const nilaiSiswa = [80, 75, 90, 85, 78];

console.log("=== PENGOLAHAN NILAI SISWA ===");

if (nilaiSiswa.length === 0) {
    console.log("Data nilai siswa masih kosong.");
} else {
    let totalNilai = 0;

    for (let i = 0; i < nilaiSiswa.length; i++) {
        console.log(namaSiswa[i] + ": " + nilaiSiswa[i]);
        totalNilai += nilaiSiswa[i];
    }

    const rataRata = totalNilai / nilaiSiswa.length;

    console.log("Jumlah siswa:", nilaiSiswa.length);
    console.log("Total nilai:", totalNilai);
    console.log("Rata-rata nilai:", rataRata);
}