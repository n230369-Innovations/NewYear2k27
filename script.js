const phase1 = document.getElementById("phase1");
const phase2 = document.getElementById("phase2");
const phase3 = document.getElementById("phase3");
const phase4 = document.getElementById("phase4");
const cloudText = document.getElementById("cloudText");
const questionText = document.getElementById("questionText");
const visitorName = document.getElementById("visitorName");
const nameArea = document.getElementById("nameArea");
const responseButtons = document.getElementById("responseButtons");
const letsGoArea = document.getElementById("letsGoArea");
const visitorWish = document.getElementById("visitorWish");
let name = "Friend";
let realTalkOpened = false;

// 

document.getElementById("continueBtn").addEventListener("click", askName);
visitorName.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        askName();
    }
});

function askName() {
    const enteredName = visitorName.value.trim();
    if (!enteredName) {
        cloudText.textContent = "Heyyy! Your name first...";
        visitorName.focus();
        return;
    }
    name = enteredName;
    questionText.innerHTML=
        `Hey ${name}!<br>Are you ready<br> for <b>2027?<b>`;

    phase1.classList.remove("active");
    phase2.classList.add("active");
}

document.getElementById("yesBtn").addEventListener("click", showWishes);
document.getElementById("noBtn").addEventListener("click", () => {
    questionText.innerHTML =
        ` తప్పదు గా సరే సరే...<br> ${name} Let's make <br>it memorable!`;
    responseButtons.style.display = "none";
    letsGoArea.style.display = "flex";

});

document.getElementById("letsGoBtn").addEventListener("click", showWishes);

function showWishes() {
    phase2.classList.remove("active");
    phase3.classList.add("active");
    visitorWish.textContent = name;
    createGoldParticles();
}


// side ani effect
function createGoldParticles() {

    const particleArea = document.getElementById("particles");

    if (particleArea.dataset.created === "true") return;

    particleArea.dataset.created = "true";

    for (let i = 0; i < 36; i++) {

        const particle = document.createElement("span");

        particle.classList.add("gold-particle");

        const fromLeft = i % 2 === 0;

        particle.style.setProperty(
            "--side",
            fromLeft ? "0%" : "100%"
        );

        particle.style.setProperty(
            "--travel",
            fromLeft ? "48vw" : "-48vw"
        );

        particle.style.setProperty(
            "--top",
            `${Math.random() * 100}%`
        );

        particle.style.setProperty(
            "--size",
            `${1.5 + Math.random() * 2}px`
        );

        particle.style.setProperty(
            "--duration",
            `${6 + Math.random() * 5}s`
        );

        particle.style.setProperty(
            "--delay",
            `${Math.random() * -10}s`
        );

        particleArea.appendChild(particle);
    }
}


// real talk */

function showRealTalk() {
    if (realTalkOpened) return;
    realTalkOpened = true;
    phase4.classList.add("show");
    phase4.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// scroll hint opens real talk
document.getElementById("scrollHint").addEventListener("click", showRealTalk);


/* Desktop scroll */
window.addEventListener("wheel", (event) => {
    if (
        phase3.classList.contains("active") &&
        event.deltaY > 0
    ) {
        showRealTalk();
    }

}, { passive: true });



let touchStartY = 0;
window.addEventListener("touchstart", (event) => {
    touchStartY = event.touches[0].clientY;
}, { passive: true });
window.addEventListener("touchend", (event) => {
    const touchEndY = event.changedTouches[0].clientY;
    if (
        phase3.classList.contains("active") &&
        touchStartY - touchEndY > 40
    ) {
        showRealTalk();
    }
}, { passive: true });
