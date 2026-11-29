// =========================================
// JavaScript untuk Animasi Scroll (Intersection Observer)
// =========================================

document.addEventListener('DOMContentLoaded', () => {
    
    // Konfigurasi Intersection Observer
    const observerOptions = {
        root: null, // Menggunakan viewport browser
        rootMargin: '0px',
        threshold: 0.15 // Elemen akan muncul saat 15% dari elemen terlihat di layar
    };

    // Callback function ketika elemen masuk/keluar viewport
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Tambahkan class 'appear' untuk memicu animasi CSS
                entry.target.classList.add('appear');
                
                // Opsional: Berhenti mengamati elemen setelah muncul agar tidak animasi berulang
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Cari semua elemen yang memiliki class 'fade-in'
    const fadeElements = document.querySelectorAll('.fade-in');
    
    // Daftarkan setiap elemen ke observer
    fadeElements.forEach(el => {
        observer.observe(el);
    });
});
// =========================================
// Lightbox Logic (Menampilkan Gambar Full)
// =========================================
function openLightbox(imageSrc) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    // Set gambar sumber
    lightboxImg.src = imageSrc;
    
    // Tampilkan modal (ubah hidden jadi flex)
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    
    // Cegah halaman di-scroll saat gambar sedang dilihat
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    
    // Sembunyikan modal
    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    
    // Kembalikan scroll halaman
    document.body.style.overflow = 'auto';
}

// Menutup lightbox jika area gelap di luar gambar diklik
document.getElementById('lightbox').addEventListener('click', function(e) {
    if (e.target === this) {
        closeLightbox();
    }
});

// Menutup lightbox jika tombol 'Escape' di keyboard ditekan
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});