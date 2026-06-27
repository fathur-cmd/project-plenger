const quotes = [
  "Hah? Ga ngerti juga bang 🫪",
  "Error 404: semangat not found",
  "Udah, napas dulu. Istirahat ya",
  "Nggak apa-apa bingung. Manusiawi kok",
  "3 detik ketawa > 0 detik ketawa",
  "🫪 MENANG 🫪"
];

const emoji = document.getElementById('emoji');
const btn = document.getElementById('btn');
const text = document.getElementById('text');

let scale = 1; 
const maxScale = 25; 
const step = 1.5; 

emoji.style.setProperty('--scale', scale);

btn.onclick = () => {
  emoji.style.filter = `hue-rotate(${scale * 30}deg)`;
  if (scale < maxScale) {
    scale += step;
  }

  emoji.style.setProperty('--scale', scale);
  emoji.style.opacity = Math.min(100, scale / 10); 

  const rand = quotes[Math.floor(Math.random() * quotes.length)];
  text.innerText = rand;

  if (scale >= maxScale) {
    text.innerText = "🫪 KAMU MENANG PLENGER 🫪";
    btn.disabled = true;
    btn.innerText = "Layar udah penuh";
  };
}