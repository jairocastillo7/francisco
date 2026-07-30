




document.addEventListener("DOMContentLoaded", () => {

    console.log("Baby Shower Iliari Itzel");

});


const eventDate = new Date("2026-09-26T11:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    if(distance <= 0){

        document.querySelector("#countdown").innerHTML =
        "<h2>Gracias por acompañarnos ❤️</h2>";

        return;

    }

    const days = Math.floor(distance / (1000*60*60*24));

    const hours = Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds = Math.floor((distance%(1000*60))/1000);

    document.querySelector("#days").textContent = days;
    document.querySelector("#hours").textContent = hours;
    document.querySelector("#minutes").textContent = minutes;
    document.querySelector("#seconds").textContent = seconds;

}

setInterval(updateCountdown,1000);

const whatsappButton = document.querySelector("#confirmar");

if(whatsappButton){

    whatsappButton.addEventListener("click",()=>{

        window.open(

"https://wa.me/593995401162?text=Hola,%20confirmo%20mi%20asistencia%20al%20Baby%20Shower%20de%20Iliari%20Itzel",

"_blank"

);

    });

}


const gallery = [

"assets/img/galeria/1.jpg",
"assets/img/galeria/2.jpg",
"assets/img/galeria/3.jpg"

];

const memories = [

"assets/img/memories/1.jpg",
"assets/img/memories/2.jpg"

];



window.onload = () => {
    // Oculta el cargador cuando la página está lista
    const loader = document.querySelector(".loader");
    if (loader) {
        loader.classList.add("hide");
    }
};

// Selección de elementos del DOM
const music = document.querySelector("#music");
const play = document.querySelector("#playMusic");

// Evento para controlar la reproducción
play.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        play.innerHTML = "⏸️"; // Cambiado a pausa para mejor experiencia visual
    } else {
        music.pause();
        play.innerHTML = "🎵"; // Cambiado a nota musical cuando está detenido
    }
});


gsap.from(".hero h1",{

opacity:0,

y:80,

duration:1.5

});

gsap.from(".hero p",{

opacity:0,

y:40,

delay:.4,

duration:1.2

});



