const birthday = new Date("December 15, 2026 00:00:00").getTime();

const messages = [
    "Not just yet, Siya. Some things are worth waiting for. ♡",
    "You're early! I admire the enthusiasm, but not quite yet.",
    "Nope, not today. You have a date with this page, and it isn't today.",
    "Curious, aren't you? You'll have your answers soon enough. ♡",
    "It's still a secret. I'm not telling, and this page isn't either.",
    "Patience, birthday boy. Your time is coming.",
    "You can keep trying, but I'm not spoiling the surprise.",
    "This page is keeping a secret from you. For now.",
    "Almost your day... well, not quite. Try again later. ♡",
    "I promise the wait won't last forever. Just a little longer."
];

let messageIndex = Number(localStorage.getItem("birthdayMessageIndex")) || 0;

const lockMessage = document.getElementById("lock-message");
const tryButton = document.getElementById("try-unlock");

const countdown = document.getElementById("waiting-countdown");
const lockSection = document.getElementById("waiting-lock");
const unlockedSection = document.getElementById("waiting-unlocked");

function updateWaitingPage() {

    const now = new Date().getTime();
    const distance = birthdayDate - now;

    if (distance <= 0) {
        countdown.style.display = "none";
        lockSection.style.display = "none";
        unlockedSection.style.display = "block";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("wait-days").textContent = days;
    document.getElementById("wait-hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("wait-minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("wait-seconds").textContent = String(seconds).padStart(2, "0");

    unlockedSection.style.display = "none";
    countdown.style.display = "flex";
    lockSection.style.display = "block";
}

tryButton.addEventListener("click", function () {

    lockMessage.textContent = messages[messageIndex];

    messageIndex = (messageIndex + 1) % messages.length;

    localStorage.setItem("birthdayMessageIndex", messageIndex);

});

updateWaitingPage();

setInterval(updateWaitingPage, 1000);