document.addEventListener("DOMContentLoaded", () => {
    console.log("Baby Shower Iliari Itzel");

    // ==========================================
    // 1. MANEJO DEL REPRODUCTOR DE MÚSICA
    // ==========================================
    const music = document.querySelector("#music");
    const play = document.querySelector("#playMusic");

    // Validación crítica para evitar el error "Cannot read properties of null"
    if (music && play) {
        play.addEventListener("click", () => {
            if (music.paused) {
                music.play().catch(error => {
                    console.error("El navegador bloqueó la reproducción automática:", error);
                });
                play.innerHTML = "⏸️";
            } else {
                music.pause();
                play.innerHTML = "🎵";
            }
        });
    } else {
        console.warn("No se encontró el elemento #music o #playMusic en el HTML.");
    }

    // ==========================================
    // 2. BOTÓN DE CONFIRMACIÓN DE WHATSAPP
    // ==========================================
    const whatsappButton = document.querySelector("#confirmar");
    if (whatsappButton) {
        whatsappButton.addEventListener("click", () => {
            window.open(
                "https://wa.me/593995401162?text=Hola,%20confirmo%20mi%20asistencia%20al%20Baby%20Shower%20de%20Iliari%20Itzel",
                "_blank"
            );
        });
    }

    // ==========================================
    // 3. ANIMACIONES GSAP (Ejecutar al cargar el DOM)
    // ==========================================
    if (typeof gsap !== "undefined") {
        gsap.from(".hero h1", {
            opacity: 0,
            y: 80,
            duration: 1.5
        });

        gsap.from(".hero p", {
            opacity: 0,
            y: 40,
            delay: 0.4,
            duration: 1.2
        });
    } else {
        console.warn("GSAP no está cargado. Asegúrate de incluir su script en el HTML.");
    }
});

// ==========================================
// 4. MANEJO DEL CONTADOR DE TIEMPO (COUNTDOWN)
// ==========================================
const eventDate = new Date("2026-09-26T11:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    const countdownContainer = document.querySelector("#countdown");

    if (distance <= 0) {
        if (countdownContainer) {
            countdownContainer.innerHTML = "<h2>Gracias por acompañarnos ❤️</h2>";
        }
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Validaciones para que no falle si el contador no está en la página actual
    const dEl = document.querySelector("#days");
    const hEl = document.querySelector("#hours");
    const mEl = document.querySelector("#minutes");
    const sEl = document.querySelector("#seconds");

    if (dEl) dEl.textContent = days;
    if (hEl) hEl.textContent = hours;
    if (mEl) mEl.textContent = minutes;
    if (sEl) sEl.textContent = seconds;
}

// Ejecutar inmediatamente y luego cada segundo
updateCountdown();
setInterval(updateCountdown, 1000);

// ==========================================
// 5. RUTAS DE IMÁGENES EN FORMATO .WEBP
// ==========================================
const gallery = [
    "assets/img/gallery/1.webp",
    "assets/img/gallery/2.webp",
    "assets/img/gallery/3.webp"
];

const memories = [
    "assets/img/gallery/1.webp",
    "assets/img/gallery/2.webp"
];

// ==========================================
// 6. CONTROLADOR DE CARGA (LOADER)
// ==========================================
window.onload = () => {
    const loader = document.querySelector(".loader");
    if (loader) {
        loader.classList.add("hide");
    }
};
