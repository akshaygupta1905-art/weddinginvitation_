// import { useState } from "react";
// import ShubhVivah from "./components/intro/ShubhVivah";
// import GaneshVandana from "./components/intro/GaneshVandana";
// import WeddingInvitation from "./components/invitation/WeddingInvitation";
// import "./App.css";

// function App() {
//   // Flow:
//   // "landing"    -> Screen 1: Royal palace landing page (curtains, arch, Open Invitation)
//   // "vandana"    -> Screen 2 & 3: Ganesh Vandana + clickable sealed envelope
//   // "invitation" -> Screen 4+: Full-screen scrollable wedding invitation experience
//   const [screen, setScreen] = useState("landing");

//   if (screen === "vandana") {
//     return (
//       <GaneshVandana
//         onBack={() => setScreen("landing")}
//         onOpenComplete={() => setScreen("invitation")}
//       />
//     );
//   }

//   if (screen === "invitation") {
//     return (
//       <WeddingInvitation
//         onBackToVandana={() => setScreen("vandana")}
//         onBackToLanding={() => setScreen("landing")}
//       />
//     );
//   }

//   return <ShubhVivah onOpenInvitation={() => setScreen("vandana")} />;
// }

// export default App;
// import { useState } from "react";
// import ShubhVivah from "./components/intro/ShubhVivah";
// import GaneshVandana from "./components/intro/GaneshVandana";
// import WeddingInvitation from "./components/invitation/WeddingInvitation";
// import "./App.css";

// function App() {
//   // Flow:
//   // "landing"    -> Screen 1: Royal palace landing page (curtains, arch, Open Invitation)
//   // "vandana"    -> Screen 2 & 3: Ganesh Vandana + clickable sealed envelope
//   // "invitation" -> Screen 4+: Full-screen scrollable wedding invitation experience
//   const [screen, setScreen] = useState("landing");

//   if (screen === "vandana") {
//     return (
//       <GaneshVandana
//         onBack={() => setScreen("landing")}
//         onOpenComplete={() => setScreen("invitation")}
//       />
//     );
//   }

//   if (screen === "invitation") {
//     return (
//       <WeddingInvitation
//         onBackToVandana={() => setScreen("vandana")}
//         onBackToLanding={() => setScreen("landing")}
//       />
//     );
//   }

//   return <ShubhVivah onOpenInvitation={() => setScreen("vandana")} />;
// }

// export default App;
// import { useState } from "react";
// import ShubhVivah from "./components/intro/ShubhVivah";
// import GaneshVandana from "./components/intro/GaneshVandana";
// import WeddingInvitation from "./components/invitation/WeddingInvitation";
// import "./App.css";

// function App() {
//   // Flow:
//   // "landing"    -> Screen 1: Royal palace landing page (curtains, arch, Open Invitation)
//   // "vandana"    -> Screen 2 & 3: Ganesh Vandana + clickable sealed envelope
//   // "invitation" -> Screen 4+: Full-screen scrollable wedding invitation experience
//   const [screen, setScreen] = useState("landing");

//   if (screen === "vandana") {
//     return (
//       <GaneshVandana
//         onBack={() => setScreen("landing")}
//         onOpenComplete={() => setScreen("invitation")}
//       />
//     );
//   }

//   if (screen === "invitation") {
//     return (
//       <WeddingInvitation
//         onBackToVandana={() => setScreen("vandana")}
//         onBackToLanding={() => setScreen("landing")}
//       />
//     );
//   }

//   return <ShubhVivah onOpenInvitation={() => setScreen("vandana")} />;
// }

// export default App;

import { useState } from "react";
import { playMantra, playWeddingSong, stopSong } from "./audio/song";
import LoadingScreen from "./components/intro/LoadingScreen";
import ShubhVivah from "./components/intro/ShubhVivah";
import GaneshVandana from "./components/intro/GaneshVandana";
import WeddingInvitation from "./components/invitation/WeddingInvitation";
import MusicPlayer from "./components/invitation/MusicPlayer";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("landing");
  const [isLoaded, setIsLoaded] = useState(false);

  // Dono page ek hi return mein, taaki music button dono par rahe
  if (screen === "vandana" || screen === "invitation") {
    return (
      <>
        {screen === "vandana" ? (
          <GaneshVandana
            onBack={() => {
              stopSong();
              setScreen("landing");
            }}
            onOpenComplete={() => {
              playWeddingSong();
              setScreen("invitation");
            }}
          />
        ) : (
          <WeddingInvitation
            onBackToVandana={() => {
              playMantra();
              setScreen("vandana");
            }}
            onBackToLanding={() => {
              stopSong();
              setScreen("landing");
            }}
          />
        )}
        <MusicPlayer />
      </>
    );
  }

  return (
    <>
      <ShubhVivah
        onOpenInvitation={() => {
          setScreen("vandana");
          playMantra();
        }}
      />

      {!isLoaded && (
        <LoadingScreen
          coupleNames="Nandani Weds Aditya"
          title="शुभ विवाह"
          onComplete={() => setIsLoaded(true)}
        />
      )}
    </>
  );
}

export default App;
