/* =========================================
   🎂 BIRTHDAY SETTINGS
   عدّل الاسم فقط
========================================= */

const birthdayPerson = {

    // اسم الشخص
    name: "Lolo"

};


/* =========================================
   ELEMENTS
========================================= */

const intro =
    document.getElementById("intro");

const surpriseBtn =
    document.getElementById("surpriseBtn");

const transition =
    document.getElementById("transition");

const birthdayPage =
    document.getElementById("birthdayPage");

const music =
    document.getElementById("birthdayMusic");

const musicBtn =
    document.getElementById("musicBtn");

const cakeName =
    document.getElementById("cakeName");


/* =========================================
   LOAD NAME
   الصورة موجودة في HTML
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        // Put name on cake
        cakeName.textContent =
            birthdayPerson.name;

    }
);


/* =========================================
   SURPRISE BUTTON
========================================= */

surpriseBtn.addEventListener(
    "click",
    openSurprise
);


function openSurprise() {

    // Prevent double click
    surpriseBtn.disabled = true;

    surpriseBtn.innerHTML =
        "🎉 HAPPY BIRTHDAY! 🎉";


    /* =================================
       1. FLASH — IMMEDIATELY
    ================================= */

    const flash =
        document.createElement("div");

    flash.className =
        "birthday-flash";

    document.body.appendChild(
        flash
    );


    setTimeout(() => {

        flash.remove();

    }, 700);


    /* =================================
       2. FIREWORKS — IMMEDIATELY
    ================================= */

    createFireworks(30);


    /* =================================
       3. CONFETTI — IMMEDIATELY
    ================================= */

    createConfetti(300);


    /* =================================
       4. HEARTS + SPARKLES
    ================================= */

    createHearts(50);

    createSparkles();


    /* =================================
       5. MUSIC
    ================================= */

    music.volume = 0.45;

    music.currentTime = 0;

    music.play().catch(() => {

        console.log(
            "Music autoplay was blocked."
        );

    });


    /* =================================
       6. INTRO DISAPPEARS
    ================================= */

    setTimeout(() => {

        intro.classList.add("hide");

    }, 400);


    /* =================================
       7. BIRTHDAY PAGE
    ================================= */

    setTimeout(() => {

        birthdayPage.classList.add(
            "show"
        );

        // Safety check
        if (transition) {

            transition.classList.remove(
                "active"
            );

        }

    }, 600);


    /* =================================
       8. EXTRA FIREWORK BURST
    ================================= */

    setTimeout(() => {

        createFireworks(20);

        createConfetti(150);

    }, 1000);


    /* =================================
       9. SECOND CELEBRATION
    ================================= */

    setTimeout(() => {

        createFireworks(15);

        createHearts(30);

    }, 2500);

}


/* =========================================
   CONFETTI
========================================= */

function createConfetti(amount) {

    const colors = [

        "#ff3d9a",
        "#ffd83d",
        "#4dd8ff",
        "#9c5cff",
        "#ffffff",
        "#63ff8c"

    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.className =
            "confetti";


        piece.style.left =
            Math.random() *
            100 +
            "vw";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.animationDuration =
            (
                Math.random() * 3 + 2
            ) + "s";


        piece.style.animationDelay =
            (
                Math.random() * 1.5
            ) + "s";


        piece.style.transform =
            `rotate(
                ${Math.random() * 360}deg
            )`;


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 7000);

    }

}


/* =========================================
   HEARTS
========================================= */

function createHearts(amount) {

    const hearts = [

        "💖",
        "💕",
        "💗",
        "💝",
        "❤️",
        "✨"

    ];


    for (
        let i = 0;
        i < amount;
        i++
    ) {

        setTimeout(() => {

            const heart =
                document.createElement(
                    "div"
                );


            heart.className =
                "heart";


            heart.textContent =
                hearts[
                    Math.floor(
                        Math.random() *
                        hearts.length
                    )
                ];


            heart.style.left =
                Math.random() *
                100 +
                "vw";


            heart.style.animationDuration =
                (
                    Math.random() * 3 + 3
                ) + "s";


            document.body.appendChild(
                heart
            );


            setTimeout(() => {

                heart.remove();

            }, 6000);

        }, i * 80);

    }

}


/* =========================================
   FIREWORKS
========================================= */

function createFireworks(amount) {

    for (
        let i = 0;
        i < amount;
        i++
    ) {

        setTimeout(() => {

            const firework =
                document.createElement(
                    "div"
                );


            firework.className =
                "firework";


            firework.style.left =
                (
                    Math.random() * 90 + 5
                ) + "vw";


            firework.style.top =
                (
                    Math.random() * 55 + 5
                ) + "vh";


            document.body.appendChild(
                firework
            );


            setTimeout(() => {

                firework.remove();

            }, 1300);

        }, i * 150);

    }

}


/* =========================================
   SPARKLES
========================================= */

function createSparkles() {

    for (
        let i = 0;
        i < 50;
        i++
    ) {

        setTimeout(() => {

            const sparkle =
                document.createElement(
                    "div"
                );


            sparkle.textContent =
                "✨";


            sparkle.style.position =
                "fixed";


            sparkle.style.left =
                Math.random() *
                100 +
                "vw";


            sparkle.style.top =
                Math.random() *
                100 +
                "vh";


            sparkle.style.fontSize =
                (
                    Math.random() * 20 + 10
                ) + "px";


            sparkle.style.zIndex =
                "3001";


            sparkle.style.pointerEvents =
                "none";


            sparkle.style.animation =
                "heartUp 4s linear";


            document.body.appendChild(
                sparkle
            );


            setTimeout(() => {

                sparkle.remove();

            }, 4000);

        }, i * 80);

    }

}


/* =========================================
   MUSIC BUTTON
========================================= */

musicBtn.addEventListener(
    "click",
    () => {

        if (music.paused) {

            music.play().catch(() => {});

            musicBtn.textContent =
                "🔊";

        } else {

            music.pause();

            musicBtn.textContent =
                "🔇";

        }

    }
);


/* =========================================
   RANDOM CONFETTI
========================================= */

setInterval(() => {

    if (
        birthdayPage.classList.contains(
            "show"
        )
    ) {

        createConfetti(12);

    }

}, 5000);


/* =========================================
   RANDOM HEARTS
========================================= */

setInterval(() => {

    if (
        birthdayPage.classList.contains(
            "show"
        )
    ) {

        createHearts(3);

    }

}, 2500);