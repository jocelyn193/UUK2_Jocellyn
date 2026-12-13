// 1. Menghubungkan elemen HTML ke TypeScript
const inputArmada = document.getElementById("armada") as HTMLInputElement;
const inputJarak = document.getElementById("jarakTempuh") as HTMLInputElement;
const inputKonsumsi = document.getElementById("konsumsi") as HTMLInputElement;
const btnSimpan = document.getElementById("btnSimpan") as HTMLButtonElement;
const hasil = document.getElementById("hasil") as HTMLParagraphElement;

// 2. Membuat empat array kosong di luar function
const daftarArmada: string[] = [];
const daftarJarak: number[] = [];
const daftarKonsumsi: number[] = [];
const daftarLiter: number[] = [];

// 3. Function yang disarankan
function hitungKebutuhanBBM(jarak: number, konsumsi: number): number {
    const kebutuhan: number = jarak / konsumsi;
    return Math.round(kebutuhan * 100) / 100;
}

function hitungTotalLiter(): number {
    let total: number = 0;
    for (let i: number = 0; i < daftarLiter.length; i++) {
        total += daftarLiter[i];
    }
    return Math.round(total * 100) / 100;
}

function tampilkanData(): void {
    // Kosongkan terlebih dahulu isi hasil
    hasil.innerHTML = "";

    // Perulangan for untuk menampilkan data satu per satu
    for (let i: number = 0; i < daftarArmada.length; i++) {
        hasil.innerHTML += `
            Armada: ${daftarArmada[i]}<br>
            Jarak Tempuh: ${daftarJarak[i]} km<br>
            Konsumsi: ${daftarKonsumsi[i]} km/liter<br>
            Kebutuhan BBM: ${daftarLiter[i]} liter<br><br>
        `;
    }

    // Menampilkan total kebutuhan BBM di bagian bawah
    const totalBBM: number = hitungTotalLiter();
    hasil.innerHTML += `<strong>Total BBM: ${totalBBM} liter</strong>`;
}

function resetInput(): void {
    inputArmada.value = "";
    inputJarak.value = "";
    inputKonsumsi.value = "";
}

// 4. Alur di dalam simpanData
function simpanData(): void {
    // Masukkan nilai dari tiga kolom isian ke tiga array pertama
    daftarArmada.push(inputArmada.value);
    daftarJarak.push(Number(inputJarak.value));
    daftarKonsumsi.push(Number(inputKonsumsi.value));

    // Tentukan indeks data yang baru dimasukkan
    const indeksBaru: number = daftarArmada.length - 1;

    // Hitung kebutuhan BBM dan masukkan ke array keempat
    const bbm: number = hitungKebutuhanBBM(daftarJarak[indeksBaru], daftarKonsumsi[indeksBaru]);
    daftarLiter.push(bbm);

    // Tampilkan data dan reset kolom isian
    tampilkanData();
    resetInput();
}

// 6. Menjalankan simpanData ketika tombol btnSimpan diklik
btnSimpan.addEventListener("click", simpanData);