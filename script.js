// ==========================================
// 1. TOMBOL "KLIK SAYA"
// ==========================================
document.addEventListener('DOMContentLoaded', function () {

    const btnKlik = document.getElementById('btnKlikSaya');
    const tempatPesan = document.getElementById('pesanKlik');
    let klikCounter = 0;

    btnKlik.addEventListener('click', function () {
        klikCounter++;
        
        // Efek animasi sementara
        btnKlik.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Diproses...';
        btnKlik.disabled = true;

        setTimeout(() => {
            if (klikCounter === 1) {
                tempatPesan.innerHTML = '👋 Hai! Terima kasih sudah klik saya!';
            } else {
                tempatPesan.innerHTML = `🔥 Mantap! Anda sudah klik ${klikCounter} kali.`;
            }
            // Kembalikan tombol
            btnKlik.innerHTML = '<i class="fas fa-hand-pointer me-2"></i>Klik Saya!';
            btnKlik.disabled = false;

            // Tambah efek warna
            tempatPesan.style.color = '#fbbf24';
        }, 400);
    });


    // ==========================================
    // 2. FORM KONTAK (TANPA BACKEND)
    // ==========================================
    const form = document.getElementById('contactForm');
    const notif = document.getElementById('notifikasi');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // Mencegah refresh halaman

        // Ambil nilai input
        const nama = document.getElementById('nama').value.trim();
        const email = document.getElementById('email').value.trim();
        const pesan = document.getElementById('pesan').value.trim();

        // Validasi sederhana (sebenarnya HTML required sudah membantu)
        if (!nama || !email || !pesan) {
            notif.innerHTML = `
                <div class="alert alert-danger alert-notif">
                    <i class="fas fa-exclamation-circle me-2"></i> 
                    Semua kolom wajib diisi!
                </div>
            `;
            return;
        }

        // SIMULASI PENGIRIMAN (karena tidak ada backend)
        // Tampilkan notifikasi sukses
        notif.innerHTML = `
            <div class="alert alert-success alert-notif">
                <i class="fas fa-check-circle me-2"></i> 
                <strong>Halo ${nama},</strong> pesan Anda berhasil dikirim! (Simulasi)<br />
                <small class="text-muted">Email: ${email} | Pesan: "${pesan.substring(0, 30)}${pesan.length > 30 ? '...' : ''}"</small>
            </div>
        `;

        // Kosongkan form
        form.reset();

        // Hapus notifikasi setelah 6 detik (agar tidak menumpuk)
        setTimeout(() => {
            notif.innerHTML = '';
        }, 6000);
    });

});