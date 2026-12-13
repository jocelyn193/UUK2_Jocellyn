"use strict";
// 1. Menghubungkan elemen HTML ke TypeScript
const inputArmada = document.getElementById("armada");
const inputJarak = document.getElementById("jarakTempuh");
const inputKonsumsi = document.getElementById("konsumsi");
const btnSimpan = document.getElementById("btnSimpan");
const hasil = document.getElementById("hasil");
// 2. Membuat empat array kosong di luar function
const daftarArmada = [];
const daftarJarak = [];
const daftarKonsumsi = [];
const daftarLiter = [];
// 3. Function yang disarankan
function hitungKebutuhanBBM(jarak, konsumsi) {
    const kebutuhan = jarak / konsumsi;
    return Math.round(kebutuhan * 100) / 100;
}
function hitungTotalLiter() {
    let total = 0;
    for (let i = 0; i < daftarLiter.length; i++) {
        total += daftarLiter[i];
    }
    return Math.round(total * 100) / 100;
}
function tampilkanData() {
    // Kosongkan terlebih dahulu isi hasil
    hasil.innerHTML = "";
    // Perulangan for untuk menampilkan data satu per satu
    for (let i = 0; i < daftarArmada.length; i++) {
        hasil.innerHTML += `
            Armada: ${daftarArmada[i]}<br>
            Jarak Tempuh: ${daftarJarak[i]} km<br>
            Konsumsi: ${daftarKonsumsi[i]} km/liter<br>
            Kebutuhan BBM: ${daftarLiter[i]} liter<br><br>
        `;
    }
    // Menampilkan total kebutuhan BBM di bagian bawah
    const totalBBM = hitungTotalLiter();
    hasil.innerHTML += `<strong>Total BBM: ${totalBBM} liter</strong>`;
}
function resetInput() {
    inputArmada.value = "";
    inputJarak.value = "";
    inputKonsumsi.value = "";
}
// 4. Alur di dalam simpanData
function simpanData() {
    // Masukkan nilai dari tiga kolom isian ke tiga array pertama
    daftarArmada.push(inputArmada.value);
    daftarJarak.push(Number(inputJarak.value));
    daftarKonsumsi.push(Number(inputKonsumsi.value));
    // Tentukan indeks data yang baru dimasukkan
    const indeksBaru = daftarArmada.length - 1;
    // Hitung kebutuhan BBM dan masukkan ke array keempat
    const bbm = hitungKebutuhanBBM(daftarJarak[indeksBaru], daftarKonsumsi[indeksBaru]);
    daftarLiter.push(bbm);
    // Tampilkan data dan reset kolom isian
    tampilkanData();
    resetInput();
}
// 6. Menjalankan simpanData ketika tombol btnSimpan diklik
btnSimpan.addEventListener("click", simpanData);
