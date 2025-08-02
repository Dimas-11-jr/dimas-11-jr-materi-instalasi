document.addEventListener('DOMContentLoaded', () => {

    // --- Fitur 1: Dark/Light Mode Toggle ---
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');

    // Cek tema yang tersimpan di localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
        }
    });


    // --- Fitur 2: Tombol "Back to Top" ---
    const backToTopButton = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });


    // --- Fitur 3: Client-Side Search ---
    const searchInput = document.getElementById('searchInput');
    const contentSections = document.querySelectorAll('.content-section');

    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();

        contentSections.forEach(section => {
            const sectionText = section.textContent.toLowerCase();
            if (sectionText.includes(searchTerm)) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    });
    
    // --- Fitur 4: Navigasi Aktif saat Scroll (Bonus) ---
    const navLinks = document.querySelectorAll('nav a');
    
    window.addEventListener('scroll', () => {
        let currentSection = '';
        
        contentSections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Memberi offset agar tidak terlalu cepat berganti
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active'); // Anda perlu menambahkan style untuk .active jika mau
            if (link.getAttribute('href').substring(1) === currentSection) {
                // Contoh: link.classList.add('active');
                // Untuk simplicity, kita ubah style-nya langsung
                 link.style.color = 'var(--primary-color)';
            } else {
                 link.style.color = 'var(--text-color)';
            }
        });
    });

});