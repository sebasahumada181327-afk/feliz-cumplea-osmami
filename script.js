const musica = document.getElementById("musica");
const boton = document.getElementById("entrar");

const inicio = document.querySelector(".inicio");
const recuerdos = document.querySelector(".recuerdos");

// NUEVO
const intro = document.getElementById("intro");
const texto = document.getElementById("textoIntro");

boton.addEventListener("click", () => {

    musica.play();

    // Oculta la bienvenida
    inicio.style.display = "none";

    // Muestra la pantalla negra
    intro.style.visibility = "visible";
    intro.style.opacity = "1";

    const mensajes = [
        "Antes de comenzar... ❤️",
        "Gracias por todos los momentos que me regalaste.",
        "Aunque hoy estemos lejos...",
        "Siempre estarás en mi corazón. ❤️"
    ];

    let i = 0;

    function siguienteMensaje() {

        if (i >= mensajes.length) {

            intro.style.opacity = "0";

            setTimeout(() => {

                intro.style.visibility = "hidden";

                recuerdos.style.display = "block";

                recuerdos.scrollIntoView({
                    behavior: "smooth"
                });

            }, 1000);

            return;
        }

        texto.style.opacity = "0";

        setTimeout(() => {

            texto.innerHTML = mensajes[i];

            texto.style.opacity = "1";

            i++;

            setTimeout(siguienteMensaje, 2500);

        }, 500);

    }

    siguienteMensaje();

});
const contenedorPetalos = document.getElementById("petalos");

for(let i = 0; i < 25; i++){

    const petalo = document.createElement("div");

    petalo.classList.add("petalo");

    petalo.style.left = Math.random()*100 + "%";

    petalo.style.animationDuration = (6 + Math.random()*6) + "s";

    petalo.style.animationDelay = Math.random()*5 + "s";

    petalo.style.opacity = Math.random();

    petalo.style.transform = `scale(${0.5 + Math.random()})`;

    contenedorPetalos.appendChild(petalo);

}