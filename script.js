/* =================================
   1. FUNGSI PERKENALAN
================================= */

function kenalan() {

    // Mengambil elemen hasil
    let hasil = document.getElementById("hasil");

    // Menampilkan kotak hasil
    hasil.style.display = "block";

    // Memasukkan teks perkenalan
    hasil.innerHTML =
        "<strong>Halo, salam kenal!</strong><br><br>" +

        "Perkenalkan, nama saya <b>Edo Mardani</b>." +

        "<br>Saya merupakan siswa kelas <b>XI</b>." +

        "<br>Hobi saya adalah <b>Bermain Seni</b>." +

        "<br><br>Saya percaya bahwa setiap kreativitas " +

        "adalah cara untuk mengekspresikan diri. " +

        "Terus belajar, berkarya, dan menjadi versi " +

        "terbaik dari diri sendiri. Terima kasih! 😊";

}


/* =================================
   2. FUNGSI MENGGANTI FOTO PROFIL
================================= */

function gantiFoto(event) {

    // Mengambil foto yang dipilih
    const file = event.target.files[0];

    // Memeriksa apakah file tersedia
    if (file) {

        // Memeriksa jenis file
        if (!file.type.startsWith("image/")) {

            alert("Silakan pilih file gambar!");

            return;
        }

        // Membuat objek pembaca file
        const reader = new FileReader();

        // Menjalankan perintah setelah foto selesai dibaca
        reader.onload = function(e) {

            // Mengganti foto profil
            document.getElementById("fotoProfil").src =
                e.target.result;

        };

        // Membaca gambar sebagai Data URL
        reader.readAsDataURL(file);

    }

}


/* =================================
   3. FUNGSI MENGUBAH WARNA LATAR
================================= */

function ubahWarna(warna, tombol) {

    // Jika memilih hijau
    if (warna === "hijau") {

        document.body.style.background =
            "linear-gradient(135deg, #dceee5, #c6e5d2)";

    }

    // Jika memilih biru
    else if (warna === "biru") {

        document.body.style.background =
            "linear-gradient(135deg, #dceaf4, #bcd9ed)";

    }

    // Jika memilih kuning
    else if (warna === "kuning") {

        document.body.style.background =
            "linear-gradient(135deg, #fff3c9, #f5dfa0)";

    }

    // Jika memilih krem
    else if (warna === "krem") {

        document.body.style.background =
            "linear-gradient(135deg, #f5eddf, #e8d8c2)";

    }


    // Mengambil semua tombol warna
    const semuaTombol =
        document.querySelectorAll(".color-btn");

    // Menghapus tanda aktif dari semua tombol
    semuaTombol.forEach(function(btn) {

        btn.classList.remove("active");

    });

    // Memberikan tanda aktif pada tombol yang dipilih
    tombol.classList.add("active");

}