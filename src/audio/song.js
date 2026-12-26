const MANTRA_URL =
  "https://thesurajdev.github.io/wedding-invite/ganesh_mantra.mp3";
const WEDDING_URL =
  "https://thesurajdev.github.io/wedding-invite/wedding_song.mp3";

export const song = new Audio();
song.loop = true;

// Sirf button/envelope ke click par chalta hai
function play(url) {
  if (song.getAttribute("src") !== url) song.src = url;
  if (song.paused) song.play().catch(() => {});
}

export const playMantra = () => play(MANTRA_URL); // Open Invitation
export const playWeddingSong = () => play(WEDDING_URL); // Envelope
export const resumeSong = () => play(song.getAttribute("src") || WEDDING_URL);
