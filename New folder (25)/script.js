// ========== AUTOPLAY MUSIC ==========
window.addEventListener("load", () => {
    const audio = document.getElementById("bgAudio");
    audio.muted = true;

    audio.play().then(() => {
        setTimeout(() => {
            audio.muted = false;
        }, 400);
    });
});


// ========== DATA ==========
const images = ["gambar1.jpg", "gambar2.jpg", "gambar3.jpg"];

const imageSounds = [
    document.getElementById("sound1"),
    document.getElementById("sound2"),
    document.getElementById("sound3")
];

const swapSound = document.getElementById("swapSound");

const boomSounds = [
    document.getElementById("boom1"),
    document.getElementById("boom2"),
    document.getElementById("boom3")
];

let index = 0;
let escapeSpeed = 90; // tombol makin cepat kabur setiap ditekan

const img = document.getElementById("mainImage");
const btn = document.getElementById("switchBtn");


// ========== EFEK PARTIKEL LEDAKAN ==========
function createExplosion(x, y) {
    for (let i = 0; i < 20; i++) {
        const p = document.createElement("div");
        p.classList.add("particle");

        const dx = (Math.random() - 0.5) * 300;
        const dy = (Math.random() - 0.5) * 300;

        p.style.setProperty("--dx", dx + "px");
        p.style.setProperty("--dy", dy + "px");
        p.style.left = x + "px";
        p.style.top = y + "px";

        document.body.appendChild(p);

        setTimeout(() => p.remove(), 600);
    }
}


// ========== TOMBOL KABUR MODE FULL MOBILE ==========
function attemptEscape(touchX, touchY) {
    const rect = btn.getBoundingClientRect();

    const distX = Math.abs(touchX - (rect.left + rect.width / 2));
    const distY = Math.abs(touchY - (rect.top + rect.height / 2));

    if (distX < escapeSpeed && distY < escapeSpeed) {
        const dx = (Math.random() - 0.5) * 500;
        const dy = (Math.random() - 0.5) * 500;
        btn.style.left = (rect.left + dx) + "px";
        btn.style.top = (rect.top + dy) + "px";
    }
}

// Mobile + PC
document.addEventListener("mousemove", e => attemptEscape(e.clientX, e.clientY));
document.addEventListener("touchmove", e => {
    let t = e.touches[0];
    attemptEscape(t.clientX, t.clientY);
});


// ========== FUNGSI GANTI GAMBAR ==========
btn.addEventListener("click", (e) => {

    //  VIBRATE
    if (navigator.vibrate) navigator.vibrate(150);

    // LEDAKAN PARTIKEL
    createExplosion(e.clientX, e.clientY);

    // SUARA LEDAKAN RANDOM
    boomSounds[Math.floor(Math.random() * boomSounds.length)].play();

    // Stop semua suara lama
    imageSounds.forEach(s => { s.pause(); s.currentTime = 0; });

    swapSound.pause();
    swapSound.currentTime = 0;

    // Play suara khusus gambar
    imageSounds[index].play();
    swapSound.play();

    // Update gambar
    img.src = images[index];

    index++;

    // Tombol makin cepat kabur
    escapeSpeed += 40;

    // Mode EXIT setelah terakhir
    if (index >= images.length) {
        btn.innerText = "EXIT";
        btn.onclick = () => window.location.href = "https://google.com";
    }
});
