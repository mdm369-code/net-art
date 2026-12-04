
const button = document.querySelector("#myButton");
let textElement = document.querySelector("#myText");

// This function changes the webpage
function changePage() {

    // Change the text
    textElement.innerHTML = "You clicked the button!";

    // Change the text style
    textElement.style.cssText = "color: purple; font-size: 25px;";

    // Change the background color
    document.body.style.backgroundColor = "lightblue";
}

// Listen for a button click
button.addEventListener("click", changePage);
