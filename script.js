// Konfigurasi Utama
const nomorWhatsApp = "6283877093918"; 
const pesanTemplate = "Halo Kalammaullah, saya tertarik dengan jasa pembuatan website untuk usaha saya. Boleh minta informasi lebih lanjut?";

// Data Paket Layanan yang ditawarkan
const packages = [
    {
        id: 1,
        title: "Paket Bio Link UMKM",
        description: "Katalog produk 1 halaman, tombol WhatsApp, dan desain responsif.",
        price: 150000
    },
    {
        id: 2,
        title: "Paket Profil Perorangan",
        description: "Website portofolio CV online untuk profesional atau freelancer.",
        price: 200000
    },
    {
        id: 3,
        title: "Paket Website Custom",
        description: "Desain khusus sesuai permintaan dengan fitur tambahan.",
        price: "Mulai dari Rp 500.000"
    }
];

// Fungsi untuk format uang (Rupiah)
function formatHarga(price) {
    if (typeof price === 'number') {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    }
    return price;
}

// Fungsi untuk merender layanan ke dalam HTML (DOM Manipulation)
function renderServices() {
    const container = document.getElementById('services-container');
    let htmlResult = '';

    packages.forEach(pkg => {
        htmlResult += `
            <div class="service-card">
                <h3>${pkg.title}</h3>
                <p style="font-size: 0.85rem; color: #555; margin-bottom: 8px;">${pkg.description}</p>
                <div class="service-price">${formatHarga(pkg.price)}</div>
            </div>
        `;
    });

    container.innerHTML = htmlResult;
}

// Fungsi untuk menyetel link dinamis WhatsApp
function setupContactLink() {
    const waButton = document.getElementById('wa-link');
    const encodedMessage = encodeURIComponent(pesanTemplate);
    waButton.href = `https://wa.me/${nomorWhatsApp}?text=${encodedMessage}`;
}

// Eksekusi fungsi saat DOM sudah siap
document.addEventListener('DOMContentLoaded', () => {
    renderServices();
    setupContactLink();
});