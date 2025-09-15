// Tüm pad (düğme) elementlerini seç
const pads = document.querySelectorAll(".pad");

// Her bir düğmeye tıklama olayı ekle
pads.forEach((btn) => {
  btn.addEventListener("click", () => {
    const soundPath = btn.dataset.sound; // data-sound'tan ses yolunu al
    playSound(soundPath);
    animatePad(btn);
  });
});

// Klavye ile tetikleme
window.addEventListener("keydown", (e) => {
  const key = e.key.toLowerCase();
  const btn = document.querySelector(`.pad[data-key="${key}"]`);
  if (btn) {
    const soundPath = btn.dataset.sound;
    playSound(soundPath);
    animatePad(btn);
  }
});

// Ses çalma fonksiyonu
function playSound(path) {
  if (!path) return;
  const audio = new Audio(path);
  audio.currentTime = 0; // Sesin baştan başlaması için
  audio.play().catch((err) => {
    console.log("Ses çalınamadı:", err);
  });
}

// Düğme animasyonu fonksiyonu
function animatePad(btn) {
  if (!btn) return;
  btn.classList.add("playing"); // CSS'de .playing sınıfı ile efekt eklenir
  setTimeout(() => btn.classList.remove("playing"), 150); // kısa süre sonra kaldır
}
