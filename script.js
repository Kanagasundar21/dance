function login() {
    alert("Login feature coming soon 💃");
}

function signup() {
    alert("Signup feature coming soon 🎉");
}

// Simple search
document.getElementById("searchBox").addEventListener("keyup", function () {
    let value = this.value.toLowerCase();
    let cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        if (card.innerText.toLowerCase().includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});