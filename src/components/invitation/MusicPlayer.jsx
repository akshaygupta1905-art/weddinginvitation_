// import { useEffect, useState } from "react";
// import { Pause, Play, Volume2, VolumeX } from "lucide-react";
// import { resumeSong, song } from "../../audio/song";

// /* Invitation page ka play/pause button. Gaana audio/song.js se aata hai. */
// function MusicPlayer() {
//   const label = "Music";
//   const [isPlaying, setIsPlaying] = useState(!song.paused);

//   useEffect(() => {
//     const sync = () => setIsPlaying(!song.paused);
//     song.addEventListener("play", sync);
//     song.addEventListener("pause", sync);
//     sync();
//     return () => {
//       song.removeEventListener("play", sync);
//       song.removeEventListener("pause", sync);
//     };
//   }, []);

//   return (
//     <div
//       className="music-player"
//       role="region"
//       aria-label="Background music controls"
//     >
//       <button
//         type="button"
//         className={`music-player__btn ${isPlaying ? "music-player__btn--playing" : ""}`}
//         onClick={() => (isPlaying ? song.pause() : resumeSong())}
//         aria-pressed={isPlaying}
//         aria-label={isPlaying ? `Pause ${label}` : `Play ${label}`}
//       >
//         <span className="music-player__icon" aria-hidden="true">
//           {isPlaying ? <Pause size={15} /> : <Play size={15} />}
//         </span>
//         <span className="music-player__meta">
//           <span className="music-player__state">
//             {isPlaying ? "Playing" : "Music"}
//           </span>
//           {isPlaying ? (
//             <Volume2 size={13} aria-hidden="true" />
//           ) : (
//             <VolumeX size={13} aria-hidden="true" />
//           )}
//         </span>
//       </button>
//     </div>
//   );
// }

// export default MusicPlayer;

import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isPlayingNow, subscribe, toggleSong } from "../../audio/song";
import "./MusicPlayer.css";

/* Envelope page se aage har page par music on/off button. */
function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(isPlayingNow);

  useEffect(() => subscribe(() => setIsPlaying(isPlayingNow())), []);

  return (
    <div className="music-player">
      <button
        type="button"
        className={`music-player__btn ${isPlaying ? "music-player__btn--playing" : ""}`}
        onClick={toggleSong}
        aria-label={isPlaying ? "Music band karein" : "Music chalayein"}
      >
        {isPlaying ? (
          <Volume2 size={22} aria-hidden="true" />
        ) : (
          <VolumeX size={22} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export default MusicPlayer;
