// Toggle category menu
const categoryBtn = document.getElementById("categoryBtn");
const categoryMenu = document.getElementById("categoryMenu");

categoryBtn.addEventListener("click", () => {
    categoryMenu.style.display = categoryMenu.style.display === "block" ? "none" : "block";
});

// Choose category
function chooseCategory(category) {
    document.getElementById("categoryMenu").style.display = "none";
    document.getElementById("categoryScreen").style.display = "block";
    document.getElementById("amountText").innerText = "1000";
    document.getElementById("amountSlider").value = 1000;
}

// Handle amount slider
const amountSlider = document.getElementById("amountSlider");
const amountText = document.getElementById("amountText");

amountSlider.addEventListener("input", () => {
    amountText.innerText = amountSlider.value;
});

// Show result
const confirmBtn = document.getElementById("confirmBtn");
const result = document.getElementById("result");
const confetti = document.getElementById("confetti");

confirmBtn.addEventListener("click", () => {
    document.getElementById("categoryScreen").style.display = "none";
    result.style.display = "block";
    triggerConfetti();
});

// Trigger confetti animation
function triggerConfetti() {
    confetti.style.display = "block";
    setTimeout(() => {
        confetti.style.display = "none";
    }, 2000);
}
