// 1. Ambil elemen DOM yang dibutuhkan
const billingToggle = document.getElementById('billing-toggle');
const priceElements = document.querySelectorAll('.price');
const monthlyLabel = document.getElementById('monthly-label');
const yearlyLabel = document.getElementById('yearly-label');

// 2. Tambahkan event listener untuk mendeteksi perubahan status switch (checked / unchecked)
billingToggle.addEventListener('change', () => {
    const isYearly = billingToggle.checked;

    // Perbarui kelas active pada teks label penunjuk
    if (isYearly) {
        yearlyLabel.classList.add('active');
        monthlyLabel.classList.remove('active');
    } else {
        monthlyLabel.classList.add('active');
        yearlyLabel.classList.remove('active');
    }

    // 3. Iterasi setiap elemen harga dan ganti nilainya berdasarkan atribut data
    priceElements.forEach(priceEl => {
        // Ambil nilai harga bulanan dan tahunan dari atribut data-monthly & data-yearly di HTML
        const monthlyPrice = priceEl.getAttribute('data-monthly');
        const yearlyPrice = priceEl.getAttribute('data-yearly');
        
        // Berikan efek transisi menghilang halus (fade-out) sebelum angka diganti
        priceEl.style.transform = 'scale(0.95)';
        priceEl.style.opacity = '0';

        setTimeout(() => {
            // Ubah teks angka harga di dalam elemen
            priceEl.innerText = isYearly ? yearlyPrice : monthlyPrice;
            
            // Kembalikan efek muncul kembali (fade-in) setelah angka berubah
            priceEl.style.transform = 'scale(1)';
            priceEl.style.opacity = '1';
        }, 150); // Waktu jeda 150ms agar animasi transisi terasa natural
    });
});