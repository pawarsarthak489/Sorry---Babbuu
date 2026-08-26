/* =====================================================
   MAIN SCRIPT
   ===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        setupViewport();

        setupMusic();

        setupMobile();

        console.log(
            "♡ Sorry website ready."
        );

    }
);


/* =====================================================
   MOBILE VIEWPORT
   ===================================================== */

function setupViewport() {

    function updateHeight() {

        const height =
            window.visualViewport
                ? window.visualViewport.height
                : window.innerHeight;


        document.documentElement.style
            .setProperty(
                "--real-vh",
                `${height}px`
            );

    }


    updateHeight();


    window.addEventListener(
        "resize",
        updateHeight
    );


    if (window.visualViewport) {

        window.visualViewport.addEventListener(
            "resize",
            updateHeight
        );

    }

}


/* =====================================================
   MUSIC
   ===================================================== */

function setupMusic() {

    const music =
        document.getElementById(
            "backgroundMusic"
        );


    if (!music) {
        return;
    }


    music.addEventListener(
        "play",
        () => {

            document
                .querySelector(
                    ".music-icon"
                )
                ?.classList.add(
                    "playing"
                );

        }
    );


    music.addEventListener(
        "pause",
        () => {

            document
                .querySelector(
                    ".music-icon"
                )
                ?.classList.remove(
                    "playing"
                );

        }
    );

}


/* =====================================================
   MOBILE OPTIMIZATION
   ===================================================== */

function setupMobile() {

    if (
        window.innerWidth <= 600
    ) {

        document.body.classList.add(
            "mobile"
        );

    }

}


/* =====================================================
   PREVENT IMAGE DRAG
   ===================================================== */

document.addEventListener(
    "dragstart",
    event => {

        if (
            event.target.tagName === "IMG"
        ) {

            event.preventDefault();

        }

    }
);


/* =====================================================
   PREVENT DOUBLE TAP BUTTON ZOOM
   ===================================================== */

document.addEventListener(
    "dblclick",
    event => {

        if (
            event.target.closest(
                ".primary-btn"
            )
        ) {

            event.preventDefault();

        }

    }
);