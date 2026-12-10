
const startButton = document.getElementById("startButton");
const intro = document.getElementById("intro");
const quilt = document.getElementById("quilt");

startButton.addEventListener("click", function() {

    // Hide the title screen
    intro.classList.add("hide");

    // Reveal the quilt
    quilt.classList.add("show");

});
