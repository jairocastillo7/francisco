// Esperamos a que cargue el DOM
document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('saludoBtn');
    const mensaje = document.getElementById('mensajeExtra');

    // Lista de frases dinámicas al hacer clic
    const frases = [
        "¡Excelente elección! La programación es poder. ⚡",
        "¡Estás creando algo genial hoy! 💻",
        "¡Hola de nuevo, código limpio y eficiente! ✨",
        "¡A romperla en este proyecto! 🚀"
    ];

    let contadorClicks = 0;

    boton.addEventListener('click', () => {
        // Selecciona una frase de forma cíclica
        const fraseActual = frases[contadorClicks % frases.length];
        
        mensaje.textContent = fraseActual;
        mensaje.classList.add('show');

        // Efecto visual sutil en el botón
        boton.style.transform = 'scale(0.95)';
        setTimeout(() => {
            boton.style.transform = 'scale(1)';
        }, 150);

        contadorClicks++;
    });
});