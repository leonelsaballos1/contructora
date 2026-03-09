const translations = {
    en: {
        // Navigation
        "nav-home": "Home",
        "nav-about": "About",
        "nav-services": "Services",
        "nav-projects": "Projects",
        "nav-contact": "Contact",
        "site-logo": "Ortega Construction",
        // Hero Section
        "hero-h1": "Modern Construction & Design",
        "hero-p": "More than 20 years building quality homes and projects.",
        "hero-btn": "Contact Us",
        // About Section
        "about-h2": "About Us",
        "about-p": "Ortega Construction specializes in residential and commercial construction with modern architecture and high standards.",
        "about-exp": "Years Experience",
        "about-service": "Full Service",
        "about-advice": "Personal Advice",
        // Services Section
        "services-h2": "Our Services",
        "service-house": "House Construction",
        "service-remodeling": "Remodeling",
        "service-commercial": "Commercial Projects",
        // Projects Section
        "projects-h2": "Projects",
        // Contact Section
        "contact-tag": "CONTACT",
        "contact-h2": "Tell us about your project",
        "whatsapp-card-h3": "Prefer to write us directly?",
        "whatsapp-card-p": "Open the WhatsApp chat and let's talk right now.",
        "whatsapp-btn": "Open chat now →",
        "whatsapp-li1": "✔ Personalized attention",
        "whatsapp-li2": "✔ Reply within the day",
        "whatsapp-li3": "✔ Free advice",
        "whatsapp-note": "You can also complete the form and we will reply via WhatsApp with the details.",
        "form-name-placeholder": "Name",
        "form-lastname-placeholder": "Last Name",
        "form-email-placeholder": "Email (optional)",
        "form-location-placeholder": "Where do you plan to build?",
        "form-message-placeholder": "Tell us how we can help you:",
        "form-footer-p": "By sending, WhatsApp will open with your pre-filled query.",
        "form-submit-btn": "SEND VIA WHATSAPP →",
        // Footer
        "footer-p": "© 2026 Ortega Construction"
    },
    es: {
        // Navigation
        "nav-home": "Inicio",
        "nav-about": "Nosotros",
        "nav-services": "Servicios",
        "nav-projects": "Proyectos",
        "nav-contact": "Contacto",
        // Hero Section
        "hero-h1": "Construcción y Diseño Moderno",
        "hero-p": "Más de 20 años construyendo viviendas y proyectos de calidad.",
        "hero-btn": "Contáctanos",
        // About Section
        "about-h2": "Sobre Nosotros",
        "about-p": "Ortega Construction se especializa en construcción residencial y comercial con arquitectura moderna y altos estándares.",
        "about-exp": "Años de experiencia",
        "about-service": "Servicio completo",
        "about-advice": "Asesoría personalizada",
        // Services Section
        "services-h2": "Nuestros Servicios",
        "service-house": "Construcción de casas",
        "service-remodeling": "Remodelaciones",
        "service-commercial": "Proyectos comerciales",
        // Projects Section
        "projects-h2": "Proyectos",
        // Contact Section
        "contact-tag": "CONTACTO",
        "contact-h2": "Contanos tu proyecto",
        "whatsapp-card-h3": "¿Preferís escribirnos directo?",
        "whatsapp-card-p": "Abrí el chat de WhatsApp y charlamos ahora mismo.",
        "whatsapp-btn": "Abrir chat ahora →",
        "whatsapp-li1": "✔ Atención personalizada",
        "whatsapp-li2": "✔ Respuesta en el día",
        "whatsapp-li3": "✔ Asesoramiento sin cargo",
        "whatsapp-note": "También podés completar el formulario y te respondemos por WhatsApp con los detalles.",
        "form-name-placeholder": "Nombre",
        "form-lastname-placeholder": "Apellido",
        "form-email-placeholder": "Email (opcional)",
        "form-location-placeholder": "¿Dónde pensás construir?",
        "form-message-placeholder": "Contanos cómo podemos ayudarte:",
        "form-footer-p": "Al enviar se abrirá WhatsApp con tu consulta precompletada.",
        "form-submit-btn": "ENVIAR POR WHATSAPP →",
        // Footer
        "footer-p": "© 2026 Ortega Construction"
    }
};

function changeLang(lang) {
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Handle placeholder attributes
    document.getElementById("name").placeholder = translations[lang]["form-name-placeholder"];
    document.getElementById("location").placeholder = translations[lang]["form-location-placeholder"];
    document.getElementById("message").placeholder = translations[lang]["form-message-placeholder"];
    document.getElementById("lastname").placeholder = translations[lang]["form-lastname-placeholder"];
    document.getElementById("email").placeholder = translations[lang]["form-email-placeholder"];

    document.getElementById("btn-en").classList.remove("active");
    document.getElementById("btn-es").classList.remove("active");
    document.getElementById("btn-" + lang).classList.add("active");

    // Update html lang attribute
    document.documentElement.lang = lang;

    // Save language preference
    localStorage.setItem("lang", lang);
}

// Initialize language on page load
document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("lang") || "en";
    changeLang(savedLang);
});

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let location = document.getElementById("location").value;
    let message = document.getElementById("message").value;

    let text = `Hello my name is ${name}
Project location: ${location}
Project: ${message}`;

    let url = "https://wa.me/50582032522?text=" + encodeURIComponent(text);

    window.open(url);
});