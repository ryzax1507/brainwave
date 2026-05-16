// Efek Parallax/Floating untuk sticker pada mouse move
const stickers = document.querySelectorAll('.floating-sticker');

document.addEventListener('mousemove', (e) => {
    // Kalkulasi pergerakan ringan
    const x = (window.innerWidth / 2 - e.pageX) / 40;
    const y = (window.innerHeight / 2 - e.pageY) / 40;

    stickers.forEach((sticker) => {
        const rot = sticker.style.getPropertyValue('--rot') || '-10deg';
        sticker.style.transform = `translate(${x}px, ${y}px) rotate(${rot})`;
    });
});

// Smooth Scrolling
const allNavLinks = document.querySelectorAll('.nav-links a, .btn-black[href^="#"]');
allNavLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if(!targetId || targetId === '#') return;
        
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - navHeight - 20;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// Navbar Active State Update
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const navHeight = document.querySelector('.navbar').offsetHeight;
        if (pageYOffset >= (sectionTop - navHeight - 100)) {
            current = section.getAttribute('id');
        }
    });

    if(current === 'interactive') current = 'teacher';

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Search Filter for Squad Section
const searchInput = document.getElementById('searchInput');
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const studentCards = document.querySelectorAll('.student-card');
        
        studentCards.forEach(card => {
            const name = card.querySelector('h4').textContent.toLowerCase();
            const role = card.querySelector('p').textContent.toLowerCase();
            
            if(name.includes(query) || role.includes(query)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}

// Interactive 3D Tag Cloud
const tagContainer = document.getElementById('tag-cloud');
if (tagContainer) {
    const studentNames = [
        "Agustina Novita", "Alun Pratama", "Alwi Fahri", "April Yanti", "Caca Febriana",
        "Dhirga Raditya", "Dwi Aliyah", "Fahrisal Basri", "Fajar Ramadhan", "Haidir Ilham",
        "Imam Malik", "Kasmia", "Marsyah Hikmayani", "Muh. Taufiqurrahman",
        "Muh. Abdillah", "Muh. Hilmy", "Muhammad Rezky", "Muh. Rheyhan", "Nur Afifah",
        "Nur Ardiansyah", "Nur Awaliyah", "Nur Insyani", "Nurannisa Amanda", "Nursal Sabila",
        "Nurul Fitri", "Nurul Kharana", "Putri Reski", "Rahmat Hidayat", "Rasya Aditiya",
        "Riska Tahir", "Saripuddin", "Suci Ramadhani", "Zaskia Apriliana"
    ];

    const radius = window.innerWidth < 600 ? 120 : 180;
    let elements = [];
    let angleX = 0.005; 
    let angleY = 0.005;

    for (let i = 0; i < studentNames.length; i++) {
        let el = document.createElement('div');
        el.className = 'tag';
        el.innerText = studentNames[i];
        
        let phi = Math.acos(-1 + (2 * i) / studentNames.length);
        let theta = Math.sqrt(studentNames.length * Math.PI) * phi;
        
        let x = radius * Math.cos(theta) * Math.sin(phi);
        let y = radius * Math.sin(theta) * Math.sin(phi);
        let z = radius * Math.cos(phi);
        
        elements.push({el, x, y, z});
        tagContainer.appendChild(el);
    }

    function rotateSphere() {
        let cosX = Math.cos(angleX), sinX = Math.sin(angleX);
        let cosY = Math.cos(angleY), sinY = Math.sin(angleY);

        elements.forEach(item => {
            let x1 = item.x * cosY + item.z * sinY;
            let z1 = -item.x * sinY + item.z * cosY;
            
            let y1 = item.y * cosX - z1 * sinX;
            let z2 = item.y * sinX + z1 * cosX;
            
            item.x = x1;
            item.y = y1;
            item.z = z2;
            
            const focalLength = 300;
            const scale = focalLength / (focalLength - item.z);
            const alpha = (item.z + radius) / (2 * radius);
            
            item.el.style.transform = `translate(-50%, -50%) translate3d(${item.x * scale}px, ${item.y * scale}px, 0) scale(${scale})`;
            item.el.style.opacity = 0.2 + (alpha * 0.8);
            item.el.style.zIndex = Math.floor(scale * 100);
        });
        
        requestAnimationFrame(rotateSphere);
    }

    requestAnimationFrame(rotateSphere);

    tagContainer.addEventListener('mousemove', (e) => {
        let rect = tagContainer.getBoundingClientRect();
        let cx = rect.left + rect.width / 2;
        let cy = rect.top + rect.height / 2;
        
        angleY = (e.clientX - cx) * 0.0001;
        angleX = (e.clientY - cy) * 0.0001;
    });

    tagContainer.addEventListener('mouseleave', () => {
        angleX = 0.005;
        angleY = 0.005;
    });
}

// Dynamic Gallery Pagination Logic
const galleryGrid = document.getElementById('galleryGrid');
const galleryPagination = document.getElementById('galleryPagination');

// List of 67 images inside the full/ directory
const galleryFiles = [
    "IMG-20231029-WA0006.jpg", "IMG-20240624-WA0349.jpg", "IMG-20240927-WA0090.jpg",
    "IMG-20241024-WA0255.jpg", "IMG-20241028-WA0069.jpg", "IMG-20241125-WA0006.jpg",
    "IMG-20250101-WA0128.jpg", "IMG-20250107-WA0130.jpg", "IMG-20250109-WA0027.jpg",
    "IMG-20250624-WA0018.jpg", "IMG-20250624-WA0067.jpg", "IMG-20251020-WA0340.jpg",
    "IMG-20260318-WA0207.jpg", "IMG-20260318-WA0254.jpg", "IMG-20260318-WA0286.jpg",
    "IMG-20260331-WA0038.jpg", "IMG-20260405-WA0450.jpg", "IMG-20260405-WA0547.jpg",
    "MAR_0556.JPG", "MAR_0953.JPG", "WhatsApp Image 2026-05-16 at 18.00.09.jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.10 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.10 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.10.jpeg", "WhatsApp Image 2026-05-16 at 18.00.11 (1).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.11 (2).jpeg", "WhatsApp Image 2026-05-16 at 18.00.11.jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.12 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.12 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.12 (3).jpeg", "WhatsApp Image 2026-05-16 at 18.00.12.jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.13 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.13 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.13.jpeg", "WhatsApp Image 2026-05-16 at 18.00.14 (1).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.14.jpeg", "WhatsApp Image 2026-05-16 at 18.00.15 (1).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.15 (2).jpeg", "WhatsApp Image 2026-05-16 at 18.00.15 (3).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.16 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.16 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.16.jpeg", "WhatsApp Image 2026-05-16 at 18.00.17 (1).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.17 (2).jpeg", "WhatsApp Image 2026-05-16 at 18.00.17 (3).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.17.jpeg", "WhatsApp Image 2026-05-16 at 18.00.18 (1).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.18 (2).jpeg", "WhatsApp Image 2026-05-16 at 18.00.18.jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.19 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.19 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.19 (3).jpeg", "WhatsApp Image 2026-05-16 at 18.00.19.jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.20 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.20 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.21 (1).jpeg", "WhatsApp Image 2026-05-16 at 18.00.21 (2).jpeg",
    "WhatsApp Image 2026-05-16 at 18.00.21.jpeg", "WhatsApp Image 2026-05-16 at 18.00.22 (1).jpeg",
    "_RAL0426.JPG", "_RAL0431.JPG", "motion_photo_4317206047127344008.jpg",
    "motion_photo_4625426127696894034.jpg", "motion_photo_486975428165838570.jpg",
    "motion_photo_5058551423778075451.jpg", "motion_photo_5970497016489660474.jpg",
    "motion_photo_6265328404656521123.jpg"
];

const itemsPerPageDynamic = 9; // Display 9 photos per page
let currentGalleryPage = 1;
const totalGalleryPages = Math.ceil(galleryFiles.length / itemsPerPageDynamic);

function renderGallery() {
    galleryGrid.innerHTML = '';
    const startIdx = (currentGalleryPage - 1) * itemsPerPageDynamic;
    const endIdx = startIdx + itemsPerPageDynamic;
    
    for(let i = startIdx; i < endIdx && i < galleryFiles.length; i++) {
        let div = document.createElement('div');
        div.className = 'gallery-item';
        div.style.backgroundImage = `url('full/${galleryFiles[i]}')`;
        galleryGrid.appendChild(div);
    }
}

function renderPagination() {
    galleryPagination.innerHTML = '';
    
    let prevBtn = document.createElement('span');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '&lt;';
    prevBtn.onclick = () => { if(currentGalleryPage > 1) { currentGalleryPage--; updateAll(); } };
    galleryPagination.appendChild(prevBtn);
    
    for(let i = 1; i <= totalGalleryPages; i++) {
        let pageBtn = document.createElement('span');
        pageBtn.className = 'page-btn';
        if(i === currentGalleryPage) pageBtn.classList.add('active');
        pageBtn.innerText = i;
        pageBtn.onclick = () => { currentGalleryPage = i; updateAll(); };
        galleryPagination.appendChild(pageBtn);
    }

    let nextBtn = document.createElement('span');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '&gt;';
    nextBtn.onclick = () => { if(currentGalleryPage < totalGalleryPages) { currentGalleryPage++; updateAll(); } };
    galleryPagination.appendChild(nextBtn);
}

function updateAll() {
    renderGallery();
    renderPagination();
}

if(galleryGrid && galleryPagination) {
    updateAll();
}

// --- Music Player Logic ---
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');
const musicIcon = musicToggle.querySelector('i');

let isPlaying = false;

// Attempt to play on first user interaction because browsers block unmuted autoplay
document.body.addEventListener('click', () => {
    if (!isPlaying) {
        bgm.play().then(() => {
            isPlaying = true;
            musicIcon.classList.remove('fa-music', 'fa-volume-mute');
            musicIcon.classList.add('fa-volume-up');
        }).catch(err => console.log("Autoplay blocked until user interaction:", err));
    }
}, { once: true });

musicToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevent the body click listener from immediately re-triggering
    if (bgm.paused) {
        bgm.play();
        musicIcon.classList.remove('fa-volume-mute', 'fa-music');
        musicIcon.classList.add('fa-volume-up');
        isPlaying = true;
    } else {
        bgm.pause();
        musicIcon.classList.remove('fa-volume-up', 'fa-music');
        musicIcon.classList.add('fa-volume-mute');
        isPlaying = false;
    }
});
