// NO BUTTON MOVE
document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("noBtn");

  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 100);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
});

// YES CLICK
function yesClick() {
  startMusic();
  switchPage("page1", "page2");
}

// NEXT PAGE
function nextPage() {
  switchPage("page2", "page3");
  typeText();
}

// PAGE SWITCH HELPER
function switchPage(from, to) {
  document.getElementById(from).classList.remove("active");
  document.getElementById(to).classList.add("active");
}

// TYPEWRITER
function typeText() {
  const message = `I made this just for you because you mean everything to me ❤️
You make my days brighter, my heart happier, and my life so much more beautiful.
I love you more than words can ever explain 💕`;

  let i = 0;
  const textElement = document.getElementById("text");

  function typing() {
    if (i < message.length) {
      textElement.textContent += message.charAt(i);
      i++;
      setTimeout(typing, 40);
    } else {
      setTimeout(() => {
        switchPage("page3", "page4");
      }, 2500);
    }
  }

  typing();
}

// HEARTS
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (3 + Math.random() * 4) + "s";

  document.getElementById("hearts-container").appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);

// 🔥 FIXED MUSIC FUNCTION
function startMusic() {
  const music = document.getElementById("music");

  music.volume = 0.6;

  music.play()
    .then(() => console.log("Music playing"))
    .catch(err => {
      alert("Click again to enable music 🎵");
      console.log(err);
    });
}

// RESTART
function restart() {
  location.reload();
}