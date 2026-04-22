const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

const messages = [
    "Are you sure? 😢",
    "Really sure? 😭",
    "Think again 🥺",
    "Don't break my heart 💔",
    "Last chance 😖",
];

let i = 0;

noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
    noBtn.innerText = messages[i % messages.length];
    i++;
    document.getElementById("noSound").play();
});

yesBtn.addEventListener("click", () => {
    document.getElementById("yesSound").play();
    fetch("/save/", {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            "X-CSRFToken": getCookie("csrftoken"),
        },
        body: `name=${encodeURIComponent(userName)}&answer=Yes`
    });
    document.body.innerHTML = `<h1 style="margin-top:20%; text-align:center; color:red;">Yay ${userName} 💖🥰</h1>`;
    for (let j = 0; j < 50; j++) {
        createHeart();
    }
});

function createHeart() {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}

setInterval(createHeart, 300);

function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
        for (let cookie of document.cookie.split(";")) {
            cookie = cookie.trim();
            if (cookie.startsWith(name + "=")) {
                cookieValue = decodeURIComponent(cookie.split("=")[1]);
                break;
            }
        }
    }
    return cookieValue;
}
