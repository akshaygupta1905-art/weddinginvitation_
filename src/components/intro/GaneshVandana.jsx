// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, Sparkles } from "lucide-react";
// import GaneshaEmblem from "./GaneshaEmblem";
// import RosePetals from "./RosePetals";
// import { CornerFiligree, MandalaHalo, RoyalDivider } from "./RoyalOrnaments";
// import "./GaneshVandana.css";

// const SLIDE_OUT_MS = 950;
// const EXPAND_DURATION_MS = 980;

// function WaxSealMonogram() {
//   return (
//     <svg
//       className="envelope-seal__svg"
//       viewBox="0 0 80 80"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <defs>
//         <radialGradient id="sealGold" cx="35%" cy="30%" r="72%">
//           <stop offset="0%" stopColor="#fff0c8" />
//           <stop offset="45%" stopColor="#d9b465" />
//           <stop offset="82%" stopColor="#a07428" />
//           <stop offset="100%" stopColor="#724f16" />
//         </radialGradient>
//       </defs>
//       <circle cx="40" cy="40" r="36" fill="url(#sealGold)" />
//       <circle
//         cx="40"
//         cy="40"
//         r="30"
//         stroke="#5a1122"
//         strokeWidth="1.2"
//         strokeDasharray="3 3"
//         opacity="0.72"
//       />
//       <circle cx="40" cy="40" r="26" stroke="#fff2cb" strokeWidth="0.9" opacity="0.78" />
//       <text
//         x="40"
//         y="46"
//         textAnchor="middle"
//         fill="#4a0f1d"
//         fontFamily="'Cormorant Garamond', Georgia, serif"
//         fontSize="19"
//         fontWeight="700"
//         letterSpacing="1"
//       >
//         N&amp;A
//       </text>
//     </svg>
//   );
// }

// function GaneshVandana({ onBack, onOpenComplete }) {
//   // "closed" | "opening" | "expanding"
//   const [envelopeState, setEnvelopeState] = useState("closed");
//   const [portalRect, setPortalRect] = useState(null);
//   const [portalExpanded, setPortalExpanded] = useState(false);
//   const envelopeBtnRef = useRef(null);
//   const slideTimerRef = useRef(null);
//   const expandTimerRef = useRef(null);
//   const rafRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
//       if (expandTimerRef.current) clearTimeout(expandTimerRef.current);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, []);

//   const handleEnvelopeClick = () => {
//     if (envelopeState !== "closed") return;

//     const prefersReduced =
//       typeof window !== "undefined" &&
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReduced) {
//       onOpenComplete?.();
//       return;
//     }

//     const rect = envelopeBtnRef.current?.getBoundingClientRect();
//     setPortalRect(
//       rect
//         ? {
//             top: rect.top - rect.height * 0.28,
//             left: rect.left + rect.width * 0.06,
//             width: rect.width * 0.88,
//             height: rect.height * 0.92,
//           }
//         : {
//             top: window.innerHeight * 0.35,
//             left: window.innerWidth * 0.35,
//             width: 280,
//             height: 200,
//           },
//     );
//     setEnvelopeState("opening");

//     slideTimerRef.current = setTimeout(() => {
//       setEnvelopeState("expanding");
//       rafRef.current = requestAnimationFrame(() => {
//         rafRef.current = requestAnimationFrame(() => {
//           setPortalExpanded(true);
//         });
//       });

//       expandTimerRef.current = setTimeout(() => {
//         onOpenComplete?.();
//       }, EXPAND_DURATION_MS);
//     }, SLIDE_OUT_MS);
//   };

//   return (
//     <main className={`vandana-page vandana-page--${envelopeState}`}>
//       {/* Palace Ambient Layers */}
//       <div className="vandana-jaali-bg" aria-hidden="true" />
//       <div className="vandana-glow" aria-hidden="true" />
//       <div className="vandana-backdrop-mandala" aria-hidden="true">
//         <MandalaHalo className="vandana-backdrop-mandala__svg" />
//       </div>

//       {/* Subtle Floating Rose Petals & Golden Light Motes (reused) */}
//       <RosePetals />

//       {/* Back to Landing Button */}
//       {onBack && (
//         <button
//           type="button"
//           className="vandana-back-btn"
//           onClick={onBack}
//           aria-label="Back to landing page"
//         >
//           <ArrowLeft size={15} aria-hidden="true" />
//           <span>Back</span>
//         </button>
//       )}

//       {/* SCREEN 2 & 3 — Ganesh Vandana + Side Interactive Envelope */}
//       <section
//         className="vandana-stage"
//         aria-label="Ganesh Vandana and Royal Wedding Envelope"
//         aria-hidden={envelopeState === "expanding"}
//       >
//         {/* Centerpiece: Lord Ganesha & Sanskrit Shloka */}
//         <div className="vandana-sanctuary">
//           <CornerFiligree className="vandana-corner vandana-corner--tl" />
//           <CornerFiligree className="vandana-corner vandana-corner--tr" />
//           <CornerFiligree className="vandana-corner vandana-corner--bl" />
//           <CornerFiligree className="vandana-corner vandana-corner--br" />

//           <div className="vandana-ganesha">
//             <GaneshaEmblem />
//           </div>

//           <p className="vandana-invocation">॥ श्री गणेशाय नमः ॥</p>

//           <RoyalDivider className="vandana-divider" />

//           <blockquote className="vandana-shloka" lang="sa">
//             <p>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।</p>
//             <p>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
//           </blockquote>

//           <RoyalDivider className="vandana-divider vandana-divider--sm" />

//           <p className="vandana-subcaption">
//             Invoking the auspicious blessings of Lord Ganesha
//           </p>
//         </div>

//         {/* Interactive Closed Royal Wedding Envelope on the Side */}
//         <aside className="envelope-dock" aria-label="Wedding Invitation Envelope">
//           <p className="envelope-dock__eyebrow">Royal Invitation</p>

//           <div className={`envelope-shell envelope-shell--${envelopeState}`}>
//             <div className="envelope-pulse-halo" aria-hidden="true" />

//             <button
//               ref={envelopeBtnRef}
//               type="button"
//               className="wedding-envelope"
//               onClick={handleEnvelopeClick}
//               disabled={envelopeState !== "closed"}
//               aria-label="Open the wedding invitation envelope"
//             >
//               {/* Back Interior Pocket */}
//               <span className="envelope-back" aria-hidden="true" />

//               {/* Peek of the Invitation Card Sliding Upward on Click */}
//               <span className="envelope-card-peek" aria-hidden="true">
//                 <span className="envelope-card-peek__border">
//                   <span className="envelope-card-peek__hindi">शुभ विवाह</span>
//                   <span className="envelope-card-peek__names">
//                     Nandani &amp; Aditya
//                   </span>
//                 </span>
//               </span>

//               {/* Envelope Lower Side & Front V-Pocket Folds */}
//               <span className="envelope-front" aria-hidden="true">
//                 <svg
//                   className="envelope-front__svg"
//                   viewBox="0 0 320 210"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient id="envLeft" x1="0" y1="0" x2="170" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#5e1324" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient id="envRight" x1="320" y1="0" x2="150" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#651527" />
//                       <stop offset="100%" stopColor="#320711" />
//                     </linearGradient>
//                     <linearGradient id="envBottom" x1="160" y1="92" x2="160" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#4f0f1e" />
//                       <stop offset="100%" stopColor="#2b060f" />
//                     </linearGradient>
//                     <linearGradient id="envGoldEdge" x1="0" y1="0" x2="320" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#9c722e" />
//                       <stop offset="50%" stopColor="#f3dfa6" />
//                       <stop offset="100%" stopColor="#9c722e" />
//                     </linearGradient>
//                   </defs>
//                   {/* Left fold */}
//                   <path d="M0 0 L160 112 L0 210 Z" fill="url(#envLeft)" />
//                   {/* Right fold */}
//                   <path d="M320 0 L160 112 L320 210 Z" fill="url(#envRight)" />
//                   {/* Bottom fold */}
//                   <path
//                     d="M0 210 L160 100 L320 210 Z"
//                     fill="url(#envBottom)"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="1.6"
//                   />
//                   {/* Outer gilded hairline border */}
//                   <rect
//                     x="1"
//                     y="1"
//                     width="318"
//                     height="208"
//                     rx="4"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="2"
//                   />
//                 </svg>
//               </span>

//               {/* Top Hinged Envelope Flap (3D RotateX Open) */}
//               <span className="envelope-flap" aria-hidden="true">
//                 <svg
//                   className="envelope-flap__svg"
//                   viewBox="0 0 320 128"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient id="envFlapGrad" x1="160" y1="0" x2="160" y2="128" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#6f192d" />
//                       <stop offset="58%" stopColor="#4c0f1e" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient id="envFlapGold" x1="0" y1="0" x2="320" y2="128" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#a07428" />
//                       <stop offset="50%" stopColor="#f6e6b8" />
//                       <stop offset="100%" stopColor="#a07428" />
//                     </linearGradient>
//                   </defs>
//                   <path
//                     d="M2 2 H318 L160 122 Z"
//                     fill="url(#envFlapGrad)"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="2"
//                   />
//                   <path
//                     d="M22 10 H298 L160 110 Z"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="0.9"
//                     strokeDasharray="4 5"
//                     opacity="0.72"
//                   />
//                 </svg>
//               </span>

//               {/* Antique-Gold Wax Seal */}
//               <span className="envelope-seal" aria-hidden="true">
//                 <WaxSealMonogram />
//               </span>
//             </button>
//           </div>

//           <p className="envelope-dock__hint">
//             <Sparkles size={13} aria-hidden="true" />
//             <span>
//               {envelopeState === "closed"
//                 ? "Click the envelope to open"
//                 : "Opening your invitation..."}
//             </span>
//           </p>
//         </aside>
//       </section>

//       {/* Full-Screen Expanding Card Portal Emerging from Envelope */}
//       {envelopeState === "expanding" && portalRect && (
//         <div
//           className={`expanding-card-portal ${
//             portalExpanded ? "expanding-card-portal--full" : ""
//           }`}
//           style={{
//             "--portal-top": `${portalRect.top}px`,
//             "--portal-left": `${portalRect.left}px`,
//             "--portal-width": `${portalRect.width}px`,
//             "--portal-height": `${portalRect.height}px`,
//           }}
//           aria-hidden="true"
//         >
//           <div className="expanding-card-portal__inner">
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tr" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--bl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--br" />

//             <p className="expanding-card-portal__invocation">॥ श्री गणेशाय नमः ॥</p>
//             <p className="expanding-card-portal__hindi">शुभ विवाह</p>
//             <RoyalDivider className="expanding-card-portal__divider" />
//             <p className="expanding-card-portal__couple">Nandani Weds Aditya</p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

// export default GaneshVandana;

// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, Sparkles } from "lucide-react";
// import GaneshaEmblem from "./GaneshaEmblem";
// import RosePetals from "./RosePetals";
// import { CornerFiligree, MandalaHalo, RoyalDivider } from "./RoyalOrnaments";
// import "./GaneshVandana.css";

// const SLIDE_OUT_MS = 950;
// const EXPAND_DURATION_MS = 980;

// function WaxSealMonogram() {
//   return (
//     <svg
//       className="envelope-seal__svg"
//       viewBox="0 0 80 80"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <defs>
//         <radialGradient id="sealGold" cx="35%" cy="30%" r="72%">
//           <stop offset="0%" stopColor="#fff0c8" />
//           <stop offset="45%" stopColor="#d9b465" />
//           <stop offset="82%" stopColor="#a07428" />
//           <stop offset="100%" stopColor="#724f16" />
//         </radialGradient>
//       </defs>
//       <circle cx="40" cy="40" r="36" fill="url(#sealGold)" />
//       <circle
//         cx="40"
//         cy="40"
//         r="30"
//         stroke="#5a1122"
//         strokeWidth="1.2"
//         strokeDasharray="3 3"
//         opacity="0.72"
//       />
//       <circle
//         cx="40"
//         cy="40"
//         r="26"
//         stroke="#fff2cb"
//         strokeWidth="0.9"
//         opacity="0.78"
//       />
//       <text
//         x="40"
//         y="46"
//         textAnchor="middle"
//         fill="#4a0f1d"
//         fontFamily="'Cormorant Garamond', Georgia, serif"
//         fontSize="19"
//         fontWeight="700"
//         letterSpacing="1"
//       >
//         N&amp;A
//       </text>
//     </svg>
//   );
// }

// function GaneshVandana({ onBack, onOpenComplete }) {
//   // "closed" | "opening" | "expanding"
//   const [envelopeState, setEnvelopeState] = useState("closed");
//   const [portalRect, setPortalRect] = useState(null);
//   const [portalExpanded, setPortalExpanded] = useState(false);
//   const envelopeBtnRef = useRef(null);
//   const slideTimerRef = useRef(null);
//   const expandTimerRef = useRef(null);
//   const rafRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
//       if (expandTimerRef.current) clearTimeout(expandTimerRef.current);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, []);

//   const handleEnvelopeClick = () => {
//     if (envelopeState !== "closed") return;

//     const prefersReduced =
//       typeof window !== "undefined" &&
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReduced) {
//       onOpenComplete?.();
//       return;
//     }

//     const rect = envelopeBtnRef.current?.getBoundingClientRect();
//     setPortalRect(
//       rect
//         ? {
//             top: rect.top - rect.height * 0.28,
//             left: rect.left + rect.width * 0.06,
//             width: rect.width * 0.88,
//             height: rect.height * 0.92,
//           }
//         : {
//             top: window.innerHeight * 0.35,
//             left: window.innerWidth * 0.35,
//             width: 280,
//             height: 200,
//           },
//     );
//     setEnvelopeState("opening");

//     slideTimerRef.current = setTimeout(() => {
//       setEnvelopeState("expanding");
//       rafRef.current = requestAnimationFrame(() => {
//         rafRef.current = requestAnimationFrame(() => {
//           setPortalExpanded(true);
//         });
//       });

//       expandTimerRef.current = setTimeout(() => {
//         onOpenComplete?.();
//       }, EXPAND_DURATION_MS);
//     }, SLIDE_OUT_MS);
//   };

//   return (
//     <main className={`vandana-page vandana-page--${envelopeState}`}>
//       {/* Palace Ambient Layers */}
//       <div className="vandana-jaali-bg" aria-hidden="true" />
//       <div className="vandana-glow" aria-hidden="true" />
//       <div className="vandana-backdrop-mandala" aria-hidden="true">
//         <MandalaHalo className="vandana-backdrop-mandala__svg" />
//       </div>

//       {/* Subtle Floating Rose Petals & Golden Light Motes (reused) */}
//       <RosePetals />

//       {/* Back to Landing Button */}
//       {onBack && (
//         <button
//           type="button"
//           className="vandana-back-btn"
//           onClick={onBack}
//           aria-label="Back to landing page"
//         >
//           <ArrowLeft size={15} aria-hidden="true" />
//           <span>Back</span>
//         </button>
//       )}

//       {/* SCREEN 2 & 3 — Ganesh Vandana + Side Interactive Envelope */}
//       <section
//         className="vandana-stage"
//         aria-label="Ganesh Vandana and Royal Wedding Envelope"
//         aria-hidden={envelopeState === "expanding"}
//       >
//         {/* Centerpiece: Lord Ganesha & Sanskrit Shloka */}
//         <div className="vandana-sanctuary">
//           <CornerFiligree className="vandana-corner vandana-corner--tl" />
//           <CornerFiligree className="vandana-corner vandana-corner--tr" />
//           <CornerFiligree className="vandana-corner vandana-corner--bl" />
//           <CornerFiligree className="vandana-corner vandana-corner--br" />

//           <div className="vandana-ganesha">
//             <GaneshaEmblem />
//           </div>

//           <p className="vandana-invocation">॥ श्री गणेशाय नमः ॥</p>

//           <RoyalDivider className="vandana-divider" />

//           <blockquote className="vandana-shloka" lang="sa">
//             <p>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।</p>
//             <p>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
//           </blockquote>

//           <RoyalDivider className="vandana-divider vandana-divider--sm" />

//           <p className="vandana-subcaption">
//             Invoking the auspicious blessings of Lord Ganesha
//           </p>
//         </div>

//         {/* Interactive Closed Royal Wedding Envelope on the Side */}
//         <aside
//           className="envelope-dock"
//           aria-label="Wedding Invitation Envelope"
//         >
//           <p className="envelope-dock__eyebrow">Royal Invitation</p>

//           <div className={`envelope-shell envelope-shell--${envelopeState}`}>
//             <div className="envelope-pulse-halo" aria-hidden="true" />

//             <button
//               ref={envelopeBtnRef}
//               type="button"
//               className="wedding-envelope"
//               onClick={handleEnvelopeClick}
//               disabled={envelopeState !== "closed"}
//               aria-label="Open the wedding invitation envelope"
//             >
//               {/* Back Interior Pocket */}
//               <span className="envelope-back" aria-hidden="true" />

//               {/* Peek of the Invitation Card Sliding Upward on Click */}
//               <span className="envelope-card-peek" aria-hidden="true">
//                 <span className="envelope-card-peek__border">
//                   <span className="envelope-card-peek__hindi">शुभ विवाह</span>
//                   <span className="envelope-card-peek__names">
//                     Nandani &amp; Aditya
//                   </span>
//                 </span>
//               </span>

//               {/* Envelope Lower Side & Front V-Pocket Folds */}
//               <span className="envelope-front" aria-hidden="true">
//                 <svg
//                   className="envelope-front__svg"
//                   viewBox="0 0 320 210"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient
//                       id="envLeft"
//                       x1="0"
//                       y1="0"
//                       x2="170"
//                       y2="210"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#5e1324" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient
//                       id="envRight"
//                       x1="320"
//                       y1="0"
//                       x2="150"
//                       y2="210"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#651527" />
//                       <stop offset="100%" stopColor="#320711" />
//                     </linearGradient>
//                     <linearGradient
//                       id="envBottom"
//                       x1="160"
//                       y1="92"
//                       x2="160"
//                       y2="210"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#4f0f1e" />
//                       <stop offset="100%" stopColor="#2b060f" />
//                     </linearGradient>
//                     <linearGradient
//                       id="envGoldEdge"
//                       x1="0"
//                       y1="0"
//                       x2="320"
//                       y2="210"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#9c722e" />
//                       <stop offset="50%" stopColor="#f3dfa6" />
//                       <stop offset="100%" stopColor="#9c722e" />
//                     </linearGradient>
//                   </defs>
//                   {/* Left fold */}
//                   <path d="M0 0 L160 112 L0 210 Z" fill="url(#envLeft)" />
//                   {/* Right fold */}
//                   <path d="M320 0 L160 112 L320 210 Z" fill="url(#envRight)" />
//                   {/* Bottom fold */}
//                   <path
//                     d="M0 210 L160 100 L320 210 Z"
//                     fill="url(#envBottom)"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="1.6"
//                   />
//                   {/* Outer gilded hairline border */}
//                   <rect
//                     x="1"
//                     y="1"
//                     width="318"
//                     height="208"
//                     rx="4"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="2"
//                   />
//                 </svg>
//               </span>

//               {/* Top Hinged Envelope Flap (3D RotateX Open) */}
//               <span className="envelope-flap" aria-hidden="true">
//                 <svg
//                   className="envelope-flap__svg"
//                   viewBox="0 0 320 128"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient
//                       id="envFlapGrad"
//                       x1="160"
//                       y1="0"
//                       x2="160"
//                       y2="128"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#6f192d" />
//                       <stop offset="58%" stopColor="#4c0f1e" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient
//                       id="envFlapGold"
//                       x1="0"
//                       y1="0"
//                       x2="320"
//                       y2="128"
//                       gradientUnits="userSpaceOnUse"
//                     >
//                       <stop offset="0%" stopColor="#a07428" />
//                       <stop offset="50%" stopColor="#f6e6b8" />
//                       <stop offset="100%" stopColor="#a07428" />
//                     </linearGradient>
//                   </defs>
//                   <path
//                     d="M2 2 H318 L160 122 Z"
//                     fill="url(#envFlapGrad)"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="2"
//                   />
//                   <path
//                     d="M22 10 H298 L160 110 Z"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="0.9"
//                     strokeDasharray="4 5"
//                     opacity="0.72"
//                   />
//                 </svg>
//               </span>

//               {/* Antique-Gold Wax Seal */}
//               <span className="envelope-seal" aria-hidden="true">
//                 <WaxSealMonogram />
//               </span>
//             </button>
//           </div>

//           <p className="envelope-dock__hint">
//             <Sparkles size={13} aria-hidden="true" />
//             <span>
//               {envelopeState === "closed"
//                 ? "Click the envelope to open"
//                 : "Opening your invitation..."}
//             </span>
//           </p>
//         </aside>
//       </section>

//       {/* Full-Screen Expanding Card Portal Emerging from Envelope */}
//       {envelopeState === "expanding" && portalRect && (
//         <div
//           className={`expanding-card-portal ${
//             portalExpanded ? "expanding-card-portal--full" : ""
//           }`}
//           style={{
//             "--portal-top": `${portalRect.top}px`,
//             "--portal-left": `${portalRect.left}px`,
//             "--portal-width": `${portalRect.width}px`,
//             "--portal-height": `${portalRect.height}px`,
//           }}
//           aria-hidden="true"
//         >
//           <div className="expanding-card-portal__inner">
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tr" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--bl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--br" />

//             <p className="expanding-card-portal__invocation">
//               ॥ श्री गणेशाय नमः ॥
//             </p>
//             <p className="expanding-card-portal__hindi">शुभ विवाह</p>
//             <RoyalDivider className="expanding-card-portal__divider" />
//             <p className="expanding-card-portal__couple">Nandani Weds Aditya</p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

// export default GaneshVandana;

// import { useEffect, useRef, useState } from "react";
// import { ArrowLeft, Sparkles } from "lucide-react";
// import GaneshaEmblem from "./GaneshaEmblem";
// import RosePetals from "./RosePetals";
// import { CornerFiligree, MandalaHalo, RoyalDivider } from "./RoyalOrnaments";
// import "./GaneshVandana.css";

// const SLIDE_OUT_MS = 950;
// const EXPAND_DURATION_MS = 980;

// function WaxSealMonogram() {
//   return (
//     <svg
//       className="envelope-seal__svg"
//       viewBox="0 0 80 80"
//       fill="none"
//       xmlns="http://www.w3.org/2000/svg"
//       aria-hidden="true"
//     >
//       <defs>
//         <radialGradient id="sealGold" cx="35%" cy="30%" r="72%">
//           <stop offset="0%" stopColor="#fff0c8" />
//           <stop offset="45%" stopColor="#d9b465" />
//           <stop offset="82%" stopColor="#a07428" />
//           <stop offset="100%" stopColor="#724f16" />
//         </radialGradient>
//       </defs>
//       <circle cx="40" cy="40" r="36" fill="url(#sealGold)" />
//       <circle
//         cx="40"
//         cy="40"
//         r="30"
//         stroke="#5a1122"
//         strokeWidth="1.2"
//         strokeDasharray="3 3"
//         opacity="0.72"
//       />
//       <circle cx="40" cy="40" r="26" stroke="#fff2cb" strokeWidth="0.9" opacity="0.78" />
//       <text
//         x="40"
//         y="46"
//         textAnchor="middle"
//         fill="#4a0f1d"
//         fontFamily="'Cormorant Garamond', Georgia, serif"
//         fontSize="19"
//         fontWeight="700"
//         letterSpacing="1"
//       >
//         N&amp;A
//       </text>
//     </svg>
//   );
// }

// function GaneshVandana({ onBack, onOpenComplete }) {
//   // "closed" | "opening" | "expanding"
//   const [envelopeState, setEnvelopeState] = useState("closed");
//   const [portalRect, setPortalRect] = useState(null);
//   const [portalExpanded, setPortalExpanded] = useState(false);
//   const envelopeBtnRef = useRef(null);
//   const slideTimerRef = useRef(null);
//   const expandTimerRef = useRef(null);
//   const rafRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
//       if (expandTimerRef.current) clearTimeout(expandTimerRef.current);
//       if (rafRef.current) cancelAnimationFrame(rafRef.current);
//     };
//   }, []);

//   const handleEnvelopeClick = () => {
//     if (envelopeState !== "closed") return;

//     const prefersReduced =
//       typeof window !== "undefined" &&
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

//     if (prefersReduced) {
//       onOpenComplete?.();
//       return;
//     }

//     const rect = envelopeBtnRef.current?.getBoundingClientRect();
//     setPortalRect(
//       rect
//         ? {
//             top: rect.top - rect.height * 0.28,
//             left: rect.left + rect.width * 0.06,
//             width: rect.width * 0.88,
//             height: rect.height * 0.92,
//           }
//         : {
//             top: window.innerHeight * 0.35,
//             left: window.innerWidth * 0.35,
//             width: 280,
//             height: 200,
//           },
//     );
//     setEnvelopeState("opening");

//     slideTimerRef.current = setTimeout(() => {
//       setEnvelopeState("expanding");
//       rafRef.current = requestAnimationFrame(() => {
//         rafRef.current = requestAnimationFrame(() => {
//           setPortalExpanded(true);
//         });
//       });

//       expandTimerRef.current = setTimeout(() => {
//         onOpenComplete?.();
//       }, EXPAND_DURATION_MS);
//     }, SLIDE_OUT_MS);
//   };

//   return (
//     <main className={`vandana-page vandana-page--${envelopeState}`}>
//       {/* Palace Ambient Layers */}
//       <div className="vandana-jaali-bg" aria-hidden="true" />
//       <div className="vandana-glow" aria-hidden="true" />
//       <div className="vandana-backdrop-mandala" aria-hidden="true">
//         <MandalaHalo className="vandana-backdrop-mandala__svg" />
//       </div>

//       {/* Subtle Floating Rose Petals & Golden Light Motes (reused) */}
//       <RosePetals />

//       {/* Back to Landing Button */}
//       {onBack && (
//         <button
//           type="button"
//           className="vandana-back-btn"
//           onClick={onBack}
//           aria-label="Back to landing page"
//         >
//           <ArrowLeft size={15} aria-hidden="true" />
//           <span>Back</span>
//         </button>
//       )}

//       {/* SCREEN 2 & 3 — Ganesh Vandana + Side Interactive Envelope */}
//       <section
//         className="vandana-stage"
//         aria-label="Ganesh Vandana and Royal Wedding Envelope"
//         aria-hidden={envelopeState === "expanding"}
//       >
//         {/* Centerpiece: Lord Ganesha & Sanskrit Shloka */}
//         <div className="vandana-sanctuary">
//           <CornerFiligree className="vandana-corner vandana-corner--tl" />
//           <CornerFiligree className="vandana-corner vandana-corner--tr" />
//           <CornerFiligree className="vandana-corner vandana-corner--bl" />
//           <CornerFiligree className="vandana-corner vandana-corner--br" />

//           <div className="vandana-ganesha">
//             <GaneshaEmblem />
//           </div>

//           <p className="vandana-invocation">॥ श्री गणेशाय नमः ॥</p>

//           <RoyalDivider className="vandana-divider" />

//           <blockquote className="vandana-shloka" lang="sa">
//             <p>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।</p>
//             <p>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
//           </blockquote>

//           <RoyalDivider className="vandana-divider vandana-divider--sm" />

//           <p className="vandana-subcaption">
//             Invoking the auspicious blessings of Lord Ganesha
//           </p>
//         </div>

//         {/* Interactive Closed Royal Wedding Envelope on the Side */}
//         <aside className="envelope-dock" aria-label="Wedding Invitation Envelope">
//           <p className="envelope-dock__eyebrow">Royal Invitation</p>

//           <div className={`envelope-shell envelope-shell--${envelopeState}`}>
//             <div className="envelope-pulse-halo" aria-hidden="true" />

//             <button
//               ref={envelopeBtnRef}
//               type="button"
//               className="wedding-envelope"
//               onClick={handleEnvelopeClick}
//               disabled={envelopeState !== "closed"}
//               aria-label="Open the wedding invitation envelope"
//             >
//               {/* Back Interior Pocket */}
//               <span className="envelope-back" aria-hidden="true" />

//               {/* Peek of the Invitation Card Sliding Upward on Click */}
//               <span className="envelope-card-peek" aria-hidden="true">
//                 <span className="envelope-card-peek__border">
//                   <span className="envelope-card-peek__hindi">शुभ विवाह</span>
//                   <span className="envelope-card-peek__names">
//                     Nandani &amp; Aditya
//                   </span>
//                 </span>
//               </span>

//               {/* Envelope Lower Side & Front V-Pocket Folds */}
//               <span className="envelope-front" aria-hidden="true">
//                 <svg
//                   className="envelope-front__svg"
//                   viewBox="0 0 320 210"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient id="envLeft" x1="0" y1="0" x2="170" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#5e1324" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient id="envRight" x1="320" y1="0" x2="150" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#651527" />
//                       <stop offset="100%" stopColor="#320711" />
//                     </linearGradient>
//                     <linearGradient id="envBottom" x1="160" y1="92" x2="160" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#4f0f1e" />
//                       <stop offset="100%" stopColor="#2b060f" />
//                     </linearGradient>
//                     <linearGradient id="envGoldEdge" x1="0" y1="0" x2="320" y2="210" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#9c722e" />
//                       <stop offset="50%" stopColor="#f3dfa6" />
//                       <stop offset="100%" stopColor="#9c722e" />
//                     </linearGradient>
//                   </defs>
//                   {/* Left fold */}
//                   <path d="M0 0 L160 112 L0 210 Z" fill="url(#envLeft)" />
//                   {/* Right fold */}
//                   <path d="M320 0 L160 112 L320 210 Z" fill="url(#envRight)" />
//                   {/* Bottom fold */}
//                   <path
//                     d="M0 210 L160 100 L320 210 Z"
//                     fill="url(#envBottom)"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="1.6"
//                   />
//                   {/* Outer gilded hairline border */}
//                   <rect
//                     x="1"
//                     y="1"
//                     width="318"
//                     height="208"
//                     rx="4"
//                     stroke="url(#envGoldEdge)"
//                     strokeWidth="2"
//                   />
//                 </svg>
//               </span>

//               {/* Top Hinged Envelope Flap (3D RotateX Open) */}
//               <span className="envelope-flap" aria-hidden="true">
//                 <svg
//                   className="envelope-flap__svg"
//                   viewBox="0 0 320 128"
//                   preserveAspectRatio="none"
//                   fill="none"
//                   xmlns="http://www.w3.org/2000/svg"
//                 >
//                   <defs>
//                     <linearGradient id="envFlapGrad" x1="160" y1="0" x2="160" y2="128" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#6f192d" />
//                       <stop offset="58%" stopColor="#4c0f1e" />
//                       <stop offset="100%" stopColor="#350812" />
//                     </linearGradient>
//                     <linearGradient id="envFlapGold" x1="0" y1="0" x2="320" y2="128" gradientUnits="userSpaceOnUse">
//                       <stop offset="0%" stopColor="#a07428" />
//                       <stop offset="50%" stopColor="#f6e6b8" />
//                       <stop offset="100%" stopColor="#a07428" />
//                     </linearGradient>
//                   </defs>
//                   <path
//                     d="M2 2 H318 L160 122 Z"
//                     fill="url(#envFlapGrad)"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="2"
//                   />
//                   <path
//                     d="M22 10 H298 L160 110 Z"
//                     stroke="url(#envFlapGold)"
//                     strokeWidth="0.9"
//                     strokeDasharray="4 5"
//                     opacity="0.72"
//                   />
//                 </svg>
//               </span>

//               {/* Antique-Gold Wax Seal */}
//               <span className="envelope-seal" aria-hidden="true">
//                 <WaxSealMonogram />
//               </span>
//             </button>
//           </div>

//           <p className="envelope-dock__hint">
//             <Sparkles size={13} aria-hidden="true" />
//             <span>
//               {envelopeState === "closed"
//                 ? "Click the envelope to open"
//                 : "Opening your invitation..."}
//             </span>
//           </p>
//         </aside>
//       </section>

//       {/* Full-Screen Expanding Card Portal Emerging from Envelope */}
//       {envelopeState === "expanding" && portalRect && (
//         <div
//           className={`expanding-card-portal ${
//             portalExpanded ? "expanding-card-portal--full" : ""
//           }`}
//           style={{
//             "--portal-top": `${portalRect.top}px`,
//             "--portal-left": `${portalRect.left}px`,
//             "--portal-width": `${portalRect.width}px`,
//             "--portal-height": `${portalRect.height}px`,
//           }}
//           aria-hidden="true"
//         >
//           <div className="expanding-card-portal__inner">
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tr" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--bl" />
//             <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--br" />

//             <p className="expanding-card-portal__invocation">॥ श्री गणेशाय नमः ॥</p>
//             <p className="expanding-card-portal__hindi">शुभ विवाह</p>
//             <RoyalDivider className="expanding-card-portal__divider" />
//             <p className="expanding-card-portal__couple">Nandani Weds Aditya</p>
//           </div>
//         </div>
//       )}
//     </main>
//   );
// }

// export default GaneshVandana;

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";
import GaneshaEmblem from "./GaneshaEmblem";
import RosePetals from "./RosePetals";
import { CornerFiligree, MandalaHalo, RoyalDivider } from "./RoyalOrnaments";
import "./GaneshVandana.css";

const SLIDE_OUT_MS = 950;
const EXPAND_DURATION_MS = 980;

function WaxSealMonogram() {
  return (
    <svg
      className="envelope-seal__svg"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sealGold" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#fff0c8" />
          <stop offset="45%" stopColor="#d9b465" />
          <stop offset="82%" stopColor="#a07428" />
          <stop offset="100%" stopColor="#724f16" />
        </radialGradient>
      </defs>
      <circle cx="40" cy="40" r="36" fill="url(#sealGold)" />
      <circle
        cx="40"
        cy="40"
        r="30"
        stroke="#5a1122"
        strokeWidth="1.2"
        strokeDasharray="3 3"
        opacity="0.72"
      />
      <circle
        cx="40"
        cy="40"
        r="26"
        stroke="#fff2cb"
        strokeWidth="0.9"
        opacity="0.78"
      />
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#4a0f1d"
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="19"
        fontWeight="700"
        letterSpacing="1"
      >
        N&amp;A
      </text>
    </svg>
  );
}

function GaneshVandana({ onBack, onOpenComplete }) {
  // "closed" | "opening" | "expanding"
  const [envelopeState, setEnvelopeState] = useState("closed");
  const [portalRect, setPortalRect] = useState(null);
  const [portalExpanded, setPortalExpanded] = useState(false);
  const envelopeBtnRef = useRef(null);
  const slideTimerRef = useRef(null);
  const expandTimerRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    return () => {
      if (slideTimerRef.current) clearTimeout(slideTimerRef.current);
      if (expandTimerRef.current) clearTimeout(expandTimerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleEnvelopeClick = () => {
    if (envelopeState !== "closed") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      onOpenComplete?.();
      return;
    }

    const rect = envelopeBtnRef.current?.getBoundingClientRect();
    setPortalRect(
      rect
        ? {
            top: rect.top - rect.height * 0.28,
            left: rect.left + rect.width * 0.06,
            width: rect.width * 0.88,
            height: rect.height * 0.92,
          }
        : {
            top: window.innerHeight * 0.35,
            left: window.innerWidth * 0.35,
            width: 280,
            height: 200,
          },
    );
    setEnvelopeState("opening");

    slideTimerRef.current = setTimeout(() => {
      setEnvelopeState("expanding");
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = requestAnimationFrame(() => {
          setPortalExpanded(true);
        });
      });

      expandTimerRef.current = setTimeout(() => {
        onOpenComplete?.();
      }, EXPAND_DURATION_MS);
    }, SLIDE_OUT_MS);
  };

  return (
    <main className={`vandana-page vandana-page--${envelopeState}`}>
      {/* Palace Ambient Layers */}
      <div className="vandana-jaali-bg" aria-hidden="true" />
      <div className="vandana-glow" aria-hidden="true" />
      <div className="vandana-backdrop-mandala" aria-hidden="true">
        <MandalaHalo className="vandana-backdrop-mandala__svg" />
      </div>

      {/* Subtle Floating Rose Petals & Golden Light Motes (reused) */}
      <RosePetals />

      {/* Back to Landing Button */}
      {onBack && (
        <button
          type="button"
          className="vandana-back-btn"
          onClick={onBack}
          aria-label="Back to landing page"
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back</span>
        </button>
      )}

      {/* SCREEN 2 & 3 — Ganesh Vandana + Side Interactive Envelope */}
      <section
        className="vandana-stage"
        aria-label="Ganesh Vandana and Royal Wedding Envelope"
        aria-hidden={envelopeState === "expanding"}
      >
        {/* Centerpiece: Lord Ganesha & Sanskrit Shloka */}
        <div className="vandana-sanctuary">
          <CornerFiligree className="vandana-corner vandana-corner--tl" />
          <CornerFiligree className="vandana-corner vandana-corner--tr" />
          <CornerFiligree className="vandana-corner vandana-corner--bl" />
          <CornerFiligree className="vandana-corner vandana-corner--br" />

          <div className="vandana-ganesha">
            <GaneshaEmblem />
          </div>

          <p className="vandana-invocation">॥ श्री गणेशाय नमः ॥</p>

          <RoyalDivider className="vandana-divider" />

          <blockquote className="vandana-shloka" lang="sa">
            <p>वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।</p>
            <p>निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥</p>
          </blockquote>

          <RoyalDivider className="vandana-divider vandana-divider--sm" />

          <p className="vandana-subcaption">
            Invoking the auspicious blessings of Lord Ganesha
          </p>
        </div>

        {/* Interactive Closed Royal Wedding Envelope on the Side */}
        <aside
          className="envelope-dock"
          aria-label="Wedding Invitation Envelope"
        >
          <p className="envelope-dock__eyebrow">Royal Invitation</p>

          <div className={`envelope-shell envelope-shell--${envelopeState}`}>
            <div className="envelope-pulse-halo" aria-hidden="true" />

            <button
              ref={envelopeBtnRef}
              type="button"
              className="wedding-envelope"
              onClick={handleEnvelopeClick}
              disabled={envelopeState !== "closed"}
              aria-label="Open the wedding invitation envelope"
            >
              {/* Back Interior Pocket */}
              <span className="envelope-back" aria-hidden="true" />

              {/* Peek of the Invitation Card Sliding Upward on Click */}
              <span className="envelope-card-peek" aria-hidden="true">
                <span className="envelope-card-peek__border">
                  <span className="envelope-card-peek__hindi">शुभ विवाह</span>
                  <span className="envelope-card-peek__names">
                    Nandani &amp; Aditya
                  </span>
                </span>
              </span>

              {/* Envelope Lower Side & Front V-Pocket Folds */}
              <span className="envelope-front" aria-hidden="true">
                <svg
                  className="envelope-front__svg"
                  viewBox="0 0 320 210"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="envLeft"
                      x1="0"
                      y1="0"
                      x2="170"
                      y2="210"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#5e1324" />
                      <stop offset="100%" stopColor="#350812" />
                    </linearGradient>
                    <linearGradient
                      id="envRight"
                      x1="320"
                      y1="0"
                      x2="150"
                      y2="210"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#651527" />
                      <stop offset="100%" stopColor="#320711" />
                    </linearGradient>
                    <linearGradient
                      id="envBottom"
                      x1="160"
                      y1="92"
                      x2="160"
                      y2="210"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#4f0f1e" />
                      <stop offset="100%" stopColor="#2b060f" />
                    </linearGradient>
                    <linearGradient
                      id="envGoldEdge"
                      x1="0"
                      y1="0"
                      x2="320"
                      y2="210"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#9c722e" />
                      <stop offset="50%" stopColor="#f3dfa6" />
                      <stop offset="100%" stopColor="#9c722e" />
                    </linearGradient>
                  </defs>
                  {/* Left fold */}
                  <path d="M0 0 L160 112 L0 210 Z" fill="url(#envLeft)" />
                  {/* Right fold */}
                  <path d="M320 0 L160 112 L320 210 Z" fill="url(#envRight)" />
                  {/* Bottom fold */}
                  <path
                    d="M0 210 L160 100 L320 210 Z"
                    fill="url(#envBottom)"
                    stroke="url(#envGoldEdge)"
                    strokeWidth="1.6"
                  />
                  {/* Outer gilded hairline border */}
                  <rect
                    x="1"
                    y="1"
                    width="318"
                    height="208"
                    rx="4"
                    stroke="url(#envGoldEdge)"
                    strokeWidth="2"
                  />
                </svg>
              </span>

              {/* Top Hinged Envelope Flap (3D RotateX Open) */}
              <span className="envelope-flap" aria-hidden="true">
                <svg
                  className="envelope-flap__svg"
                  viewBox="0 0 320 128"
                  preserveAspectRatio="none"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="envFlapGrad"
                      x1="160"
                      y1="0"
                      x2="160"
                      y2="128"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#6f192d" />
                      <stop offset="58%" stopColor="#4c0f1e" />
                      <stop offset="100%" stopColor="#350812" />
                    </linearGradient>
                    <linearGradient
                      id="envFlapGold"
                      x1="0"
                      y1="0"
                      x2="320"
                      y2="128"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#a07428" />
                      <stop offset="50%" stopColor="#f6e6b8" />
                      <stop offset="100%" stopColor="#a07428" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 2 H318 L160 122 Z"
                    fill="url(#envFlapGrad)"
                    stroke="url(#envFlapGold)"
                    strokeWidth="2"
                  />
                  <path
                    d="M22 10 H298 L160 110 Z"
                    stroke="url(#envFlapGold)"
                    strokeWidth="0.9"
                    strokeDasharray="4 5"
                    opacity="0.72"
                  />
                </svg>
              </span>

              {/* Antique-Gold Wax Seal */}
              <span className="envelope-seal" aria-hidden="true">
                <WaxSealMonogram />
              </span>
            </button>
          </div>

          <p className="envelope-dock__hint">
            <Sparkles size={13} aria-hidden="true" />
            <span>
              {envelopeState === "closed"
                ? "Click the envelope to open"
                : "Opening your invitation..."}
            </span>
          </p>
        </aside>
      </section>

      {/* Full-Screen Expanding Card Portal Emerging from Envelope */}
      {envelopeState === "expanding" && portalRect && (
        <div
          className={`expanding-card-portal ${
            portalExpanded ? "expanding-card-portal--full" : ""
          }`}
          style={{
            "--portal-top": `${portalRect.top}px`,
            "--portal-left": `${portalRect.left}px`,
            "--portal-width": `${portalRect.width}px`,
            "--portal-height": `${portalRect.height}px`,
          }}
          aria-hidden="true"
        >
          <div className="expanding-card-portal__inner">
            <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tl" />
            <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--tr" />
            <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--bl" />
            <CornerFiligree className="expanding-card-portal__corner expanding-card-portal__corner--br" />

            <p className="expanding-card-portal__invocation">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <p className="expanding-card-portal__hindi">शुभ विवाह</p>
            <RoyalDivider className="expanding-card-portal__divider" />
            <p className="expanding-card-portal__couple">Nandani Weds Aditya</p>
          </div>
        </div>
      )}
    </main>
  );
}

export default GaneshVandana;
