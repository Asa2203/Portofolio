// =========================================
// Data Tampilan Aplikasi Metode Yusro
// =========================================
const YUSRO_SCREENS = [
    {
        step: '01',
        title: 'Halaman Masuk & Tamu',
        subtitle: 'Login email/password & akses tamu',
        image: 'picture/yusro-01-login.jpg',
        alt: 'Tampilan halaman login Aplikasi Mengaji Al-Qur\'an Metode Yusro'
    },
    {
        step: '02',
        title: 'Daftar Modul Belajar',
        subtitle: 'Progres pembelajaran Modul 3–8',
        image: 'picture/yusro-02-modul.jpg',
        alt: 'Tampilan daftar modul pembelajaran Metode Yusro'
    },
    {
        step: '03',
        title: 'Detail Modul & Materi',
        subtitle: 'Daftar materi & panduan tajwid dasar',
        image: 'picture/yusro-03-materi-list.jpg',
        alt: 'Tampilan rincian materi di dalam Modul 3 Metode Yusro'
    },
    {
        step: '04',
        title: 'Pelafalan Huruf Audio',
        subtitle: 'Simak contoh bunyi tiap huruf',
        image: 'picture/yusro-04-pelafalan.jpg',
        alt: 'Tampilan kartu pelafalan huruf hijaiyah dengan tombol audio'
    },
    {
        step: '05',
        title: 'Huruf & Kata Sambung',
        subtitle: 'Persiapan sebelum sesi latihan',
        image: 'picture/yusro-05-latihan-intro.jpg',
        alt: 'Tampilan pengenalan kombinasi huruf hijaiyah bersambung dan tombol mulai latihan'
    },
    {
        step: '06',
        title: 'Latihan Rekam Suara',
        subtitle: 'Praktik pelafalan via mikrofon',
        image: 'picture/yusro-06-rekam-suara.jpg',
        alt: 'Tampilan latihan rekam suara pelafalan huruf bersambung Metode Yusro'
    },
    {
        step: '07',
        title: 'Profil Belajar Siswa',
        subtitle: 'Data siswa, sekolah & foto profil',
        image: 'picture/yusro-07-profil.jpg',
        alt: 'Tampilan halaman profil belajar siswa Aplikasi Metode Yusro'
    }
];

// =========================================
// Data Dokumentasi & Sertifikat Magang BRIN
// =========================================
const BRIN_ARCHIVE = [
    {
        category: 'sertifikat',
        badge: 'Sertifikat Magang',
        title: 'Sertifikat Program Magang BRIN',
        meta: 'No. Magang-BRIN-263759/IX/2026 • 03 Sep 2026',
        image: 'picture/sertifikat-magang-brin.png',
        alt: 'Sertifikat Penyelesaian Program Magang BRIN Asa Abdullah',
        pdf: 'certificates/sertifikat-magang-brin-2026.pdf',
        isCertificate: true
    },
    {
        category: 'dokumentasi',
        badge: 'Dokumentasi',
        title: 'Riset di PRSDI BRIN',
        meta: 'KST B.J. Habibie, Serpong',
        image: 'picture/brin.jpg',
        alt: 'Foto Kegiatan Magang Peneliti BRIN',
        isCertificate: false
    },
    {
        category: 'dokumentasi',
        badge: 'Dokumentasi',
        title: 'Pengenalan 12 Organisasi Riset BRIN',
        meta: 'Orientasi & Pemaparan Riset',
        image: 'picture/brin-presentasi.jpg',
        alt: 'Sesi Pemaparan 12 Organisasi Riset BRIN di Ruang Rapat',
        isCertificate: false
    },
    {
        category: 'dokumentasi',
        badge: 'Dokumentasi',
        title: 'Pengembangan Aplikasi Riset',
        meta: 'Area Kerja PRSDI BRIN',
        image: 'picture/brin-riset.jpg',
        alt: 'Asa Abdullah mengerjakan pengembangan aplikasi riset di BRIN',
        isCertificate: false
    },
    {
        category: 'sertifikat',
        badge: 'Sertifikat Webinar',
        title: 'Webinar DESAIN Seri #4: NLP & AI',
        meta: 'No. B-12120/III.6.3/TK.06.01/5/2026 • 6 Mei 2026',
        image: 'picture/sertifikat-desain-4.png',
        alt: 'Sertifikat Webinar DESAIN Seri 4 NLP dan AI PRSDI BRIN',
        pdf: 'certificates/sertifikat-webinar-desain-4-brin.pdf',
        isCertificate: true
    },
    {
        category: 'sertifikat',
        badge: 'Sertifikat Webinar',
        title: 'Webinar DESAIN #1: Sains Data',
        meta: 'No. B-4577/III.6.3/TK.06.01/2/2026 • 25 Feb 2026',
        image: 'picture/sertifikat-desain-1.png',
        alt: 'Sertifikat Webinar DESAIN 1 PRSDI BRIN',
        pdf: 'certificates/sertifikat-webinar-desain-1-brin.pdf',
        isCertificate: true
    },
    {
        category: 'dokumentasi',
        badge: 'Dokumentasi',
        title: 'Tim Mahasiswa Magang BRIN',
        meta: 'Kolaborasi Lintas Kampus',
        image: 'picture/brin-tim.jpg',
        alt: 'Foto bersama tim mahasiswa magang BRIN di ruang diskusi',
        isCertificate: false
    },
    {
        category: 'dokumentasi',
        badge: 'Dokumentasi',
        title: 'Uji Coba & Diskusi Mobile App',
        meta: 'Kelompok Riset HCI & Visualisation',
        image: 'picture/brin-kolaborasi.jpg',
        alt: 'Kolaborasi pengujian aplikasi mobile bersama tim riset BRIN',
        isCertificate: false
    }
];

// =========================================
// Data Keahlian (Edit di sini untuk mengubah skill)
// =========================================
const SKILLS_DATA = {
    'app-dev': {
        title: 'Pengembangan Aplikasi & Web',
        subtitle: 'Membangun aplikasi mobile dan web yang fungsional, responsif, dan terstruktur.',
        badge: 'Skills Breakdown • 4 Fokus',
        items: [
            {
                name: 'Mobile App Development (Flutter & Dart)',
                level: 88,
                tier: 'Menengah–Mahir',
                description: 'Perancangan antarmuka mobile responsif, manajemen state, integrasi media pembelajaran, serta arsitektur komponen (Aplikasi Metode Yusro).'
            },
            {
                name: 'HTML5, CSS3 & Tailwind CSS',
                level: 92,
                tier: 'Mahir',
                description: 'Penyusunan struktur semantik, layout Grid/Flexbox modern, tampilan responsif lintas perangkat, dan styling komponen berbasis utility-first.'
            },
            {
                name: 'JavaScript (ES6+) & Interaktivitas DOM',
                level: 85,
                tier: 'Lanjutan',
                description: 'Manipulasi DOM, manajemen event, animasi scroll berbasis Intersection Observer, dan logika antarmuka interaktif yang ringan.'
            },
            {
                name: 'Git, REST API & Integrasi Backend',
                level: 80,
                tier: 'Produktif',
                description: 'Pengelolaan versi kode kolaboratif menggunakan Git/GitHub, konsumsi data JSON/REST API, serta pengujian alur autentikasi aplikasi.'
            }
        ],
        tools: ['Flutter', 'Dart', 'HTML5', 'Tailwind CSS', 'JavaScript ES6+', 'Git & GitHub', 'VS Code']
    },
    'ui-ux': {
        title: 'UI/UX Design & Prototyping',
        subtitle: 'Merancang pengalaman pengguna yang jelas, konsisten, dan berpusat pada kebutuhan pengguna.',
        badge: 'Skills Breakdown • 4 Fokus',
        items: [
            {
                name: 'Figma & Interactive Prototyping',
                level: 90,
                tier: 'Mahir',
                description: 'Pembuatan wireframe, user flow, komponen reusable, hingga prototipe interaktif untuk validasi alur aplikasi mobile maupun web.'
            },
            {
                name: 'Human-Computer Interaction (HCI)',
                level: 86,
                tier: 'Riset Terapan',
                description: 'Evaluasi usability, keterbacaan antarmuka pembelajaran, dan perancangan interaksi intuitif berbasis pengalaman riset di PRSDI BRIN.'
            },
            {
                name: 'Visual Hierarchy & Design System',
                level: 85,
                tier: 'Lanjutan',
                description: 'Pengaturan tipografi, kontras warna, tata letak editorial, serta konsistensi elemen visual agar identitas produk tetap solid.'
            },
            {
                name: 'User Research & Usability Testing',
                level: 82,
                tier: 'Produktif',
                description: 'Penyusunan skenario uji coba pengguna, pengumpulan umpan balik iteratif, dan penyempurnaan alur fitur berdasarkan data lapangan.'
            }
        ],
        tools: ['Figma', 'Wireframing', 'Design System', 'Prototyping', 'Usability Testing', 'Prinsip HCI']
    },
    'ai-research': {
        title: 'Artificial Intelligence & Riset Data',
        subtitle: 'Eksplorasi kecerdasan buatan, visualisasi informasi, dan metodologi riset informatika.',
        badge: 'Skills Breakdown • 4 Fokus',
        items: [
            {
                name: 'Python untuk Data & AI',
                level: 84,
                tier: 'Lanjutan',
                description: 'Pengolahan data terstruktur, penulisan skrip eksperimen, serta eksplorasi model machine learning untuk proyek akademik dan riset.'
            },
            {
                name: 'Dasar Machine Learning & NLP',
                level: 78,
                tier: 'Eksplorasi Aktif',
                description: 'Pemahaman konsep klasifikasi, evaluasi metrik model, serta penerapan AI untuk membantu pemrosesan dan personalisasi informasi.'
            },
            {
                name: 'Visualisasi Data & Informasi',
                level: 83,
                tier: 'Produktif',
                description: 'Penyajian informasi kompleks menjadi tampilan visual yang ringkas dan mudah dipahami, selaras dengan bidang riset Visualisation.'
            },
            {
                name: 'Riset Ilmiah & Dokumentasi Teknis',
                level: 86,
                tier: 'Riset Terapan',
                description: 'Perumusan masalah, studi literatur teknologi informasi, serta penyusunan dokumentasi pengembangan dalam program riset MBKM BRIN.'
            }
        ],
        tools: ['Python', 'Jupyter Notebook', 'Machine Learning', 'Data Visualization', 'Riset HCI', 'Dokumentasi Teknis']
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initMobileMenu();
    initBrinGallery();
    initSkillsSection();
    initWorksShowcase();
    initLightbox();
});

// =========================================
// Animasi Scroll (Intersection Observer)
// =========================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                obs.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// =========================================
// Mobile Navigation Toggle
// =========================================
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (!menuBtn || !mobileMenu) return;

    const setMenuOpen = (isOpen) => {
        mobileMenu.classList.toggle('hidden', !isOpen);
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    };

    menuBtn.addEventListener('click', () => {
        const isCurrentlyOpen = !mobileMenu.classList.contains('hidden');
        setMenuOpen(!isCurrentlyOpen);
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !mobileMenu.classList.contains('hidden')) {
            setMenuOpen(false);
        }
    });
}

// =========================================
// Keahlian / Skills Interactive Tabs
// =========================================
function initSkillsSection() {
    const section = document.getElementById('keahlian');
    const panel = document.getElementById('skills-panel');
    const titleEl = document.getElementById('skills-category-title');
    const subtitleEl = document.getElementById('skills-category-subtitle');
    const badgeEl = document.getElementById('skills-badge');
    const gridEl = document.getElementById('skills-grid');
    const toolsEl = document.getElementById('skills-tools');
    const tabs = Array.from(document.querySelectorAll('[data-skill-tab]'));

    if (!section || !panel || !gridEl || tabs.length === 0) return;

    let activeKey = 'app-dev';
    let hasEnteredViewport = false;

    const createSkillCard = (skill) => {
        const card = document.createElement('article');
        card.className = 'skill-card bg-[#1E1E1E] border border-white/10 rounded-2xl p-6 hover:border-brandYellow/50';

        const header = document.createElement('div');
        header.className = 'flex items-start justify-between gap-4 mb-2.5';

        const nameEl = document.createElement('h4');
        nameEl.className = 'text-base sm:text-lg font-bold text-white leading-snug';
        nameEl.textContent = skill.name;

        const metaEl = document.createElement('div');
        metaEl.className = 'text-right shrink-0 whitespace-nowrap';

        const percentEl = document.createElement('span');
        percentEl.className = 'text-sm font-bold text-brandYellow';
        percentEl.textContent = `${skill.level}%`;

        const tierEl = document.createElement('span');
        tierEl.className = 'text-xs text-gray-400';
        tierEl.textContent = ` • ${skill.tier}`;

        metaEl.append(percentEl, tierEl);
        header.append(nameEl, metaEl);

        const descEl = document.createElement('p');
        descEl.className = 'text-sm text-gray-300 leading-relaxed mb-5';
        descEl.textContent = skill.description;

        const trackEl = document.createElement('div');
        trackEl.className = 'w-full h-2.5 bg-white/10 rounded-full overflow-hidden';
        trackEl.setAttribute('role', 'progressbar');
        trackEl.setAttribute('aria-label', `Tingkat penguasaan ${skill.name}`);
        trackEl.setAttribute('aria-valuemin', '0');
        trackEl.setAttribute('aria-valuemax', '100');
        trackEl.setAttribute('aria-valuenow', String(skill.level));

        const fillEl = document.createElement('div');
        fillEl.className = 'skill-bar-fill h-full rounded-full bg-brandYellow';
        fillEl.dataset.level = String(skill.level);

        trackEl.appendChild(fillEl);
        card.append(header, descEl, trackEl);
        return card;
    };

    const animateCardsAndBars = () => {
        const cards = gridEl.querySelectorAll('.skill-card');
        const bars = gridEl.querySelectorAll('.skill-bar-fill');

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                cards.forEach((card, index) => {
                    card.style.transitionDelay = `${index * 45}ms`;
                    card.classList.add('is-visible');
                });
                if (hasEnteredViewport) {
                    bars.forEach(bar => {
                        bar.style.width = `${bar.dataset.level}%`;
                    });
                }
            });
        });
    };

    const updateBadge = (text) => {
        badgeEl.textContent = '';
        const dot = document.createElement('span');
        dot.className = 'w-2 h-2 rounded-full bg-brandRed';
        badgeEl.append(dot, document.createTextNode(text));
    };

    const renderCategory = (key) => {
        const category = SKILLS_DATA[key];
        if (!category) return;
        activeKey = key;

        tabs.forEach(tab => {
            const isSelected = tab.dataset.skillTab === key;
            tab.classList.toggle('is-active', isSelected);
            tab.classList.toggle('rounded-t-2xl', isSelected);
            tab.classList.toggle('rounded-t-xl', !isSelected);
            tab.classList.toggle('border-darkText', isSelected);
            tab.classList.toggle('border-darkText/20', !isSelected);
            tab.setAttribute('aria-selected', String(isSelected));
            tab.setAttribute('tabindex', isSelected ? '0' : '-1');
            if (isSelected) {
                panel.setAttribute('aria-labelledby', tab.id);
            }
        });

        titleEl.textContent = category.title;
        subtitleEl.textContent = category.subtitle;
        updateBadge(category.badge);

        gridEl.textContent = '';
        category.items.forEach(skill => gridEl.appendChild(createSkillCard(skill)));

        toolsEl.textContent = '';
        category.tools.forEach(tool => {
            const pill = document.createElement('span');
            pill.className = 'text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-200';
            pill.textContent = tool;
            toolsEl.appendChild(pill);
        });

        animateCardsAndBars();
    };

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            if (tab.dataset.skillTab !== activeKey) {
                renderCategory(tab.dataset.skillTab);
            }
        });

        tab.addEventListener('keydown', (e) => {
            let nextIndex = null;
            if (e.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
            else if (e.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
            else if (e.key === 'Home') nextIndex = 0;
            else if (e.key === 'End') nextIndex = tabs.length - 1;

            if (nextIndex !== null) {
                e.preventDefault();
                const targetTab = tabs[nextIndex];
                targetTab.focus();
                renderCategory(targetTab.dataset.skillTab);
            }
        });
    });

    const skillsObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                hasEnteredViewport = true;
                gridEl.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = `${bar.dataset.level}%`;
                });
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });

    renderCategory(activeKey);
    skillsObserver.observe(panel);
}

// =========================================
// Galeri Dokumentasi & Sertifikat BRIN
// =========================================
function initBrinGallery() {
    const gridEl = document.getElementById('brin-gallery-grid');
    const filterBtns = Array.from(document.querySelectorAll('[data-exp-filter]'));
    if (!gridEl || filterBtns.length === 0) return;

    let activeFilter = 'all';

    const createZoomIcon = () => {
        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('class', 'w-10 h-10 text-white');
        svg.setAttribute('fill', 'none');
        svg.setAttribute('stroke', 'currentColor');
        svg.setAttribute('viewBox', '0 0 24 24');

        const path = document.createElementNS(svgNS, 'path');
        path.setAttribute('stroke-linecap', 'round');
        path.setAttribute('stroke-linejoin', 'round');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('d', 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7');

        svg.appendChild(path);
        return svg;
    };

    const createBrinCard = (item, galleryItems, index) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `exp-card group relative w-full aspect-[4/3] border-2 border-darkText rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-[5px_5px_0px_#151515] focus:outline-none focus-visible:ring-2 focus-visible:ring-brandRed ${item.isCertificate ? 'bg-[#EFE9DA] p-2.5' : 'bg-gray-200'}`;
        card.setAttribute('aria-label', `Perbesar ${item.title}`);
        card.addEventListener('click', () => openLightbox(item.image, `${item.title} — ${item.meta}`, galleryItems, index));

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.alt;
        img.loading = 'lazy';
        img.className = `w-full h-full transition-transform duration-500 group-hover:scale-105 ${item.isCertificate ? 'object-contain rounded-md shadow-sm' : 'object-cover'}`;

        const badge = document.createElement('span');
        badge.className = `absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm ${item.isCertificate ? 'bg-brandRed text-white' : 'bg-darkBg text-brandYellow'}`;
        badge.textContent = item.badge;

        const overlay = document.createElement('div');
        overlay.className = 'absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center';
        overlay.appendChild(createZoomIcon());

        card.append(img, badge, overlay);
        return card;
    };

    const renderGallery = (filter) => {
        activeFilter = filter;
        filterBtns.forEach(btn => {
            const isSelected = btn.dataset.expFilter === filter;
            btn.classList.toggle('is-active', isSelected);
            btn.setAttribute('aria-pressed', String(isSelected));
        });

        const items = filter === 'all'
            ? BRIN_ARCHIVE
            : BRIN_ARCHIVE.filter(item => item.category === filter);

        const galleryItems = items.map(item => ({
            src: item.image,
            caption: `${item.title} — ${item.meta}`,
            pdf: item.pdf || ''
        }));

        gridEl.textContent = '';
        items.forEach((item, index) => gridEl.appendChild(createBrinCard(item, galleryItems, index)));

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                gridEl.querySelectorAll('.exp-card').forEach((card, index) => {
                    card.style.transitionDelay = `${index * 40}ms`;
                    card.classList.add('is-visible');
                });
            });
        });
    };

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.dataset.expFilter !== activeFilter) {
                renderGallery(btn.dataset.expFilter);
            }
        });
    });

    renderGallery(activeFilter);
}

// =========================================
// Works Showcase (7 Tampilan Aplikasi Metode Yusro)
// =========================================
function initWorksShowcase() {
    const gridEl = document.getElementById('yusro-screens-grid');
    const openAllBtn = document.getElementById('open-yusro-gallery-btn');
    if (!gridEl) return;

    const galleryItems = YUSRO_SCREENS.map(screen => ({
        src: screen.image,
        caption: `${screen.step}. ${screen.title} — ${screen.subtitle}`
    }));

    gridEl.textContent = '';
    YUSRO_SCREENS.forEach((screen, index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'group text-left bg-[#EFE9DA] border-2 border-darkText rounded-2xl p-2 flex flex-col hover:-translate-y-1 hover:shadow-[4px_4px_0px_#E14A2B] transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brandRed';
        btn.setAttribute('aria-label', `Perbesar tampilan ${screen.step}: ${screen.title}`);
        btn.addEventListener('click', () => openLightbox(screen.image, galleryItems[index].caption, galleryItems, index));

        const frame = document.createElement('div');
        frame.className = 'relative w-full aspect-[9/19] rounded-xl overflow-hidden bg-white border border-darkText/15';

        const img = document.createElement('img');
        img.src = screen.image;
        img.alt = screen.alt;
        img.loading = 'lazy';
        img.className = 'w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300';

        const stepBadge = document.createElement('span');
        stepBadge.className = 'absolute top-2 left-2 bg-darkBg/90 text-brandYellow text-[10px] font-black px-2 py-0.5 rounded-full';
        stepBadge.textContent = screen.step;

        const hoverOverlay = document.createElement('div');
        hoverOverlay.className = 'absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center';
        const zoomHint = document.createElement('span');
        zoomHint.className = 'bg-darkBg/90 text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full';
        zoomHint.textContent = 'Perbesar';
        hoverOverlay.appendChild(zoomHint);

        frame.append(img, stepBadge, hoverOverlay);

        const captionBox = document.createElement('div');
        captionBox.className = 'pt-2.5 px-1 pb-1';

        const titleEl = document.createElement('h4');
        titleEl.className = 'font-bold text-xs text-darkText leading-snug group-hover:text-brandRed transition-colors';
        titleEl.textContent = screen.title;

        const subEl = document.createElement('p');
        subEl.className = 'text-[11px] text-darkText/65 mt-0.5 leading-snug';
        subEl.textContent = screen.subtitle;

        captionBox.append(titleEl, subEl);
        btn.append(frame, captionBox);
        gridEl.appendChild(btn);
    });

    if (openAllBtn && galleryItems.length > 0) {
        openAllBtn.addEventListener('click', () => {
            openLightbox(galleryItems[0].src, galleryItems[0].caption, galleryItems, 0);
        });
    }
}

// =========================================
// Lightbox Logic (Menampilkan Gambar Full + Navigasi)
// =========================================
const lightboxState = {
    items: [],
    index: 0
};

function renderLightboxFrame() {
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxPdf = document.getElementById('lightbox-pdf');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const current = lightboxState.items[lightboxState.index];
    if (!lightboxImg || !current) return;

    lightboxImg.src = current.src;

    if (lightboxCaption) {
        const hasMultiple = lightboxState.items.length > 1;
        const counter = hasMultiple ? ` (${lightboxState.index + 1}/${lightboxState.items.length})` : '';
        if (current.caption) {
            lightboxCaption.textContent = `${current.caption}${counter}`;
            lightboxCaption.classList.remove('hidden');
        } else {
            lightboxCaption.textContent = '';
            lightboxCaption.classList.add('hidden');
        }
    }

    if (lightboxPdf) {
        if (current.pdf) {
            lightboxPdf.href = current.pdf;
            lightboxPdf.classList.remove('hidden');
            lightboxPdf.classList.add('inline-flex');
        } else {
            lightboxPdf.href = '#';
            lightboxPdf.classList.add('hidden');
            lightboxPdf.classList.remove('inline-flex');
        }
    }

    const showNav = lightboxState.items.length > 1;
    [prevBtn, nextBtn].forEach(btn => {
        if (!btn) return;
        btn.classList.toggle('hidden', !showNav);
        btn.classList.toggle('flex', showNav);
    });
}

function stepLightbox(delta) {
    if (lightboxState.items.length <= 1) return;
    lightboxState.index = (lightboxState.index + delta + lightboxState.items.length) % lightboxState.items.length;
    renderLightboxFrame();
}

function openLightbox(imageSrc, caption = '', galleryItems = null, startIndex = 0) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    if (Array.isArray(galleryItems) && galleryItems.length > 0) {
        lightboxState.items = galleryItems;
        lightboxState.index = Math.max(0, Math.min(startIndex, galleryItems.length - 1));
    } else {
        lightboxState.items = [{ src: imageSrc, caption }];
        lightboxState.index = 0;
    }

    renderLightboxFrame();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    lightbox.classList.add('hidden');
    lightbox.classList.remove('flex');
    document.body.style.overflow = 'auto';
}

function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    if (!lightbox) return;

    if (prevBtn) prevBtn.addEventListener('click', () => stepLightbox(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => stepLightbox(1));

    lightbox.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (lightbox.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            stepLightbox(1);
        }
    });
}