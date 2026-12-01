const daftarProduk = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Flashdisk",
    "Headset",
    "Webcam"
];

console.log("Jumlah produk:", daftarProduk.length);
console.log("Index produk terakhir:", daftarProduk.length - 1);
console.log("Produk terakhir:", daftarProduk[daftarProduk.length - 1]);

const indexTengahKiri = Math.floor((daftarProduk.length - 1) / 2);
console.log("Produk tengah sebelah kiri:", daftarProduk[indexTengahKiri]);