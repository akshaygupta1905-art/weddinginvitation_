// import { useEffect, useRef, useState } from "react";
// import { Sparkles } from "lucide-react";
// import GaneshaEmblem from "./GaneshaEmblem";
// import PalaceCurtains from "./PalaceCurtains";
// import { FloralArchCrown } from "./FloralGarland";
// import RosePetals from "./RosePetals";
// import {
//   ArchApexFinial,
//   CornerFiligree,
//   PalaceArchFrame,
//   RoyalDivider,
// } from "./RoyalOrnaments";
// import "./ShubhVivah.css";

// function ShubhVivah({ onOpenInvitation }) {
//   const [isOpening, setIsOpening] = useState(false);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (timerRef.current) {
//         clearTimeout(timerRef.current);
//       }
//     };
//   }, []);

//   const handleOpen = () => {
//     if (isOpening) return;
//     setIsOpening(true);

//     timerRef.current = setTimeout(() => {
//       onOpenInvitation?.();
//     }, 1050);
//   };

//   return (
//     <main className={`shubh-page ${isOpening ? "shubh-page--opening" : ""}`}>
//       {/* Palace Ambient Layers */}
//       <div className="palace-jaali-bg" aria-hidden="true" />
//       <div className="palace-chandelier-glow" aria-hidden="true" />
//       <div className="palace-side-pillars" aria-hidden="true">
//         <span className="palace-pillar palace-pillar--left" />
//         <span className="palace-pillar palace-pillar--right" />
//       </div>

//       {/* Deep Burgundy Velvet Curtains & Upper Valance */}
//       <PalaceCurtains isOpening={isOpening} />

//       {/* Subtle Floating Rose Petals & Golden Light Motes */}
//       <RosePetals />

//       {/* Grand Traditional Palace Arch Invitation */}
//       <section className="arch-stage" aria-label="Wedding Invitation">
//         <div className="palace-arch">
//           {/* Apex Lotus Crest Finial */}
//           <div className="palace-arch__apex" aria-hidden="true">
//             <ArchApexFinial />
//           </div>

//           {/* Floral Swags Crowning the Arch */}
//           <FloralArchCrown />

//           {/* Intricate Golden Scalloped Arch & Warm Ivory Sanctuary */}
//           <PalaceArchFrame className="palace-arch__frame" />

//           {/* Delicate Inner Bottom Corner Filigrees */}
//           <CornerFiligree className="palace-arch__corner palace-arch__corner--bl" />
//           <CornerFiligree className="palace-arch__corner palace-arch__corner--br" />

//           {/* Central Invitation Typography & Actions */}
//           <div className="invitation-content">
//             <div className="invitation-ganesha">
//               <GaneshaEmblem />
//             </div>

//             <p className="invocation-line">॥ श्री गणेशाय नमः ॥</p>

//             <h1 className="shubh-heading">शुभ विवाह</h1>

//             <RoyalDivider className="invitation-divider" />

//             <p className="royal-eyebrow">The Royal Wedding Celebration</p>

//             <h2 className="couple-lockup" aria-label="Nandani Weds Aditya">
//               <span className="couple-name">Nandani</span>
//               <span className="couple-weds">Weds</span>
//               <span className="couple-name">Aditya</span>
//             </h2>

//             <RoyalDivider className="invitation-divider invitation-divider--bottom" />

//             {/* Keep wedding date commented until confirmed */}
//             {/* <p className="wedding-date">18 – 19 JANUARY 2027</p> */}

//             <button
//               type="button"
//               className="open-invite-btn"
//               onClick={handleOpen}
//               disabled={isOpening}
//             >
//               <span className="open-invite-btn__shimmer" aria-hidden="true" />
//               <span className="open-invite-btn__diamond" aria-hidden="true">
//                 ✦
//               </span>
//               <span className="open-invite-btn__label">
//                 {isOpening ? "Opening Invitation..." : "Open Invitation"}
//               </span>
//               <Sparkles
//                 className="open-invite-btn__icon"
//                 size={16}
//                 aria-hidden="true"
//               />
//             </button>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default ShubhVivah;
// import { useEffect, useRef, useState } from "react";
// import { Sparkles } from "lucide-react";
// import GaneshaEmblem from "./GaneshaEmblem";
// import PalaceCurtains from "./PalaceCurtains";
// import { FloralArchCrown } from "./FloralGarland";
// import RosePetals from "./RosePetals";
// import {
//   ArchApexFinial,
//   CornerFiligree,
//   PalaceArchFrame,
//   RoyalDivider,
// } from "./RoyalOrnaments";
// import "./ShubhVivah.css";

// function ShubhVivah({ onOpenInvitation }) {
//   const [isOpening, setIsOpening] = useState(false);
//   const timerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (timerRef.current) {
//         clearTimeout(timerRef.current);
//       }
//     };
//   }, []);

//   const handleOpen = () => {
//     if (isOpening) return;
//     setIsOpening(true);

//     timerRef.current = setTimeout(() => {
//       onOpenInvitation?.();
//     }, 1050);
//   };

//   return (
//     <main className={`shubh-page ${isOpening ? "shubh-page--opening" : ""}`}>
//       {/* Palace Ambient Layers */}
//       <div className="palace-jaali-bg" aria-hidden="true" />
//       <div className="palace-chandelier-glow" aria-hidden="true" />
//       <div className="palace-side-pillars" aria-hidden="true">
//         <span className="palace-pillar palace-pillar--left" />
//         <span className="palace-pillar palace-pillar--right" />
//       </div>

//       {/* Deep Burgundy Velvet Curtains & Upper Valance */}
//       <PalaceCurtains isOpening={isOpening} />

//       {/* Subtle Floating Rose Petals & Golden Light Motes */}
//       <RosePetals />

//       {/* Grand Traditional Palace Arch Invitation */}
//       <section className="arch-stage" aria-label="Wedding Invitation">
//         <div className="palace-arch">
//           {/* Apex Lotus Crest Finial */}
//           <div className="palace-arch__apex" aria-hidden="true">
//             <ArchApexFinial />
//           </div>

//           {/* Floral Swags Crowning the Arch */}
//           <FloralArchCrown />

//           {/* Intricate Golden Scalloped Arch & Warm Ivory Sanctuary */}
//           <PalaceArchFrame className="palace-arch__frame" />

//           {/* Delicate Inner Bottom Corner Filigrees */}
//           <CornerFiligree className="palace-arch__corner palace-arch__corner--bl" />
//           <CornerFiligree className="palace-arch__corner palace-arch__corner--br" />

//           {/* Central Invitation Typography & Actions */}
//           <div className="invitation-content">
//             <div className="invitation-ganesha">
//               <GaneshaEmblem />
//             </div>

//             <p className="invocation-line">॥ श्री गणेशाय नमः ॥</p>

//             <h1 className="shubh-heading">शुभ विवाह</h1>

//             <RoyalDivider className="invitation-divider" />

//             <p className="royal-eyebrow">The Royal Wedding Celebration</p>

//             <h2 className="couple-lockup" aria-label="Nandani Weds Aditya">
//               <span className="couple-name">Nandani</span>
//               <span className="couple-weds">Weds</span>
//               <span className="couple-name">Aditya</span>
//             </h2>

//             <RoyalDivider className="invitation-divider invitation-divider--bottom" />

//             {/* Keep wedding date commented until confirmed */}
//             {/* <p className="wedding-date">18 – 19 JANUARY 2027</p> */}

//             <button
//               type="button"
//               className="open-invite-btn"
//               onClick={handleOpen}
//               disabled={isOpening}
//             >
//               <span className="open-invite-btn__shimmer" aria-hidden="true" />
//               <span className="open-invite-btn__diamond" aria-hidden="true">
//                 ✦
//               </span>
//               <span className="open-invite-btn__label">
//                 {isOpening ? "Opening Invitation..." : "Open Invitation"}
//               </span>
//               <Sparkles
//                 className="open-invite-btn__icon"
//                 size={16}
//                 aria-hidden="true"
//               />
//             </button>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

// export default ShubhVivah;

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import GaneshaEmblem from "./GaneshaEmblem";
import PalaceCurtains from "./PalaceCurtains";
import { FloralArchCrown } from "./FloralGarland";
import RosePetals from "./RosePetals";
import {
  ArchApexFinial,
  CornerFiligree,
  PalaceArchFrame,
  RoyalDivider,
} from "./RoyalOrnaments";
import "./ShubhVivah.css";
import { unlockSongs } from "../../audio/song";

function ShubhVivah({ onOpenInvitation }) {
  const [isOpening, setIsOpening] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpen = () => {
    if (isOpening) return;
    unlockSongs();
    setIsOpening(true);

    timerRef.current = setTimeout(() => {
      onOpenInvitation?.();
    }, 1050);
  };

  return (
    <main className={`shubh-page ${isOpening ? "shubh-page--opening" : ""}`}>
      {/* Palace Ambient Layers */}
      <div className="palace-jaali-bg" aria-hidden="true" />
      <div className="palace-chandelier-glow" aria-hidden="true" />
      <div className="palace-side-pillars" aria-hidden="true">
        <span className="palace-pillar palace-pillar--left" />
        <span className="palace-pillar palace-pillar--right" />
      </div>

      {/* Deep Burgundy Velvet Curtains & Upper Valance */}
      <PalaceCurtains isOpening={isOpening} />

      {/* Subtle Floating Rose Petals & Golden Light Motes */}
      <RosePetals />

      {/* Grand Traditional Palace Arch Invitation */}
      <section className="arch-stage" aria-label="Wedding Invitation">
        <div className="palace-arch">
          {/* Apex Lotus Crest Finial */}
          <div className="palace-arch__apex" aria-hidden="true">
            <ArchApexFinial />
          </div>

          {/* Floral Swags Crowning the Arch */}
          <FloralArchCrown />

          {/* Intricate Golden Scalloped Arch & Warm Ivory Sanctuary */}
          <PalaceArchFrame className="palace-arch__frame" />

          {/* Delicate Inner Bottom Corner Filigrees
          <CornerFiligree className="palace-arch__corner palace-arch__corner--bl" />
          <CornerFiligree className="palace-arch__corner palace-arch__corner--br" /> */}

          {/* Central Invitation Typography & Actions */}
          <div className="invitation-content">
            <div className="invitation-ganesha">
              <GaneshaEmblem />
            </div>

            <p className="invocation-line">॥ श्री गणेशाय नमः ॥</p>

            <h1 className="shubh-heading">शुभ विवाह</h1>

            <RoyalDivider className="invitation-divider" />

            <p className="royal-eyebrow">The Royal Wedding Celebration</p>

            <h2 className="couple-lockup" aria-label="Nandani Weds Aditya">
              <span className="couple-name">Nandani</span>
              <span className="couple-weds">Weds</span>
              <span className="couple-name">Aditya</span>
            </h2>

            <RoyalDivider className="invitation-divider invitation-divider--bottom" />

            {/* Keep wedding date commented until confirmed */}
            {/* <p className="wedding-date">18 – 19 JANUARY 2027</p> */}

            <button
              type="button"
              className="open-invite-btn"
              onClick={handleOpen}
              disabled={isOpening}
            >
              <span className="open-invite-btn__shimmer" aria-hidden="true" />
              <span className="open-invite-btn__diamond" aria-hidden="true">
                ✦
              </span>
              <span className="open-invite-btn__label">
                {isOpening ? "Opening Invitation..." : "Open Invitation"}
              </span>
              <Sparkles
                className="open-invite-btn__icon"
                size={16}
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ShubhVivah;
