/* =====================================================
   SCREEN NAVIGATION
   ===================================================== */

const screens = {

    intro:
        document.getElementById("intro"),

    error:
        document.getElementById("error-screen"),

    meaning:
        document.getElementById("meaning-screen"),

    promise:
        document.getElementById("promise-screen"),

    meter:
        document.getElementById("meter-screen"),

    final:
        document.getElementById("final-screen"),

    surprise:
        document.getElementById("surprise-screen")

};


let currentScreen =
    screens.intro;


/* =====================================================
   CHANGE SCREEN
   ===================================================== */

function showScreen(nextScreen) {

    if (
        !nextScreen ||
        nextScreen === currentScreen
    ) {
        return;
    }


    currentScreen.classList.remove(
        "active"
    );


    setTimeout(() => {

        nextScreen.classList.add(
            "active"
        );

        currentScreen =
            nextScreen;

    }, 300);

}


/* =====================================================
   INTRO
   ===================================================== */

document
    .getElementById("openBtn")
    .addEventListener(
        "click",
        () => {

            showScreen(
                screens.error
            );

        }
    );


/* =====================================================
   ERROR
   ===================================================== */

document
    .getElementById("fixBtn")
    .addEventListener(
        "click",
        () => {

            showScreen(
                screens.meaning
            );

        }
    );


/* =====================================================
   MEANING
   ===================================================== */

document
    .getElementById("promiseBtn")
    .addEventListener(
        "click",
        () => {

            showScreen(
                screens.promise
            );

        }
    );


/* =====================================================
   PROMISE
   ===================================================== */

document
    .getElementById("sorryMeterBtn")
    .addEventListener(
        "click",
        () => {

            showScreen(
                screens.meter
            );

        }
    );


/* =====================================================
   SORRY METER
   ===================================================== */

let meterStarted = false;


document
    .getElementById("calculateBtn")
    .addEventListener(
        "click",
        startMeter
    );


function startMeter() {

    if (meterStarted) {
        return;
    }


    meterStarted = true;


    const fill =
        document.getElementById(
            "meterFill"
        );

    const number =
        document.getElementById(
            "meterNumber"
        );

    const message =
        document.getElementById(
            "meterMessage"
        );

    const button =
        document.getElementById(
            "calculateBtn"
        );


    let value = 0;


    const messages = [

        [15, "Okay... I'm starting to realise I messed up."],

        [35, "Yeah... definitely should've thought first."],

        [55, "No excuses. I could've handled it better."],

        [75, "Okay, this is getting serious now."],

        [90, "Almost there..."],

        [100, "Sorry level: genuinely high. ❤️"]

    ];


    const interval =
        setInterval(() => {

            value++;


            fill.style.width =
                `${value}%`;


            number.textContent =
                value;


            messages.forEach(
                ([limit, text]) => {

                    if (
                        value === limit
                    ) {

                        message.textContent =
                            text;

                    }

                }
            );


            if (
                value >= 100
            ) {

                clearInterval(
                    interval
                );


                button.textContent =
                    "One last thing →";


                button.onclick = () => {

                    showScreen(
                        screens.final
                    );

                };

            }

        }, 25);

}


/* =====================================================
   FINAL → SURPRISE
   ===================================================== */

document
    .getElementById("surpriseBtn")
    .addEventListener(
        "click",
        () => {

            showScreen(
                screens.surprise
            );

            createHeartExplosion();

        }
    );


/* =====================================================
   HEART EXPLOSION
   ===================================================== */

function createHeartExplosion() {

    const symbols = [
        "♡",
        "♥",
        "💗",
        "💖",
        "✦"
    ];


    const amount =
        window.innerWidth <= 600
            ? 22
            : 38;


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const heart =
            document.createElement(
                "span"
            );


        heart.textContent =
            symbols[
                Math.floor(
                    Math.random() *
                    symbols.length
                )
            ];


        heart.style.position =
            "fixed";

        heart.style.left =
            "50%";

        heart.style.top =
            "50%";

        heart.style.zIndex =
            "9999";

        heart.style.pointerEvents =
            "none";

        heart.style.fontSize =
            `${Math.random() * 12 + 14}px`;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            window.innerWidth <= 600
                ? Math.random() * 170 + 70
                : Math.random() * 280 + 100;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        heart.animate(

            [

                {
                    transform:
                        "translate(-50%, -50%) scale(.3)",

                    opacity: 0
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x / 2}px),
                            calc(-50% + ${y / 2}px)
                        )
                        scale(1)`,

                    opacity: 1
                },

                {
                    transform:
                        `translate(
                            calc(-50% + ${x}px),
                            calc(-50% + ${y}px)
                        )
                        scale(.7)`,

                    opacity: 0
                }

            ],

            {

                duration:
                    Math.random() * 800 + 1300,

                easing:
                    "cubic-bezier(.2,.8,.2,1)",

                fill:
                    "forwards"

            }

        );


        document.body.appendChild(
            heart
        );


        setTimeout(
            () => heart.remove(),
            2300
        );

    }

}