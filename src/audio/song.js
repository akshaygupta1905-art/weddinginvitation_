const MANTRA_URL =
  "https://thesurajdev.github.io/wedding-invite/ganesh_mantra.mp3";
const WEDDING_URL =
  "https://thesurajdev.github.io/wedding-invite/wedding_song.mp3";

const FADE_MS = 2500;

// Do alag player: dono pehle se load hote hain, isliye beech mein silence nahi
function makePlayer(url) {
  const audio = new Audio(url);
  audio.loop = true;
  audio.preload = "auto";
  return audio;
}

const mantra = makePlayer(MANTRA_URL);
const wedding = makePlayer(WEDDING_URL);
let fadeTimer = null;
let userPaused = false; // guest ne band kiya to page badalne par bhi band rahe

// Abhi jo gaana chal raha hai (MusicPlayer isi ko pause/play karta hai)
export let song = mantra;

// "Open Invitation" click: gaane bina awaaz ke unlock karo (mobile browsers ke liye)
export function unlockSongs() {
  [mantra, wedding].forEach((audio) => {
    audio.muted = true;
    audio
      .play()
      .then(() => {
        // muted abhi bhi true hai to asli playback shuru nahi hua
        if (audio.muted) {
          audio.pause();
          audio.currentTime = 0;
          audio.muted = false;
        }
      })
      .catch(() => {
        audio.muted = false;
      });
  });
}

// Vandana page aane par mantra shuru se
export function playMantra() {
  clearInterval(fadeTimer);
  wedding.pause();
  song = mantra;
  mantra.currentTime = 0;
  mantra.muted = false;
  mantra.volume = 1;
  if (!userPaused) mantra.play().catch(() => {});
}

// Invitation page khulte hi: mantra dheere band, wedding song dheere shuru
export function playWeddingSong() {
  clearInterval(fadeTimer);
  song = wedding;
  wedding.currentTime = 0;
  wedding.muted = false;
  wedding.volume = 0;

  if (userPaused) {
    mantra.pause();
    wedding.volume = 1;
    return;
  }

  wedding
    .play()
    .then(() => {
      const start = Date.now();
      fadeTimer = setInterval(() => {
        const t = Math.min(1, (Date.now() - start) / FADE_MS);
        wedding.volume = t;
        mantra.volume = 1 - t;
        if (t === 1) {
          clearInterval(fadeTimer);
          mantra.pause();
        }
      }, 50);
    })
    .catch(() => {
      // Naya gaana na chale to mantra hi chalta rahe
      song = mantra;
      wedding.volume = 1;
    });
}

export const isPlayingNow = () => !song.paused;

export function toggleSong() {
  clearInterval(fadeTimer);
  userPaused = !song.paused;
  if (userPaused) {
    mantra.pause();
    wedding.pause();
  } else {
    song.muted = false;
    song.volume = 1;
    song.play().catch(() => {});
  }
}

// Button ko play/pause ki khabar dene ke liye
export function subscribe(listener) {
  const players = [mantra, wedding];
  players.forEach((a) => {
    a.addEventListener("play", listener);
    a.addEventListener("pause", listener);
  });
  listener();
  return () =>
    players.forEach((a) => {
      a.removeEventListener("play", listener);
      a.removeEventListener("pause", listener);
    });
}

// Entrance page par wapas: gaana band
export function stopSong() {
  clearInterval(fadeTimer);
  mantra.pause();
  wedding.pause();
}
