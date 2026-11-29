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

const indexTengah = Math.floor(daftarProduk.length / 2);

console.log("Index tengah:", indexTengah);
console.log("Produk pada index tengah:", daftarProduk[indexTengah]);