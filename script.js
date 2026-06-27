document.addEventListener("DOMContentLoaded", function () {

    // Countdown Target Date
    const targetDate = new Date("August 2, 2026 00:00:00").getTime();

    function updateCountdown() {

        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {

            document.getElementById("countdown").innerHTML =
                "<h2>🚀 Website is Live!</h2>";

            clearInterval(timer);
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));

        const hours = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (difference % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (difference % (1000 * 60)) /
            1000
        );

        document.getElementById("days").textContent = String(days).padStart(2, "0");
        document.getElementById("hours").textContent = String(hours).padStart(2, "0");
        document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
        document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

    }

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

});