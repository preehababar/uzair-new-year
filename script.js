
document.addEventListener("DOMContentLoaded", function () {

    const envelope = document.getElementById("envelope");
    const openButton = document.getElementById("openButton");

    const intro = document.getElementById("intro");
    const cardScreen = document.getElementById("cardScreen");
    const secretScreen = document.getElementById("secretScreen");

    const extraButton = document.getElementById("extraButton");
    const backButton = document.getElementById("backButton");

    // Open the surprise
    function openSurprise() {

        envelope.classList.add("open");

        openButton.disabled = true;

        setTimeout(function () {

            intro.classList.add("hidden");
            cardScreen.classList.remove("hidden");

        }, 1100);
    }

    openButton.addEventListener("click", openSurprise);

    envelope.addEventListener("click", openSurprise);

    // Show secret message
    extraButton.addEventListener("click", function () {

        cardScreen.classList.add("hidden");
        secretScreen.classList.remove("hidden");

        window.scrollTo(0, 0);

    });

    // Return to letter
    backButton.addEventListener("click", function () {

        secretScreen.classList.add("hidden");
        cardScreen.classList.remove("hidden");

        window.scrollTo(0, 0);

    });

});
