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
import LoadingScreen from "./components/intro/LoadingScreen";
import ShubhVivah from "./components/intro/ShubhVivah";
import GaneshVandana from "./components/intro/GaneshVandana";
import WeddingInvitation from "./components/invitation/WeddingInvitation";
import "./App.css";

function App() {
  // Flow:
  // "landing"    -> Screen 1: Royal palace landing page (curtains, arch, Open Invitation)
  // "vandana"    -> Screen 2 & 3: Ganesh Vandana + clickable sealed envelope
  // "invitation" -> Screen 4+: Full-screen scrollable wedding invitation experience
  const [screen, setScreen] = useState("landing");
  const [isLoaded, setIsLoaded] = useState(false);

  if (screen === "vandana") {
    return (
      <GaneshVandana
        onBack={() => setScreen("landing")}
        onOpenComplete={() => setScreen("invitation")}
      />
    );
  }

  if (screen === "invitation") {
    return (
      <WeddingInvitation
        onBackToVandana={() => setScreen("vandana")}
        onBackToLanding={() => setScreen("landing")}
      />
    );
  }

  return (
    <>
      <ShubhVivah onOpenInvitation={() => setScreen("vandana")} />

      {!isLoaded && (
        <LoadingScreen
          coupleNames="Nandani Weds Aditya"
          title="शुभ विवाह"
          // Optional: agar couple photo lagani ho to path/import pass kar do:
          // couplePhoto="/couple.jpg"
          // Optional: audio/video preload track karne ke liye:
          // mediaUrls={["/audio/ganesh-vandana.mp3"]}
          onComplete={() => setIsLoaded(true)}
        />
      )}
    </>
  );
}

export default App;
