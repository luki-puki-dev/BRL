// Navbar behavior on scroll
let lastScrollTop = 0;
const navbar = document.getElementById('mainNavbar');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Intersection Observer for portfolio items
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (portfolioItems.length > 0) {
    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2
    });

    portfolioItems.forEach(item => {
        portfolioObserver.observe(item);
    });
}

// Service cards animation on scroll
const serviceCards = document.querySelectorAll('.service-card');

if (serviceCards.length > 0) {
    const serviceObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    serviceCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        serviceObserver.observe(card);
    });
}

// Contact cards animation
const contactCards = document.querySelectorAll('.contact-card');

if (contactCards.length > 0) {
    const contactObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            }
        });
    }, {
        threshold: 0.1
    });

    contactCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.9)';
        card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        contactObserver.observe(card);
    });
}

// Add electric pulse effect to logo on hover
const logo = document.querySelector('.logo-img');

if (logo) {
    logo.addEventListener('mouseenter', function() {
        this.style.filter = 'drop-shadow(0 0 10px rgba(45, 212, 164, 0.8))';
    });

    logo.addEventListener('mouseleave', function() {
        this.style.filter = 'none';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Add initial animation to home section
    const homeHeading = document.querySelector('.home-section h1');
    const homeSubtext = document.querySelector('.home-section .lead');
    
    if (homeHeading && homeSubtext) {
        homeHeading.style.opacity = '0';
        homeSubtext.style.opacity = '0';
        
        setTimeout(() => {
            homeHeading.style.transition = 'all 1s ease';
            homeHeading.style.opacity = '1';
        }, 200);
        
        setTimeout(() => {
            homeSubtext.style.transition = 'all 1s ease';
            homeSubtext.style.opacity = '1';
        }, 500);
    }
});


// Testimonial cards animation on scroll (de pe index.html)
const testimonialCards = document.querySelectorAll('.testimonial-card');

if (testimonialCards.length > 0) {
    const testimonialObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    testimonialCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        testimonialObserver.observe(card);
    });
}

// ==============================================
// MODIFICAT: Formular Recenzie (acum cu Web3Forms)
// ==============================================
const recenzieForm = document.getElementById('recenzieForm');
const recenzieModalElement = document.getElementById('recenzieModal');

if (recenzieForm && recenzieModalElement) {
    
    // Obține instanța modalului
    const recenzieModal = new bootstrap.Modal(recenzieModalElement);

    // Facem funcția "async" pentru a putea folosi "await"
    recenzieForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        // Preluare date
        const nume = document.getElementById('recenzieNume').value;
        const email = document.getElementById('recenzieEmail').value;
        const stele = document.getElementById('recenzieStele').value;
        const mesaj = document.getElementById('recenzieMesaj').value;
        
        // Validare
        if (!email || !nume || !stele || !mesaj) {
            alert('Te rugăm să completezi toate câmpurile.');
            return;
        }

        // Creare FormData
        const formData = new FormData();
        formData.append("access_key", "251f43db-e94f-43f2-bcaf-2c578426332b");
        formData.append("name", nume);
        formData.append("email", email);
        
        // Combinăm stelele și mesajul într-un singur câmp
        const fullMessage = `
            Stele Acordate: ${stele} / 10
            -------------------------------
            Mesaj:
            ${mesaj}
        `;
        formData.append("message", fullMessage);
        
        // Adăugăm un subiect pentru email-ul pe care îl vei primi
        formData.append("subject", `Recenzie Nouă Website BRL de la ${nume}`);
        formData.append("from_name", "Notificare Website BRL");

        try {
            // Trimite datele
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                // Succes
                recenzieModal.hide();
                alert('Mulțumim pentru recenzie!');
                recenzieForm.reset();
            } else {
                // Eroare de la Web3Forms
                console.error("Eroare la trimiterea formularului:", data);
                alert('A apărut o eroare la trimitere. Te rugăm să încerci din nou.');
            }
        } catch (error) {
            // Eroare de rețea sau altă eroare
            console.error("Eroare de rețea:", error);
            alert('A apărut o eroare de rețea. Verifică conexiunea și încearcă din nou.');
        }
    });
}