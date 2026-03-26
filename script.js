function diagnosa() {
    // Fungsi pembantu untuk cek apakah checkbox dicentang
    const cek = (id) => document.getElementById(id).checked;

    // Ambil semua status gejala ke dalam variabel
    const b = {};
    for (let i = 1; i <= 25; i++) {
        b['B' + i] = cek('B' + i);
    }

    let hasil = [];

    // Logika Berdasarkan Tabel Pengetahuan (Rules)
    if (b.B1 && b.B2) hasil.push("A1 - MONITOR RUSAK");
    if (b.B3 && b.B4 && b.B5 && b.B11 && b.B12) hasil.push("A2 - MEMORI RUSAK");
    if (b.B6 && b.B7 && b.B8 && b.B10 && b.B21 && b.B22) hasil.push("A3 - HDD RUSAK");
    if (b.B1 && b.B3 && b.B5 && b.B9 && b.B10 && b.B12 && b.B13) hasil.push("A4 - VGA RUSAK");
    if (b.B10 && b.B13 && b.B14) hasil.push("A5 - SOUND CARD RUSAK");
    if (b.B11 && b.B12 && b.B15) hasil.push("A6 - OS BERMASALAH");
    if (b.B7 && b.B12) hasil.push("A7 - APLIKASI RUSAK");
    if (b.B16 && b.B17) hasil.push("A8 - PSU RUSAK");
    if (b.B1 && b.B3 && b.B4 && b.B5) hasil.push("A9 - PROSESOR RUSAK");
    if (b.B18 && b.B19) hasil.push("A10 - MEMORY KURANG (PERLU UPGRADE)");
    if (b.B9 && b.B20) hasil.push("A11 - MEMORY VGA KURANG (PERLU UPGRADE)");
    if (b.B19) hasil.push("A12 - CLOCK PROSOR KURANG TINGGI");
    if (b.B21) hasil.push("A13 - KABEL IDE RUSAK");
    if (b.B5 && b.B23) hasil.push("A14 - KURANG DAYA PADA PSU");
    if (b.B10) hasil.push("A15 - PERANGKAT USB RUSAK");
    if (b.B10 && b.B24) hasil.push("A16 - KEYBOARD RUSAK");
    if (b.B10 && b.B25) hasil.push("A17 - MOUSE RUSAK");

    // Menampilkan hasil
    const output = document.getElementById('hasil-teks');
    if (hasil.length > 0) {
        output.innerHTML = "<strong>Kemungkinan Kerusakan:</strong><br>" + hasil.join("<br>");
        output.style.color = "red";
    } else {
        output.innerText = "Gejala tidak cocok dengan data kerusakan yang ada. Silakan periksa kembali.";
        output.style.color = "black";
    }
}