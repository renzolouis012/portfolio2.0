document.addEventListener("DOMContentLoaded", () => {
    const colorBox = document.getElementById("colorBox");
    const button = document.getElementById("changeColorBtn");

    button.addEventListener("click", () => {
        // Generate a random color in hex format
        const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
        colorBox.style.backgroundColor = randomColor;
    });
});