const revealButton = document.getElementById("revealButton");
const surpriseMessage = document.getElementById("surpriseMessage");

revealButton.addEventListener("click", function () {
    surpriseMessage.classList.remove("hidden");
    revealButton.style.display = "none";
});

const birthday = new Date("December 15, 2026 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = birthday - now;

    if (difference <= 0) {
        document.getElementById("countdown").innerHTML = "It's his birthday! ❤️";
        return;
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((difference / (1000 * 60)) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();

setInterval(updateCountdown, 1000);

function revealLove(card) {
    const message = card.querySelector(".card-message");

    message.classList.remove("hidden");
    card.classList.add("open");

    card.querySelector("h3").style.color = "#d9a0a0";
}