

function startSurprise() {

    document.getElementById("intro").scrollIntoView({
        behavior: "smooth"
    });

}

function celebrate() {

    document.getElementById("celebration-message").innerHTML =
        "Happiest Birthday, Pathuuuuu! May every wish come true! 🎉❤️";

    // Create birthday confetti
    for (let i = 0; i < 60; i++) {

        const confetti = document.createElement("div");

        confetti.innerHTML = ["✨", "💗", "🎉", "♡"][
            Math.floor(Math.random() * 4)
        ];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "22px";
        confetti.style.zIndex = "9999";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = 2000 + Math.random() * 2000;

        confetti.animate([
            { transform: "translateY(0) rotate(0deg)", opacity: 1 },
            { transform: `translateY(${window.innerHeight + 50}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: duration,
            easing: "ease-in"
        });

        setTimeout(() => {
            confetti.remove();
        }, duration);
    }

}
