/* =====================================================
   DYNAMIC BACKGROUND
   ===================================================== */

const mobile =
    window.innerWidth <= 600;


const particleCount =
    mobile ? 18 : 32;


const symbols = [
    "♡",
    "✦",
    "✧",
    "·"
];


const particleContainer =
    document.querySelector(
        ".particles"
    );


/* =====================================================
   PARTICLE
   ===================================================== */

function createParticle() {

    if (!particleContainer) {
        return;
    }


    const particle =
        document.createElement(
            "span"
        );


    particle.textContent =
        symbols[
            Math.floor(
                Math.random() *
                symbols.length
            )
        ];


    particle.style.position =
        "absolute";


    particle.style.left =
        `${Math.random() * 100}%`;


    particle.style.top =
        `${Math.random() * 100}%`;


    particle.style.fontSize =
        `${Math.random() * 8 + 6}px`;


    particle.style.color =
        Math.random() > .5
            ? "rgba(255,143,196,.5)"
            : "rgba(169,140,255,.5)";


    particle.style.pointerEvents =
        "none";


    particleContainer.appendChild(
        particle
    );


    const x =
        Math.random() * 70 - 35;


    const y =
        Math.random() * 70 - 35;


    const duration =
        Math.random() * 5000 + 6000;


    particle.animate(

        [

            {
                transform:
                    "translate(0,0)",

                opacity: 0
            },

            {
                transform:
                    `translate(
                        ${x}px,
                        ${y}px
                    )`,

                opacity: .45
            },

            {
                transform:
                    `translate(
                        ${x * 1.5}px,
                        ${y * 1.5}px
                    )`,

                opacity: 0
            }

        ],

        {

            duration,

            easing:
                "ease-in-out"

        }

    ).finished.then(
        () => {

            particle.remove();

            createParticle();

        }
    ).catch(
        () => particle.remove()
    );

}


/* =====================================================
   FLOATING HEART
   ===================================================== */

function createFloatingHeart() {

    const heart =
        document.createElement(
            "span"
        );


    heart.textContent =
        Math.random() > .5
            ? "♡"
            : "✦";


    heart.style.position =
        "fixed";


    heart.style.left =
        `${Math.random() * 100}%`;


    heart.style.bottom =
        "-25px";


    heart.style.fontSize =
        `${Math.random() * 10 + 10}px`;


    heart.style.color =
        "rgba(255,143,196,.25)";


    heart.style.pointerEvents =
        "none";


    heart.style.zIndex =
        "1";


    document.body.appendChild(
        heart
    );


    const drift =
        Math.random() * 70 - 35;


    heart.animate(

        [

            {
                transform:
                    "translateY(0)",

                opacity: 0
            },

            {
                transform:
                    `translate(
                        ${drift}px,
                        -110vh
                    )`,

                opacity: 1
            }

        ],

        {

            duration:
                Math.random() * 4000 + 6500,

            easing:
                "linear"

        }

    ).finished.then(
        () => heart.remove()
    ).catch(
        () => heart.remove()
    );

}


/* =====================================================
   INITIALIZE
   ===================================================== */

for (
    let i = 0;
    i < particleCount;
    i++
) {

    createParticle();

}


setInterval(
    createFloatingHeart,
    mobile ? 2200 : 1500
);