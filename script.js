// Teacher data
const teachers = [
    {
        id: 1,
        name: "María González",
        avatar: "/female-teacher-professional.jpg",
        rating: 4.9,
        reviews: 127,
        subjects: ["Matemáticas", "Física"],
        level: "Universidad",
        price: 35,
        experience: "8 años"
    },
    {
        id: 2,
        name: "Carlos Rodríguez",
        avatar: "/male-teacher-professional.jpg",
        rating: 4.8,
        reviews: 98,
        subjects: ["Inglés", "Francés"],
        level: "Todos los niveles",
        price: 25,
        experience: "6 años"
    },
    {
        id: 3,
        name: "Ana Martínez",
        avatar: "/female-teacher-young.jpg",
        rating: 5.0,
        reviews: 156,
        subjects: ["Química", "Biología"],
        level: "Preparatoria",
        price: 30,
        experience: "10 años"
    },
    {
        id: 4,
        name: "Luis Hernández",
        avatar: "/male-teacher-glasses.jpg",
        rating: 4.7,
        reviews: 82,
        subjects: ["Programación"],
        level: "Universidad",
        price: 45,
        experience: "5 años"
    },
    {
        id: 5,
        name: "Carmen López",
        avatar: "/female-teacher-senior.jpg",
        rating: 4.9,
        reviews: 203,
        subjects: ["Historia", "Literatura"],
        level: "Secundaria",
        price: 22,
        experience: "15 años"
    },
    {
        id: 6,
        name: "Roberto Sánchez",
        avatar: "/male-teacher-casual.jpg",
        rating: 4.8,
        reviews: 145,
        subjects: ["Matemáticas"],
        level: "Preparatoria",
        price: 28,
        experience: "7 años"
    },
    {
        id: 7,
        name: "Patricia Ramírez",
        avatar: "/female-teacher-smile.jpg",
        rating: 5.0,
        reviews: 178,
        subjects: ["Inglés"],
        level: "Primaria",
        price: 20,
        experience: "9 años"
    },
    {
        id: 8,
        name: "Diego Torres",
        avatar: "/male-teacher-beard.jpg",
        rating: 4.6,
        reviews: 67,
        subjects: ["Física", "Química"],
        level: "Universidad",
        price: 40,
        experience: "4 años"
    },
    {
        id: 9,
        name: "Laura Fernández",
        avatar: "/female-teacher-modern.jpg",
        rating: 4.9,
        reviews: 134,
        subjects: ["Biología"],
        level: "Secundaria",
        price: 26,
        experience: "8 años"
    }
];

// State
let filteredTeachers = [...teachers];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const subjectFilter = document.getElementById('subjectFilter');
const levelFilter = document.getElementById('levelFilter');
const priceFilter = document.getElementById('priceFilter');
const teachersGrid = document.getElementById('teachersGrid');
const noResults = document.getElementById('noResults');
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Render teachers
function renderTeachers(teachersToRender) {
    teachersGrid.innerHTML = '';
    
    if (teachersToRender.length === 0) {
        noResults.style.display = 'block';
        return;
    }
    
    noResults.style.display = 'none';
    
    teachersToRender.forEach(teacher => {
        const card = document.createElement('div');
        card.className = 'teacher-card';
        
        card.innerHTML = `
            <div class="teacher-header">
                <img src="${teacher.avatar}" alt="${teacher.name}" class="teacher-avatar">
                <div class="teacher-info">
                    <h3>${teacher.name}</h3>
                    <div class="teacher-rating">
                        <span>⭐ ${teacher.rating}</span>
                        <span>(${teacher.reviews} reseñas)</span>
                    </div>
                </div>
            </div>
            
            <div class="subjects">
                ${teacher.subjects.map(subject => `<span class="subject-tag">${subject}</span>`).join('')}
            </div>
            
            <div class="teacher-details">
                <div class="detail-item">
                    <span class="detail-label">Nivel:</span>
                    <span class="detail-value">${teacher.level}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Experiencia:</span>
                    <span class="detail-value">${teacher.experience}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Precio:</span>
                    <span class="detail-value price">$${teacher.price}/hora</span>
                </div>
            </div>
            
            <button class="contact-btn">Contactar Profesor</button>
        `;
        
        teachersGrid.appendChild(card);
    });
}

// Filter teachers
function filterTeachers() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedSubject = subjectFilter.value.toLowerCase();
    const selectedLevel = levelFilter.value.toLowerCase();
    const selectedPrice = priceFilter.value;
    
    filteredTeachers = teachers.filter(teacher => {
        // Search filter
        const matchesSearch = teacher.name.toLowerCase().includes(searchTerm) ||
            teacher.subjects.some(subject => subject.toLowerCase().includes(searchTerm));
        
        // Subject filter
        const matchesSubject = !selectedSubject || 
            teacher.subjects.some(subject => subject.toLowerCase() === selectedSubject);
        
        // Level filter
        const matchesLevel = !selectedLevel || 
            teacher.level.toLowerCase().includes(selectedLevel) ||
            teacher.level.toLowerCase() === 'todos los niveles';
        
        // Price filter
        let matchesPrice = true;
        if (selectedPrice) {
            const [min, max] = selectedPrice.split('-').map(Number);
            if (max) {
                matchesPrice = teacher.price >= min && teacher.price <= max;
            } else {
                matchesPrice = teacher.price >= min;
            }
        }
        
        return matchesSearch && matchesSubject && matchesLevel && matchesPrice;
    });
    
    renderTeachers(filteredTeachers);
}

// Event listeners
searchInput.addEventListener('input', filterTeachers);
subjectFilter.addEventListener('change', filterTeachers);
levelFilter.addEventListener('change', filterTeachers);
priceFilter.addEventListener('change', filterTeachers);

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth scroll for navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
            navLinks.classList.remove('active');
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        }
    });
});

// Contact form submission
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
    e.target.reset();
});

// Contact buttons
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('contact-btn')) {
        alert('En una versión completa, aquí se abriría un modal o formulario de contacto para conectar con el profesor.');
    }
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Initial render
renderTeachers(teachers);

// Header scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});
