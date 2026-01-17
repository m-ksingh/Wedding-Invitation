/*********************************
 * HOME PAGE DATE COUNTDOWN
 *********************************/
const homePage = document.querySelector(".home-page");
const boom = document.querySelector(".boom-animation");
const countdownEl = document.querySelector(".countdown");

// Wedding date (09-03-2026)
const weddingDate = new Date("2026-03-09T00:00:00").getTime();

// Update date countdown every second
const dateTimer = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        countdownEl.innerHTML = "💍 It's Wedding Time!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    countdownEl.innerHTML = `
        <div>${days} <span>Days</span></div>
        <div>${hours} <span>Hours</span></div>
        <div>${minutes} <span>Min</span></div>
        <div>${seconds} <span>Sec</span></div>
    `;
}, 1000);


/*********************************
 * HOME PAGE DISPLAY TIME (5 sec)
 *********************************/
setTimeout(() => {
    // Stop date countdown
    clearInterval(dateTimer);

    // Boom animation
    boom.classList.add("active");

    setTimeout(() => {
        homePage.style.display = "none";
        boom.style.display = "none";

        // Start wedding invitation
        startBookAnimation();
    }, 500);

}, 5000);


/*********************************
 * BOOK PAGE FLIP ANIMATION
 *********************************/
const pages = document.querySelectorAll(".page");
let index = 0;

function startBookAnimation() {
    // Always start from first page
    pages.forEach(p => p.classList.remove("active"));
    index = 0;
    pages[0].classList.add("active");

    setInterval(() => {
        pages[index].classList.remove("active");
        index = (index + 1) % pages.length;
        pages[index].classList.add("active");
    }, 8000);
}

const music = document.getElementById("bg-music");
const trigger = document.getElementById("audio-trigger");

music.volume = 0.7;

// Start music ONLY after user interaction
const startMusic = () => {
    if (music.paused) {
        music.play().then(() => {
            console.log("Music started");
        }).catch(err => {
            console.log("Play failed:", err);
        });
    }
};

// Any click / touch starts music
["click", "touchstart"].forEach(evt => {
    document.addEventListener(evt, startMusic, { once: true });
});

// Force clean looping (prevents glitch)
music.addEventListener("ended", () => {
    music.currentTime = 0;
    music.play();
});


/*********************************
 * FALLING PETALS
 *********************************/
const petalsContainer = document.querySelector(".petals");
const NUM_PETALS = 20;

for (let i = 0; i < NUM_PETALS; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.setProperty("--fall-duration", 8 + Math.random() * 5 + "s");
    petal.style.setProperty("--sway-duration", 2 + Math.random() * 3 + "s");

    const size = 10 + Math.random() * 20;
    petal.style.width = size + "px";
    petal.style.height = size + "px";

    petalsContainer.appendChild(petal);
}
