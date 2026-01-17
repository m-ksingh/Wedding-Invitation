/*********************************
 * HOME PAGE DATE COUNTDOWN
 *********************************/
const homePage = document.querySelector(".home-page");
const boom = document.querySelector(".boom-animation");
const countdownEl = document.querySelector(".countdown");

// Wedding date (09-03-2026)
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

// Wedding date (09-03-2026)
const weddingDate = new Date("2026-03-09T00:00:00").getTime();

const dateTimer = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        clearInterval(dateTimer);
        daysEl.innerText = "00";
        hoursEl.innerText = "00";
        minutesEl.innerText = "00";
        secondsEl.innerText = "00";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.innerText = String(days).padStart(2, "0");
    hoursEl.innerText = String(hours).padStart(2, "0");
    minutesEl.innerText = String(minutes).padStart(2, "0");
    secondsEl.innerText = String(seconds).padStart(2, "0");
}, 1000);




/*********************************
 * CONTROL: WAIT FOR USER TOUCH
 *********************************/
let hasUserTouched = false;

function startAfterTouch() {
    if (hasUserTouched) return;
    hasUserTouched = true;

    // SAME logic as before — just delayed until touch
    setTimeout(() => {
        clearInterval(dateTimer);
        boom.classList.add("active");

        setTimeout(() => {
            homePage.style.display = "none";
            boom.style.display = "none";

            startBookAnimation();
        }, 500);
    }, 5000);
}

// Touch or click REQUIRED
homePage.addEventListener("click", startAfterTouch);
homePage.addEventListener("touchstart", startAfterTouch);


/*********************************
 * BOOK PAGE FLIP ANIMATION
 *********************************/
const pages = document.querySelectorAll(".page");
let index = 0;

function startBookAnimation() {
    pages.forEach(p => p.classList.remove("active"));
    index = 0;
    pages[0].classList.add("active");

    setInterval(() => {
        pages[index].classList.remove("active");
        index = (index + 1) % pages.length;
        pages[index].classList.add("active");
    }, 8000);
}


/*********************************
 * MUSIC CONTROL (UNCHANGED)
 *********************************/
const music = document.getElementById("bg-music");
music.volume = 0.7;

const startMusic = () => {
    if (music.paused) {
        music.play().then(() => {
            console.log("Music started");
        }).catch(err => {
            console.log("Play failed:", err);
        });
    }
};

// Music starts on first interaction
["click", "touchstart"].forEach(evt => {
    document.addEventListener(evt, startMusic, { once: true });
});

// When music ends, show blessing message
music.addEventListener("ended", () => {
    document.querySelectorAll(".petal").forEach(p => {
        p.style.animationPlayState = "paused";
    });

    homePage.style.display = "flex";
    homePage.innerHTML = `
        <h3 class="welcome-text" style="
            font-family: 'Cinzel', serif;
            font-size: 26px;
            color: #FFD700;
            text-align: center;
            padding: 25px;
            line-height: 1.6;
            text-shadow: 0 0 12px rgba(255,215,0,0.9);
        ">
            🙏 <strong>Thanks</strong> 🙏<br><br>
            Please come, join us, and bless our new beginning
<br><br>
            <span style="font-size:20px;color:#fffaf5;">
                from<br>
                <strong>Chauhan Family</strong>
            </span>
        </h3>
    `;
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
