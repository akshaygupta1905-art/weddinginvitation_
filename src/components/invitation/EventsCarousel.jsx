// import { useEffect, useRef, useState } from "react";
// import {
//   Calendar,
//   CalendarPlus,
//   Clock,
//   Flower2,
//   Heart,
//   MapPin,
//   Music,
//   Sparkles,
//   Sun,
// } from "lucide-react";

// const EVENT_ICONS = {
//   haldi: Sun,
//   mehendi: Flower2,
//   sangeet: Music,
//   wedding: Heart,
//   reception: Sparkles,
// };

// // Escape special characters for iCalendar format
// function escapeIcsText(value = "") {
//   return String(value)
//     .replace(/\\/g, "\\\\")
//     .replace(/\n/g, "\\n")
//     .replace(/,/g, "\\,")
//     .replace(/;/g, "\\;");
// }

// function downloadIcsFile(event, coupleLabel) {
//   if (!event.calendarStart) return;

//   const cleanTitle = `${coupleLabel} — ${event.title}`;

//   const ics = [
//     "BEGIN:VCALENDAR",
//     "VERSION:2.0",
//     "PRODID:-//Royal Wedding Invitation//EN",
//     "CALSCALE:GREGORIAN",
//     "BEGIN:VEVENT",
//     `UID:${event.id}-${event.calendarStart}@royal-invitation`,
//     `DTSTAMP:${new Date()
//       .toISOString()
//       .replace(/[-:]/g, "")
//       .replace(/\.\d{3}/, "")}`,
//     `DTSTART:${event.calendarStart}`,
//     `DTEND:${event.calendarEnd || event.calendarStart}`,
//     `SUMMARY:${escapeIcsText(cleanTitle)}`,
//     `DESCRIPTION:${escapeIcsText(event.tagline)}`,
//     `LOCATION:${escapeIcsText(event.venue)}`,
//     "END:VEVENT",
//     "END:VCALENDAR",
//   ].join("\r\n");

//   const blob = new Blob([ics], {
//     type: "text/calendar;charset=utf-8",
//   });

//   const url = URL.createObjectURL(blob);
//   const link = document.createElement("a");

//   link.href = url;
//   link.download = `${event.id}-wedding-invitation.ics`;

//   document.body.appendChild(link);
//   link.click();
//   link.remove();

//   // Delay cleanup to allow the browser to begin downloading
//   window.setTimeout(() => URL.revokeObjectURL(url), 1000);
// }

// function UnfoldingEventCard({ event, index, onAddToCalendar }) {
//   const cardRef = useRef(null);

//   const [isUnfolded, setIsUnfolded] = useState(() => {
//     if (typeof window === "undefined") return false;

//     return (
//       !("IntersectionObserver" in window) ||
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
//     );
//   });

//   const Icon = EVENT_ICONS[event.id] || Sparkles;

//   useEffect(() => {
//     const node = cardRef.current;

//     if (!node || isUnfolded) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // bottom < 0: card scroll hokar upar nikal chuka hai
//           if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
//             setIsUnfolded(true);
//             observer.disconnect();
//           }
//         });
//       },
//       { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
//     );

//     observer.observe(node);

//     return () => observer.disconnect();
//   }, [isUnfolded]);

//   return (
//     <div
//       ref={cardRef}
//       className={`event-scroll-item${isUnfolded ? " is-unfolded" : ""}`}
//       style={{
//         "--col-delay": `${index % 2 === 0 ? 0 : 120}ms`,
//       }}
//     >
//       <div
//         className="event-scroll-rod event-scroll-rod--top"
//         aria-hidden="true"
//       />

//       <div className="event-scroll-body">
//         <div className="event-scroll-clip">
//           <div className="event-scroll-inner">
//             <article className={`event-card event-card--${event.accent}`}>
//               <span className="event-card__ornament" aria-hidden="true">
//                 <Icon size={22} />
//               </span>

//               <p className="event-card__hindi">{event.hindiTitle}</p>

//               <h3 className="event-card__title">{event.title}</h3>

//               <p className="event-card__tagline">{event.tagline}</p>

//               <div className="event-card__divider" aria-hidden="true">
//                 ✦ ─── ✦
//               </div>

//               <ul className="event-card__meta">
//                 <li>
//                   <Calendar size={14} aria-hidden="true" />
//                   <span>{event.date}</span>
//                 </li>

//                 <li>
//                   <Clock size={14} aria-hidden="true" />
//                   <span>{event.time}</span>
//                 </li>

//                 <li>
//                   <MapPin size={14} aria-hidden="true" />
//                   <span>{event.venue}</span>
//                 </li>
//               </ul>

//               <button
//                 type="button"
//                 className="event-card__cal-btn"
//                 onClick={() => onAddToCalendar(event)}
//               >
//                 <CalendarPlus size={14} aria-hidden="true" />
//                 <span>Add to Calendar</span>
//               </button>
//             </article>
//           </div>
//         </div>
//       </div>

//       <div
//         className="event-scroll-rod event-scroll-rod--bottom"
//         aria-hidden="true"
//       />
//     </div>
//   );
// }

// function EventsCarousel({ events = [], coupleLabel }) {
//   const [notice, setNotice] = useState("");
//   const noticeTimerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (noticeTimerRef.current) {
//         clearTimeout(noticeTimerRef.current);
//       }
//     };
//   }, []);

//   const showNotice = (message) => {
//     setNotice(message);

//     if (noticeTimerRef.current) {
//       clearTimeout(noticeTimerRef.current);
//     }

//     noticeTimerRef.current = window.setTimeout(() => {
//       setNotice("");
//     }, 3600);
//   };

//   const handleAddToCalendar = (event) => {
//     if (event.calendarStart) {
//       downloadIcsFile(event, coupleLabel);
//       showNotice(`${event.title} calendar invite downloaded.`);
//     } else {
//       showNotice(`${event.title} date & time will be announced soon.`);
//     }
//   };

//   if (!events.length) {
//     return (
//       <p className="events-notice">Wedding events will be announced soon.</p>
//     );
//   }

//   return (
//     <div className="events-scroll-section">
//       <div
//         className="events-unfold-grid"
//         role="region"
//         aria-label="Wedding ceremony cards"
//       >
//         {events.map((event, index) => (
//           <UnfoldingEventCard
//             key={event.id}
//             event={event}
//             index={index}
//             onAddToCalendar={handleAddToCalendar}
//           />
//         ))}
//       </div>

//       <p className="events-notice" role="status" aria-live="polite">
//         {notice}
//       </p>
//     </div>
//   );
// }

// export default EventsCarousel;

// new code

// import { useEffect, useRef, useState } from "react";
// import { CalendarPlus, MapPin } from "lucide-react";
// import { Border, Sparkles, Roll, Defs, Motif } from "./ScrollArt";
// import styles from "./EventsCarousel.module.css";

// // event.id ke hisaab se icon
// const EVENT_LOOK = {
//   haldi: { motif: "banana" },
//   mehendi: { src: "/icons/peacock.webp" },
//   sangeet: { src: "/icons/peacock.webp" },
//   wedding: { motif: "lotus" },
//   reception: { src: "/icons/reception.webp" },
// };

// // Escape special characters for iCalendar format
// function escapeIcsText(value = "") {
//   return String(value)
//     .replace(/\\/g, "\\\\")
//     .replace(/\n/g, "\\n")
//     .replace(/,/g, "\\,")
//     .replace(/;/g, "\\;");
// }

// function downloadIcsFile(event, coupleLabel) {
//   if (!event.calendarStart) return;

//   const cleanTitle = `${coupleLabel} — ${event.title}`;

//   const ics = [
//     "BEGIN:VCALENDAR",
//     "VERSION:2.0",
//     "PRODID:-//Royal Wedding Invitation//EN",
//     "CALSCALE:GREGORIAN",
//     "BEGIN:VEVENT",
//     `UID:${event.id}-${event.calendarStart}@royal-invitation`,
//     `DTSTAMP:${new Date()
//       .toISOString()
//       .replace(/[-:]/g, "")
//       .replace(/\.\d{3}/, "")}`,
//     `DTSTART:${event.calendarStart}`,
//     `DTEND:${event.calendarEnd || event.calendarStart}`,
//     `SUMMARY:${escapeIcsText(cleanTitle)}`,
//     `DESCRIPTION:${escapeIcsText(event.tagline)}`,
//     `LOCATION:${escapeIcsText(event.venue)}`,
//     "END:VEVENT",
//     "END:VCALENDAR",
//   ].join("\r\n");

//   const blob = new Blob([ics], {
//     type: "text/calendar;charset=utf-8",
//   });

//   const url = URL.createObjectURL(blob);
//   const link = document.createElement("a");

//   link.href = url;
//   link.download = `${event.id}-wedding-invitation.ics`;

//   document.body.appendChild(link);
//   link.click();
//   link.remove();

//   // Delay cleanup to allow the browser to begin downloading
//   window.setTimeout(() => URL.revokeObjectURL(url), 1000);
// }

// function UnfoldingEventCard({ event, index, onAddToCalendar }) {
//   const cardRef = useRef(null);

//   const [isUnfolded, setIsUnfolded] = useState(() => {
//     if (typeof window === "undefined") return false;

//     return (
//       !("IntersectionObserver" in window) ||
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
//     );
//   });

//   const look = EVENT_LOOK[event.id] || {};
//   const mapUrl =
//     event.mapUrl ||
//     `https://maps.google.com/?q=${encodeURIComponent(event.venue || "")}`;

//   useEffect(() => {
//     const node = cardRef.current;

//     if (!node || isUnfolded) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // bottom < 0: card scroll hokar upar nikal chuka hai
//           if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
//             setIsUnfolded(true);
//             observer.disconnect();
//           }
//         });
//       },
//       { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
//     );

//     observer.observe(node);

//     return () => observer.disconnect();
//   }, [isUnfolded]);

//   return (
//     <div
//       ref={cardRef}
//       className={`${styles.card} ${isUnfolded ? styles.open : ""}`}
//       style={{ "--delay": `${(index % 3) * 220}ms` }}
//     >
//       <div className={styles.paper}>
//         <Border />
//         <Sparkles />
//         <article className={styles.content}>
//           <Motif
//             kind={look.motif || "lotus"}
//             src={event.motifSrc || look.src}
//           />
//           {event.hindiTitle && (
//             <p className={styles.hindi}>{event.hindiTitle}</p>
//           )}
//           <h3 className={styles.title}>{event.title}</h3>
//           <span className={styles.rule} />
//           <p className={styles.date}>{event.date}</p>
//           <p className={styles.time}>{event.time}</p>
//           <p className={styles.venue}>{event.venue}</p>
//           {event.tagline && <p className={styles.tagline}>{event.tagline}</p>}

//           <div className={styles.actions}>
//             {event.venue && (
//               <a
//                 className={styles.map}
//                 href={mapUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <MapPin size="1.2em" aria-hidden="true" />
//                 VIEW ON MAP
//               </a>
//             )}
//             <button
//               type="button"
//               className={styles.map}
//               onClick={() => onAddToCalendar(event)}
//             >
//               <CalendarPlus size="1.2em" aria-hidden="true" />
//               ADD TO CALENDAR
//             </button>
//           </div>
//         </article>
//       </div>
//       <div className={`${styles.roll} ${styles.rollTop}`}>
//         <Roll />
//       </div>
//       <div className={`${styles.roll} ${styles.rollBottom}`}>
//         <Roll />
//       </div>
//     </div>
//   );
// }

// function EventsCarousel({ events = [], coupleLabel }) {
//   const [notice, setNotice] = useState("");
//   const noticeTimerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (noticeTimerRef.current) {
//         clearTimeout(noticeTimerRef.current);
//       }
//     };
//   }, []);

//   const showNotice = (message) => {
//     setNotice(message);

//     if (noticeTimerRef.current) {
//       clearTimeout(noticeTimerRef.current);
//     }

//     noticeTimerRef.current = window.setTimeout(() => {
//       setNotice("");
//     }, 3600);
//   };

//   const handleAddToCalendar = (event) => {
//     if (event.calendarStart) {
//       downloadIcsFile(event, coupleLabel);
//       showNotice(`${event.title} calendar invite downloaded.`);
//     } else {
//       showNotice(`${event.title} date & time will be announced soon.`);
//     }
//   };

//   if (!events.length) {
//     return (
//       <p className={styles.notice}>Wedding events will be announced soon.</p>
//     );
//   }

//   return (
//     <div className={styles.section}>
//       <Defs />
//       <div className={styles.backdrop} aria-hidden="true" />

//       <div
//         className={styles.grid}
//         role="region"
//         aria-label="Wedding ceremony cards"
//       >
//         {events.map((event, index) => (
//           <UnfoldingEventCard
//             key={event.id}
//             event={event}
//             index={index}
//             onAddToCalendar={handleAddToCalendar}
//           />
//         ))}
//       </div>

//       <p className={styles.notice} role="status" aria-live="polite">
//         {notice}
//       </p>
//     </div>
//   );
// }

// new code

// import { useEffect, useRef, useState } from "react";
// import { CalendarPlus, MapPin } from "lucide-react";

// /* ===== DESIGN (CSS) ===== */
// const CSS = `
// @import url("https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap");

// .se-section { position: relative; width: 100%; box-sizing: border-box; padding: 32px 12px; background: transparent; }
// .se-grid {
//   list-style: none; margin: 0 auto; padding: 0; max-width: 1180px;
//   display: grid; gap: 48px 40px; justify-content: center;
//   grid-template-columns: repeat(3, minmax(0, 360px));
// }
// @media (max-width: 960px) { .se-grid { grid-template-columns: repeat(2, minmax(0, 360px)); gap: 32px 16px; } }
// @media (max-width: 620px) { .se-grid { grid-template-columns: minmax(0, 360px); } }
// .se-card {
//   --dur: 1.8s;
//   --ease: cubic-bezier(.45, .05, .2, 1);
//   position: relative; aspect-ratio: 400 / 650; container-type: inline-size;
//   filter: drop-shadow(0 12px 16px rgb(0 0 0 / .35));
// }
// .se-paper {
//   position: absolute; inset: 4% 6% 4%;
//   background: radial-gradient(ellipse at center, #fffaea 45%, #fbedca 80%, #eed29c);
//   clip-path: inset(0 0 100% 0);
//   transition: clip-path var(--dur) var(--ease) var(--delay);
// }
// .se-art { position: absolute; inset: 0; width: 100%; height: 100%; }
// .se-roll { position: absolute; left: 0; width: 100%; height: 8%; }
// .se-roll svg { display: block; }
// .se-rollTop { top: 0; }
// .se-rollBottom { top: 7%; transition: top var(--dur) var(--ease) var(--delay); }
// .se-content {
//   position: relative; height: 100%; box-sizing: border-box; padding: 0 11cqw;
//   display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
//   color: #6e1b30; font-family: "Cormorant Garamond", Georgia, serif;
//   visibility: hidden; opacity: 0; transform: translateY(10px);
//   transition: opacity .9s, transform .9s, visibility .9s;
// }
// .se-content p { margin: 0; }
// .se-motif { width: 20cqw; height: 17.500cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .65)); }
// .se-title { margin: 2cqw 0 0; max-width: 68cqw; font: 400 10cqw/1.15 "Alex Brush", cursive; -webkit-text-stroke: .2cqw currentColor; text-wrap: balance; }
// .se-rule { width: 14cqw; height: 2px; margin: 3cqw 0 4cqw; background: linear-gradient(90deg, transparent, #c99f3f, transparent); }
// .se-date { font-size: 4.2cqw; letter-spacing: .18em; text-transform: uppercase; }
// .se-time { font: 700 4.8cqw/1.8 system-ui, sans-serif; letter-spacing: .06em; }
// .se-venue { font-size: 4.4cqw; font-style: italic; color: #3d2a22; }
// .se-map {
//   display: inline-flex; align-items: center; gap: .6em; margin-top: 4cqw; padding: 2.8cqw 5cqw;
//   border: 1px solid #d6b45f; border-radius: 99px; background: #f7e5b8; color: inherit;
//   font: 700 3.7cqw system-ui, sans-serif; letter-spacing: .1em; text-decoration: none;
//   box-shadow: 0 2px 6px rgb(120 80 20 / .2);
// }
// .se-map:hover { background: #f2d998; }
// .se-map:focus-visible { outline: 2px solid #6e1b30; outline-offset: 3px; }
// .se-open .se-paper { clip-path: inset(0); }
// .se-open .se-rollBottom { top: 92%; }
// .se-open .se-content { visibility: visible; opacity: 1; transform: none; transition-delay: calc(var(--delay) + 1.1s); }
// @media (prefers-reduced-motion: reduce) {
//   .se-paper, .se-rollBottom, .se-content { transition: none !important; }
// }
// .se-sparks { position: absolute; inset: 0; pointer-events: none; }
// .se-sparks span {
//   position: absolute; width: 5cqw; height: 5cqw; margin: -2.5cqw;
//   background: radial-gradient(circle, #fff 0 12%, #ffd45e 40%, #c8912a);
//   clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%);
//   opacity: .35; animation: se-twinkle 2.6s ease-in-out infinite;
// }
// @keyframes se-twinkle { 0%, 100% { opacity: .15; transform: scale(.5) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
// @media (prefers-reduced-motion: reduce) { .se-sparks span { animation: none; } }
// .se-motifImg { width: 24cqw; height: 17.5cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .55)); }
// .se-content .se-hindi { font-size: 4cqw; margin-top: 1cqw; }
// .se-content .se-title { margin-top: 0; max-width: 64cqw; font-size: 8.6cqw; line-height: 1.1; }
// .se-content .se-rule { margin: 2cqw 0; flex: none; }
// .se-content .se-date { font-size: 3.5cqw; letter-spacing: .06em; }
// .se-content .se-time { font-size: 4.2cqw; line-height: 1.5; }
// .se-content .se-venue { font-size: 4cqw; line-height: 1.2; }
// .se-content .se-tagline { margin-top: 1.5cqw; max-width: 62cqw; font-size: 3.6cqw; line-height: 1.25; color: #6b4a3a; }
// .se-content .se-motif, .se-content .se-motifImg { height: 15cqw; flex: none; }
// .se-actions { display: flex; flex-direction: column; align-items: center; gap: 1.8cqw; margin-top: 2.5cqw; }
// .se-actions .se-map { margin: 0; padding: 2cqw 4cqw; font-size: 3.2cqw; cursor: pointer; line-height: 1.2; }
// .se-notice { margin: 24px 0 0; min-height: 1.5em; text-align: center; color: #f7e5b8; }

// /* khula layout */
// .se-grid { gap: 72px 56px; }
// .se-card { aspect-ratio: 400 / 690; }
// .se-content .se-title { font-size: 10.5cqw; margin-top: 1cqw; }
// .se-content .se-rule { margin: 3cqw 0; }
// .se-content .se-date { font-size: 3.8cqw; color: #6e1b30; font-weight: 700; }
// .se-content .se-time { margin-top: 1cqw; }
// .se-content .se-venue { margin-top: .5cqw; }
// .se-content .se-tagline { margin-top: 2.5cqw; }
// .se-actions { margin-top: 4cqw; gap: 2.5cqw; }
// @media (max-width: 960px) { .se-grid { gap: 48px 24px; } }
// `;

// const styles = {
//   actions: "se-actions",
//   art: "se-art",
//   backdrop: "se-backdrop",
//   card: "se-card",
//   content: "se-content",
//   date: "se-date",
//   grid: "se-grid",
//   hindi: "se-hindi",
//   map: "se-map",
//   motif: "se-motif",
//   motifImg: "se-motifImg",
//   notice: "se-notice",
//   open: "se-open",
//   paper: "se-paper",
//   roll: "se-roll",
//   rollBottom: "se-rollBottom",
//   rollTop: "se-rollTop",
//   rule: "se-rule",
//   section: "se-section",
//   sparks: "se-sparks",
//   tagline: "se-tagline",
//   time: "se-time",
//   title: "se-title",
//   venue: "se-venue",
// };

// function Lotus({ x, y, s = 1, r = 0 }) {
//   const petal = "M0 2C-8 -5 -9 -18 0 -28C9 -18 8 -5 0 2Z";
//   const layer = (angles, fill, k) =>
//     angles.map((a) => (
//       <g key={`${a}-${k}`} transform={`rotate(${a}) scale(${k})`}>
//         <path d={petal} fill={fill} stroke="url(#se-gold)" strokeWidth="1.1" />
//         <path
//           d="M0 -3Q-1 -13 0 -22"
//           fill="none"
//           stroke="#d98591"
//           strokeWidth=".5"
//         />
//       </g>
//     ));
//   return (
//     <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//       <circle cy="-10" r="30" fill="url(#se-glow)" />
//       {layer([-84, 84, -58, 58], "url(#se-petal)", 0.95)}
//       {layer([-33, 33, 0], "url(#se-petal)", 1.05)}
//       <ellipse
//         cy="-9"
//         rx="6"
//         ry="3.6"
//         fill="#c9b45c"
//         stroke="#8d7a2e"
//         strokeWidth=".5"
//       />
//       {layer([-68, 68, -30, 30], "url(#se-petal-soft)", 0.68)}
//       <path d="M-16 2Q-6 11 0 4Q6 11 16 2Q6 5 0 3Q-6 5 -16 2Z" fill="#96a066" />
//     </g>
//   );
// }
// const Bud = ({ x, y, r = 0, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//     <path
//       d="M0 0C-9 -4 -8 -13 0 -19C8 -13 9 -4 0 0Z"
//       fill="url(#se-petal)"
//       stroke="#c2616f"
//       strokeWidth=".7"
//     />
//     <path
//       d="M0 2C-7 0 -8 -6 -7 -10C-3 -6 -1 -4 0 0C1 -4 3 -6 7 -10C8 -6 7 0 0 2Z"
//       fill="#96a066"
//     />
//   </g>
// );
// const Leaf = ({ x, y, r, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//     <path
//       d="M0 0C4 -10 16 -10 22 0C16 10 4 10 0 0Z"
//       fill="#b3b07a"
//       stroke="#83854f"
//       strokeWidth=".6"
//     />
//     <path
//       d="M1 0H19M7 0L11 -4M7 0L11 4M13 0L16 -3M13 0L16 3"
//       fill="none"
//       stroke="#7c7f4a"
//       strokeWidth=".45"
//     />
//   </g>
// );
// const Blossom = ({ x, y, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) scale(${s})`}>
//     {[0, 72, 144, 216, 288].map((a) => (
//       <ellipse
//         key={a}
//         cy="-3.2"
//         rx="2.3"
//         ry="3.2"
//         fill="#e89b9c"
//         transform={`rotate(${a})`}
//       />
//     ))}
//     <circle r="1.6" fill="#d9a441" />
//   </g>
// );
// function HalfBorder() {
//   return (
//     <g>
//       {/* top arch and side vines */}
//       <g fill="none" stroke="#c39a58" strokeWidth="1.2" strokeLinecap="round">
//         <path d="M200 50C190 36 172 38 168 48C166 56 178 58 179 50M192 42C160 30 140 60 112 60S80 52 72 80" />
//         <path d="M150 48C140 34 124 36 122 46C121 52 130 54 132 48M100 60C96 46 80 44 74 52" />
//         <path d="M70 92C40 130 68 150 46 188S54 240 42 268C38 280 48 288 53 280" />
//         <path d="M46 120C38 112 40 100 50 100M56 170C68 166 74 176 68 182M48 225C62 228 62 244 54 246" />
//         <path d="M42 400C50 440 38 470 54 505S60 565 110 585S170 578 200 592" />
//         <path d="M54 505C68 500 76 512 68 520M84 572C90 558 106 558 108 568M140 584C146 570 162 570 164 580" />
//       </g>
//       <Leaf x={106} y={62} r={25} s={1.1} />
//       <Leaf x={140} y={52} r={140} s={0.6} />
//       <Leaf x={52} y={140} r={130} s={1.15} />
//       <Leaf x={54} y={152} r={20} s={1.3} />
//       <Leaf x={55} y={120} r={-25} s={0.8} />
//       <Leaf x={46} y={232} r={150} s={0.6} />
//       <Leaf x={50} y={452} r={-30} s={0.9} />
//       <Leaf x={58} y={556} r={-150} s={1.4} />
//       <Leaf x={64} y={570} r={100} s={1.5} />
//       <Leaf x={96} y={582} r={-35} s={1.2} />
//       <Lotus x={68} y={98} s={1.25} r={-18} />
//       <Bud x={56} y={212} r={15} s={1.1} />
//       <Bud x={52} y={492} r={-12} />
//       <Lotus x={72} y={574} s={1.2} r={20} />
//       <Bud x={124} y={588} r={50} s={0.9} />
//       {[
//         [88, 45],
//         [128, 60],
//         [158, 36],
//         [180, 40],
//         [52, 262],
//         [46, 280],
//         [46, 420],
//         [150, 594],
//       ].map(([x, y]) => (
//         <Blossom key={`${x}-${y}`} x={x} y={y} s={1.1} />
//       ))}
//     </g>
//   );
// }
// function Border() {
//   return (
//     <svg
//       className={styles.art}
//       viewBox="0 0 400 650"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//     >
//       <rect
//         x="14"
//         y="14"
//         width="372"
//         height="622"
//         fill="none"
//         stroke="#c9a15b"
//         strokeWidth="2"
//       />
//       <HalfBorder />
//       <g transform="translate(400 0) scale(-1 1)">
//         <HalfBorder />
//       </g>
//       <path
//         d="M200 36C192 46 192 54 200 60C208 54 208 46 200 36ZM200 60V72M188 56Q200 70 212 56"
//         fill="#e6c783"
//         stroke="#b88a45"
//       />
//       <Lotus x={200} y={598} s={1.15} />
//     </svg>
//   );
// }
// function Petals() {
//   return (
//     <>
//       <linearGradient id="se-petal" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#de6f86" />
//         <stop offset=".45" stopColor="#f2aeb4" />
//         <stop offset="1" stopColor="#fce2da" />
//       </linearGradient>
//       <linearGradient id="se-petal-soft" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#e98d9d" />
//         <stop offset="1" stopColor="#fff0ea" />
//       </linearGradient>
//     </>
//   );
// }
// const SPARKS = [
//   [17, 12],
//   [83, 12],
//   [20, 16.5],
//   [80, 16.5],
//   [50, 89],
//   [17, 86],
//   [83, 86],
//   [24, 90],
//   [76, 90],
//   [50, 8],
// ];
// function Sparkles() {
//   return (
//     <div className={styles.sparks} aria-hidden="true">
//       {SPARKS.map(([x, y], i) => (
//         <span
//           key={i}
//           style={{
//             left: `${x}%`,
//             top: `${y}%`,
//             animationDelay: `${(i * 0.43) % 2.6}s`,
//           }}
//         />
//       ))}
//     </div>
//   );
// }
// function Roll() {
//   return (
//     <svg
//       viewBox="0 0 400 52"
//       preserveAspectRatio="none"
//       width="100%"
//       height="100%"
//       aria-hidden="true"
//     >
//       <rect
//         x="24"
//         y="5"
//         width="352"
//         height="42"
//         rx="7"
//         fill="url(#se-paper)"
//         stroke="#b88a45"
//       />
//       {[0, 1].map((side) => (
//         <g
//           key={side}
//           transform={side ? "translate(400 0) scale(-1 1)" : void 0}
//         >
//           <circle cx="9" cy="26" r="8" fill="url(#se-gold)" />
//           <rect
//             x="14"
//             y="14"
//             width="8"
//             height="24"
//             rx="3"
//             fill="url(#se-gold)"
//           />
//           <rect
//             x="21"
//             y="2"
//             width="15"
//             height="48"
//             rx="6"
//             fill="url(#se-gold)"
//             stroke="#8c6228"
//           />
//           <rect
//             x="25"
//             y="5"
//             width="3"
//             height="42"
//             rx="1.5"
//             fill="#fbe7b0"
//             opacity=".8"
//           />
//         </g>
//       ))}
//     </svg>
//   );
// }
// function Defs() {
//   return (
//     <svg
//       width="0"
//       height="0"
//       style={{ position: "absolute" }}
//       aria-hidden="true"
//     >
//       <Petals />
//       <linearGradient id="se-blue" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0" stopColor="#2a8fd0" />
//         <stop offset="1" stopColor="#1a2f7a" />
//       </linearGradient>
//       <linearGradient id="se-cow" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#fffdf6" />
//         <stop offset="1" stopColor="#ecd6b2" />
//       </linearGradient>
//       <linearGradient id="se-green" x1="0" y1="0" x2="1" y2="0">
//         <stop offset="0" stopColor="#2f6b24" />
//         <stop offset="1" stopColor="#7fae3a" />
//       </linearGradient>
//       <radialGradient id="se-glow">
//         <stop offset="0" stopColor="#ffd978" stopOpacity=".75" />
//         <stop offset="1" stopColor="#ffd978" stopOpacity="0" />
//       </radialGradient>
//       <linearGradient id="se-gold" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#f7dfa0" />
//         <stop offset=".5" stopColor="#c8953f" />
//         <stop offset="1" stopColor="#7d5520" />
//       </linearGradient>
//       <linearGradient id="se-paper" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#e6c58c" />
//         <stop offset=".35" stopColor="#fff6dd" />
//         <stop offset="1" stopColor="#d9b374" />
//       </linearGradient>
//     </svg>
//   );
// }
// function Peacock() {
//   const tail = [
//     [2, 8],
//     [8, 12],
//     [14, 16],
//     [6, 18],
//     [13, 23],
//     [20, 24],
//     [12, 30],
//     [19, 33],
//     [26, 33],
//     [18, 39],
//     [25, 40],
//   ];
//   return (
//     <g>
//       <path
//         d="M-4 0C8 -4 20 8 26 20C32 32 32 42 24 46C16 48 12 42 14 36C4 34 -4 18 -4 0Z"
//         fill="#5f7f45"
//       />
//       {tail.map(([x, y]) => (
//         <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
//           <ellipse rx="3" ry="3.6" fill="#c8a94a" />
//           <ellipse rx="1.9" ry="2.3" fill="#2c8a78" />
//           <circle r=".9" fill="#1d3566" />
//         </g>
//       ))}
//       <path
//         d="M-5 -22C-9 -14 -14 -8 -13 0C-12 10 -2 13 5 8C8 3 2 -4 -3 -5C-6 -9 -2 -16 -1 -22Z"
//         fill="#1f4f93"
//       />
//       <path d="M-6 -2C0 -5 9 2 9 10C3 12 -5 8 -6 -2Z" fill="#b7894f" />
//       <path d="M-2 4C3 6 7 9 8 12L1 11Z" fill="#a8452f" />
//       <circle cx="-3.5" cy="-24" r="3.8" fill="#1f4f93" />
//       <circle cx="-4.6" cy="-25" r=".8" fill="#fff" />
//       <path d="M-7 -25L-12 -22L-7 -22Z" fill="#8a6a3a" />
//       <path
//         d="M-3 -28L-5 -35M-2 -28L0 -36M-1 -27L5 -33"
//         stroke="#1f4f93"
//         strokeWidth=".7"
//       />
//       <circle cx="-5" cy="-35" r="1.2" fill="#2c8a78" />
//       <circle cx="0" cy="-36" r="1.2" fill="#2c8a78" />
//       <circle cx="5" cy="-33" r="1.2" fill="#2c8a78" />
//       <path
//         d="M-6 11L-7 22L-10 24M-1 11L0 22L-3 24"
//         fill="none"
//         stroke="#9a7b52"
//         strokeWidth="1.2"
//       />
//     </g>
//   );
// }
// function BananaLeaf() {
//   return (
//     <g>
//       {[
//         [-6, -16, 0.85],
//         [6, 15, 0.75],
//         [0, 0, 1.1],
//       ].map(([x, r, k]) => (
//         <g key={r} transform={`translate(${x} 26) rotate(${r}) scale(${k})`}>
//           <path
//             d="M0 0C-12 -14 -10 -40 1 -56C9 -42 12 -16 0 0Z"
//             fill="#4f7d2f"
//             stroke="#35591f"
//             strokeWidth=".8"
//           />
//           <path
//             d="M0 0Q-1 -28 1 -54"
//             fill="none"
//             stroke="#c3d77d"
//             strokeWidth="1.1"
//           />
//           {[-12, -20, -28, -36, -44].map((y) => (
//             <path
//               key={y}
//               d={`M0 ${y}L-7 ${y - 6}M0 ${y}L7 ${y - 6}`}
//               stroke="#86ab4d"
//               strokeWidth=".6"
//             />
//           ))}
//         </g>
//       ))}
//     </g>
//   );
// }
// function Motif({ kind, src }) {
//   if (src) return <img className={styles.motifImg} src={src} alt="" />;
//   return (
//     <svg className={styles.motif} viewBox="-40 -40 80 70" aria-hidden="true">
//       {kind === "lotus" && <Lotus x={0} y={14} s={1.25} />}
//       {kind === "peacock" && (
//         <g transform="translate(-6 -3) scale(.82)">
//           <Peacock />
//         </g>
//       )}
//       {kind === "banana" && <BananaLeaf />}
//     </svg>
//   );
// }

// /* ===== EVENTS ===== */
// /* ===== PICS (is hisse ko mat chhedna) ===== */
// const PIC_PEACOCK =
//   "data:image/webp;base64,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";
// const PIC_RECEPTION =
//   "data:image/webp;base64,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";

// // event.id ke hisaab se icon
// const EVENT_LOOK = {
//   haldi: { motif: "banana" },
//   mehendi: { motif: "lotus" },
//   sangeet: { src: PIC_PEACOCK },
//   wedding: { motif: "lotus" },
//   reception: { src: PIC_RECEPTION },
// };

// // Escape special characters for iCalendar format
// function escapeIcsText(value = "") {
//   return String(value)
//     .replace(/\\/g, "\\\\")
//     .replace(/\n/g, "\\n")
//     .replace(/,/g, "\\,")
//     .replace(/;/g, "\\;");
// }

// function downloadIcsFile(event, coupleLabel) {
//   if (!event.calendarStart) return;

//   const cleanTitle = `${coupleLabel} — ${event.title}`;

//   const ics = [
//     "BEGIN:VCALENDAR",
//     "VERSION:2.0",
//     "PRODID:-//Royal Wedding Invitation//EN",
//     "CALSCALE:GREGORIAN",
//     "BEGIN:VEVENT",
//     `UID:${event.id}-${event.calendarStart}@royal-invitation`,
//     `DTSTAMP:${new Date()
//       .toISOString()
//       .replace(/[-:]/g, "")
//       .replace(/\.\d{3}/, "")}`,
//     `DTSTART:${event.calendarStart}`,
//     `DTEND:${event.calendarEnd || event.calendarStart}`,
//     `SUMMARY:${escapeIcsText(cleanTitle)}`,
//     `DESCRIPTION:${escapeIcsText(event.tagline)}`,
//     `LOCATION:${escapeIcsText(event.venue)}`,
//     "END:VEVENT",
//     "END:VCALENDAR",
//   ].join("\r\n");

//   const blob = new Blob([ics], {
//     type: "text/calendar;charset=utf-8",
//   });

//   const url = URL.createObjectURL(blob);
//   const link = document.createElement("a");

//   link.href = url;
//   link.download = `${event.id}-wedding-invitation.ics`;

//   document.body.appendChild(link);
//   link.click();
//   link.remove();

//   // Delay cleanup to allow the browser to begin downloading
//   window.setTimeout(() => URL.revokeObjectURL(url), 1000);
// }

// function UnfoldingEventCard({ event, index, onAddToCalendar }) {
//   const cardRef = useRef(null);

//   const [isUnfolded, setIsUnfolded] = useState(() => {
//     if (typeof window === "undefined") return false;

//     return (
//       !("IntersectionObserver" in window) ||
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
//     );
//   });

//   const look = EVENT_LOOK[event.id] || {};
//   const mapUrl =
//     event.mapUrl ||
//     `https://maps.google.com/?q=${encodeURIComponent(event.venue || "")}`;

//   useEffect(() => {
//     const node = cardRef.current;

//     if (!node || isUnfolded) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // bottom < 0: card scroll hokar upar nikal chuka hai
//           if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
//             setIsUnfolded(true);
//             observer.disconnect();
//           }
//         });
//       },
//       { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
//     );

//     observer.observe(node);

//     return () => observer.disconnect();
//   }, [isUnfolded]);

//   return (
//     <div
//       ref={cardRef}
//       className={`${styles.card} ${isUnfolded ? styles.open : ""}`}
//       style={{ "--delay": `${(index % 3) * 220}ms` }}
//     >
//       <div className={styles.paper}>
//         <Border />
//         <Sparkles />
//         <article className={styles.content}>
//           <Motif
//             kind={look.motif || "lotus"}
//             src={event.motifSrc || look.src}
//           />
//           {event.hindiTitle && (
//             <p className={styles.hindi}>{event.hindiTitle}</p>
//           )}
//           <h3 className={styles.title}>{event.title}</h3>
//           <span className={styles.rule} />
//           <p className={styles.date}>{event.date}</p>
//           <p className={styles.time}>{event.time}</p>
//           <p className={styles.venue}>{event.venue}</p>
//           {event.tagline && <p className={styles.tagline}>{event.tagline}</p>}

//           <div className={styles.actions}>
//             {event.venue && (
//               <a
//                 className={styles.map}
//                 href={mapUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <MapPin size="1.2em" aria-hidden="true" />
//                 VIEW ON MAP
//               </a>
//             )}
//             <button
//               type="button"
//               className={styles.map}
//               onClick={() => onAddToCalendar(event)}
//             >
//               <CalendarPlus size="1.2em" aria-hidden="true" />
//               ADD TO CALENDAR
//             </button>
//           </div>
//         </article>
//       </div>
//       <div className={`${styles.roll} ${styles.rollTop}`}>
//         <Roll />
//       </div>
//       <div className={`${styles.roll} ${styles.rollBottom}`}>
//         <Roll />
//       </div>
//     </div>
//   );
// }

// function EventsCarousel({ events = [], coupleLabel }) {
//   const [notice, setNotice] = useState("");
//   const noticeTimerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (noticeTimerRef.current) {
//         clearTimeout(noticeTimerRef.current);
//       }
//     };
//   }, []);

//   const showNotice = (message) => {
//     setNotice(message);

//     if (noticeTimerRef.current) {
//       clearTimeout(noticeTimerRef.current);
//     }

//     noticeTimerRef.current = window.setTimeout(() => {
//       setNotice("");
//     }, 3600);
//   };

//   const handleAddToCalendar = (event) => {
//     if (event.calendarStart) {
//       downloadIcsFile(event, coupleLabel);
//       showNotice(`${event.title} calendar invite downloaded.`);
//     } else {
//       showNotice(`${event.title} date & time will be announced soon.`);
//     }
//   };

//   if (!events.length) {
//     return (
//       <p className={styles.notice}>
//         <style>{CSS}</style>Wedding events will be announced soon.
//       </p>
//     );
//   }

//   return (
//     <div className={styles.section}>
//       <style>{CSS}</style>
//       <Defs />

//       <div
//         className={styles.grid}
//         role="region"
//         aria-label="Wedding ceremony cards"
//       >
//         {events.map((event, index) => (
//           <UnfoldingEventCard
//             key={event.id}
//             event={event}
//             index={index}
//             onAddToCalendar={handleAddToCalendar}
//           />
//         ))}
//       </div>

//       <p className={styles.notice} role="status" aria-live="polite">
//         {notice}
//       </p>
//     </div>
//   );
// }

// export default EventsCarousel;

// import { useEffect, useRef, useState } from "react";
// import { CalendarPlus, MapPin } from "lucide-react";
// import GaneshaEmblem from "../intro/GaneshaEmblem";

// /* ===== DESIGN (CSS) ===== */
// const CSS = `
// @import url("https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap");

// .se-section { position: relative; width: 100%; box-sizing: border-box; padding: 32px 12px; background: transparent; }
// .se-grid {
//   list-style: none; margin: 0 auto; padding: 0; max-width: 1180px;
//   display: grid; gap: 48px 40px; justify-content: center;
//   grid-template-columns: repeat(3, minmax(0, 360px));
// }
// @media (max-width: 960px) { .se-grid { grid-template-columns: repeat(2, minmax(0, 360px)); gap: 32px 16px; } }
// @media (max-width: 620px) { .se-grid { grid-template-columns: minmax(0, 360px); } }
// .se-card {
//   --dur: 1.8s;
//   --ease: cubic-bezier(.45, .05, .2, 1);
//   position: relative; aspect-ratio: 400 / 650; container-type: inline-size;
//   filter: drop-shadow(0 12px 16px rgb(0 0 0 / .35));
// }
// .se-paper {
//   position: absolute; inset: 4% 6% 4%;
//   background: radial-gradient(ellipse at center, #fffaea 45%, #fbedca 80%, #eed29c);
//   clip-path: inset(0 0 100% 0);
//   transition: clip-path var(--dur) var(--ease) var(--delay);
// }
// .se-art { position: absolute; inset: 0; width: 100%; height: 100%; }
// .se-roll { position: absolute; left: 0; width: 100%; height: 8%; }
// .se-roll svg { display: block; }
// .se-rollTop { top: 0; }
// .se-rollBottom { top: 7%; transition: top var(--dur) var(--ease) var(--delay); }
// .se-content {
//   position: relative; height: 100%; box-sizing: border-box; padding: 0 11cqw;
//   display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
//   color: #6e1b30; font-family: "Cormorant Garamond", Georgia, serif;
//   visibility: hidden; opacity: 0; transform: translateY(10px);
//   transition: opacity .9s, transform .9s, visibility .9s;
// }
// .se-content p { margin: 0; }
// .se-motif { width: 20cqw; height: 17.500cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .65)); }
// .se-title { margin: 2cqw 0 0; max-width: 68cqw; font: 400 10cqw/1.15 "Alex Brush", cursive; -webkit-text-stroke: .2cqw currentColor; text-wrap: balance; }
// .se-rule { width: 14cqw; height: 2px; margin: 3cqw 0 4cqw; background: linear-gradient(90deg, transparent, #c99f3f, transparent); }
// .se-date { font-size: 4.2cqw; letter-spacing: .18em; text-transform: uppercase; }
// .se-time { font: 700 4.8cqw/1.8 system-ui, sans-serif; letter-spacing: .06em; }
// .se-venue { font-size: 4.4cqw; font-style: italic; color: #3d2a22; }
// .se-map {
//   display: inline-flex; align-items: center; gap: .6em; margin-top: 4cqw; padding: 2.8cqw 5cqw;
//   border: 1px solid #d6b45f; border-radius: 99px; background: #f7e5b8; color: inherit;
//   font: 700 3.7cqw system-ui, sans-serif; letter-spacing: .1em; text-decoration: none;
//   box-shadow: 0 2px 6px rgb(120 80 20 / .2);
// }
// .se-map:hover { background: #f2d998; }
// .se-map:focus-visible { outline: 2px solid #6e1b30; outline-offset: 3px; }
// .se-open .se-paper { clip-path: inset(0); }
// .se-open .se-rollBottom { top: 92%; }
// .se-open .se-content { visibility: visible; opacity: 1; transform: none; transition-delay: calc(var(--delay) + 1.1s); }
// @media (prefers-reduced-motion: reduce) {
//   .se-paper, .se-rollBottom, .se-content { transition: none !important; }
// }
// .se-sparks { position: absolute; inset: 0; pointer-events: none; }
// .se-sparks span {
//   position: absolute; width: 5cqw; height: 5cqw; margin: -2.5cqw;
//   background: radial-gradient(circle, #fff 0 12%, #ffd45e 40%, #c8912a);
//   clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%);
//   opacity: .35; animation: se-twinkle 2.6s ease-in-out infinite;
// }
// @keyframes se-twinkle { 0%, 100% { opacity: .15; transform: scale(.5) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
// @media (prefers-reduced-motion: reduce) { .se-sparks span { animation: none; } }
// .se-motifImg { width: 24cqw; height: 17.5cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .55)); }
// .se-content .se-hindi { font-size: 4cqw; margin-top: 1cqw; }
// .se-content .se-title { margin-top: 0; max-width: 64cqw; font-size: 8.6cqw; line-height: 1.1; }
// .se-content .se-rule { margin: 2cqw 0; flex: none; }
// .se-content .se-date { font-size: 3.5cqw; letter-spacing: .06em; }
// .se-content .se-time { font-size: 4.2cqw; line-height: 1.5; }
// .se-content .se-venue { font-size: 4cqw; line-height: 1.2; }
// .se-content .se-tagline { margin-top: 1.5cqw; max-width: 62cqw; font-size: 3.6cqw; line-height: 1.25; color: #6b4a3a; }
// .se-content .se-motif, .se-content .se-motifImg { height: 15cqw; flex: none; }
// .se-actions { display: flex; flex-direction: column; align-items: center; gap: 1.8cqw; margin-top: 2.5cqw; }
// .se-actions .se-map { margin: 0; padding: 2cqw 4cqw; font-size: 3.2cqw; cursor: pointer; line-height: 1.2; }
// .se-notice { margin: 24px 0 0; min-height: 1.5em; text-align: center; color: #f7e5b8; }

// /* khula layout */
// .se-grid { gap: 72px 56px; }
// .se-card { aspect-ratio: 400 / 690; }
// .se-content .se-title { font-size: 10.5cqw; margin-top: 1cqw; }
// .se-content .se-rule { margin: 3cqw 0; }
// .se-content .se-date { font-size: 3.8cqw; color: #6e1b30; font-weight: 700; }
// .se-content .se-time { margin-top: 1cqw; }
// .se-content .se-venue { margin-top: .5cqw; }
// .se-content .se-tagline { margin-top: 2.5cqw; }
// .se-actions { margin-top: 4cqw; gap: 2.5cqw; }
// @media (max-width: 960px) { .se-grid { gap: 48px 24px; } }

// /* 7 cards: akela aakhri card beech mein, lambe naam aur address wrap ho */
// .se-grid { display: flex; flex-wrap: wrap; justify-content: center; max-width: 1192px; }
// .se-card { flex: none; width: calc((100% - 112px) / 3); max-width: 360px; }
// @media (max-width: 960px) { .se-card { width: calc((100% - 24px) / 2); } }
// @media (max-width: 620px) { .se-card { width: 100%; } }
// .se-content .se-title { max-width: 66cqw; overflow-wrap: break-word; text-wrap: balance; }
// .se-content .se-title.se-long { font-size: 7.4cqw; max-width: 60cqw; line-height: 1.15; }
// .se-content .se-hindi { max-width: 60cqw; line-height: 1.3; }
// .se-ganesha { flex: none; }
// .se-ganesha .ganesha-crest { width: 19cqw; height: 19cqw; }
// .se-ganesha .ganesha-crest__medallion { width: 82%; height: 82%; }
// .se-ganesha .ganesha-crest__svg { width: 92%; height: 92%; }
// .se-actions .se-map { text-transform: uppercase; }
// `;

// const styles = {
//   actions: "se-actions",
//   art: "se-art",
//   backdrop: "se-backdrop",
//   card: "se-card",
//   content: "se-content",
//   date: "se-date",
//   grid: "se-grid",
//   hindi: "se-hindi",
//   map: "se-map",
//   motif: "se-motif",
//   motifImg: "se-motifImg",
//   notice: "se-notice",
//   open: "se-open",
//   paper: "se-paper",
//   roll: "se-roll",
//   rollBottom: "se-rollBottom",
//   rollTop: "se-rollTop",
//   rule: "se-rule",
//   section: "se-section",
//   sparks: "se-sparks",
//   tagline: "se-tagline",
//   time: "se-time",
//   title: "se-title",
//   venue: "se-venue",
// };

// function Lotus({ x, y, s = 1, r = 0 }) {
//   const petal = "M0 2C-8 -5 -9 -18 0 -28C9 -18 8 -5 0 2Z";
//   const layer = (angles, fill, k) =>
//     angles.map((a) => (
//       <g key={`${a}-${k}`} transform={`rotate(${a}) scale(${k})`}>
//         <path d={petal} fill={fill} stroke="url(#se-gold)" strokeWidth="1.1" />
//         <path
//           d="M0 -3Q-1 -13 0 -22"
//           fill="none"
//           stroke="#d98591"
//           strokeWidth=".5"
//         />
//       </g>
//     ));
//   return (
//     <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//       <circle cy="-10" r="30" fill="url(#se-glow)" />
//       {layer([-84, 84, -58, 58], "url(#se-petal)", 0.95)}
//       {layer([-33, 33, 0], "url(#se-petal)", 1.05)}
//       <ellipse
//         cy="-9"
//         rx="6"
//         ry="3.6"
//         fill="#c9b45c"
//         stroke="#8d7a2e"
//         strokeWidth=".5"
//       />
//       {layer([-68, 68, -30, 30], "url(#se-petal-soft)", 0.68)}
//       <path d="M-16 2Q-6 11 0 4Q6 11 16 2Q6 5 0 3Q-6 5 -16 2Z" fill="#96a066" />
//     </g>
//   );
// }
// const Bud = ({ x, y, r = 0, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//     <path
//       d="M0 0C-9 -4 -8 -13 0 -19C8 -13 9 -4 0 0Z"
//       fill="url(#se-petal)"
//       stroke="#c2616f"
//       strokeWidth=".7"
//     />
//     <path
//       d="M0 2C-7 0 -8 -6 -7 -10C-3 -6 -1 -4 0 0C1 -4 3 -6 7 -10C8 -6 7 0 0 2Z"
//       fill="#96a066"
//     />
//   </g>
// );
// const Leaf = ({ x, y, r, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
//     <path
//       d="M0 0C4 -10 16 -10 22 0C16 10 4 10 0 0Z"
//       fill="#b3b07a"
//       stroke="#83854f"
//       strokeWidth=".6"
//     />
//     <path
//       d="M1 0H19M7 0L11 -4M7 0L11 4M13 0L16 -3M13 0L16 3"
//       fill="none"
//       stroke="#7c7f4a"
//       strokeWidth=".45"
//     />
//   </g>
// );
// const Blossom = ({ x, y, s = 1 }) => (
//   <g transform={`translate(${x} ${y}) scale(${s})`}>
//     {[0, 72, 144, 216, 288].map((a) => (
//       <ellipse
//         key={a}
//         cy="-3.2"
//         rx="2.3"
//         ry="3.2"
//         fill="#e89b9c"
//         transform={`rotate(${a})`}
//       />
//     ))}
//     <circle r="1.6" fill="#d9a441" />
//   </g>
// );
// function HalfBorder() {
//   return (
//     <g>
//       {/* top arch and side vines */}
//       <g fill="none" stroke="#c39a58" strokeWidth="1.2" strokeLinecap="round">
//         <path d="M200 50C190 36 172 38 168 48C166 56 178 58 179 50M192 42C160 30 140 60 112 60S80 52 72 80" />
//         <path d="M150 48C140 34 124 36 122 46C121 52 130 54 132 48M100 60C96 46 80 44 74 52" />
//         <path d="M70 92C40 130 68 150 46 188S54 240 42 268C38 280 48 288 53 280" />
//         <path d="M46 120C38 112 40 100 50 100M56 170C68 166 74 176 68 182M48 225C62 228 62 244 54 246" />
//         <path d="M42 400C50 440 38 470 54 505S60 565 110 585S170 578 200 592" />
//         <path d="M54 505C68 500 76 512 68 520M84 572C90 558 106 558 108 568M140 584C146 570 162 570 164 580" />
//       </g>
//       <Leaf x={106} y={62} r={25} s={1.1} />
//       <Leaf x={140} y={52} r={140} s={0.6} />
//       <Leaf x={52} y={140} r={130} s={1.15} />
//       <Leaf x={54} y={152} r={20} s={1.3} />
//       <Leaf x={55} y={120} r={-25} s={0.8} />
//       <Leaf x={46} y={232} r={150} s={0.6} />
//       <Leaf x={50} y={452} r={-30} s={0.9} />
//       <Leaf x={58} y={556} r={-150} s={1.4} />
//       <Leaf x={64} y={570} r={100} s={1.5} />
//       <Leaf x={96} y={582} r={-35} s={1.2} />
//       <Lotus x={68} y={98} s={1.25} r={-18} />
//       <Bud x={56} y={212} r={15} s={1.1} />
//       <Bud x={52} y={492} r={-12} />
//       <Lotus x={72} y={574} s={1.2} r={20} />
//       <Bud x={124} y={588} r={50} s={0.9} />
//       {[
//         [88, 45],
//         [128, 60],
//         [158, 36],
//         [180, 40],
//         [52, 262],
//         [46, 280],
//         [46, 420],
//         [150, 594],
//       ].map(([x, y]) => (
//         <Blossom key={`${x}-${y}`} x={x} y={y} s={1.1} />
//       ))}
//     </g>
//   );
// }
// function Border() {
//   return (
//     <svg
//       className={styles.art}
//       viewBox="0 0 400 650"
//       preserveAspectRatio="none"
//       aria-hidden="true"
//     >
//       <rect
//         x="14"
//         y="14"
//         width="372"
//         height="622"
//         fill="none"
//         stroke="#c9a15b"
//         strokeWidth="2"
//       />
//       <HalfBorder />
//       <g transform="translate(400 0) scale(-1 1)">
//         <HalfBorder />
//       </g>
//       <path
//         d="M200 36C192 46 192 54 200 60C208 54 208 46 200 36ZM200 60V72M188 56Q200 70 212 56"
//         fill="#e6c783"
//         stroke="#b88a45"
//       />
//       <Lotus x={200} y={598} s={1.15} />
//     </svg>
//   );
// }
// function Petals() {
//   return (
//     <>
//       <linearGradient id="se-petal" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#de6f86" />
//         <stop offset=".45" stopColor="#f2aeb4" />
//         <stop offset="1" stopColor="#fce2da" />
//       </linearGradient>
//       <linearGradient id="se-petal-soft" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#e98d9d" />
//         <stop offset="1" stopColor="#fff0ea" />
//       </linearGradient>
//     </>
//   );
// }
// const SPARKS = [
//   [17, 12],
//   [83, 12],
//   [20, 16.5],
//   [80, 16.5],
//   [50, 89],
//   [17, 86],
//   [83, 86],
//   [24, 90],
//   [76, 90],
//   [50, 8],
// ];
// function Sparkles() {
//   return (
//     <div className={styles.sparks} aria-hidden="true">
//       {SPARKS.map(([x, y], i) => (
//         <span
//           key={i}
//           style={{
//             left: `${x}%`,
//             top: `${y}%`,
//             animationDelay: `${(i * 0.43) % 2.6}s`,
//           }}
//         />
//       ))}
//     </div>
//   );
// }
// function Roll() {
//   return (
//     <svg
//       viewBox="0 0 400 52"
//       preserveAspectRatio="none"
//       width="100%"
//       height="100%"
//       aria-hidden="true"
//     >
//       <rect
//         x="24"
//         y="5"
//         width="352"
//         height="42"
//         rx="7"
//         fill="url(#se-paper)"
//         stroke="#b88a45"
//       />
//       {[0, 1].map((side) => (
//         <g
//           key={side}
//           transform={side ? "translate(400 0) scale(-1 1)" : void 0}
//         >
//           <circle cx="9" cy="26" r="8" fill="url(#se-gold)" />
//           <rect
//             x="14"
//             y="14"
//             width="8"
//             height="24"
//             rx="3"
//             fill="url(#se-gold)"
//           />
//           <rect
//             x="21"
//             y="2"
//             width="15"
//             height="48"
//             rx="6"
//             fill="url(#se-gold)"
//             stroke="#8c6228"
//           />
//           <rect
//             x="25"
//             y="5"
//             width="3"
//             height="42"
//             rx="1.5"
//             fill="#fbe7b0"
//             opacity=".8"
//           />
//         </g>
//       ))}
//     </svg>
//   );
// }
// function Defs() {
//   return (
//     <svg
//       width="0"
//       height="0"
//       style={{ position: "absolute" }}
//       aria-hidden="true"
//     >
//       <Petals />
//       <linearGradient id="se-blue" x1="0" y1="0" x2="1" y2="1">
//         <stop offset="0" stopColor="#2a8fd0" />
//         <stop offset="1" stopColor="#1a2f7a" />
//       </linearGradient>
//       <linearGradient id="se-cow" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#fffdf6" />
//         <stop offset="1" stopColor="#ecd6b2" />
//       </linearGradient>
//       <linearGradient id="se-green" x1="0" y1="0" x2="1" y2="0">
//         <stop offset="0" stopColor="#2f6b24" />
//         <stop offset="1" stopColor="#7fae3a" />
//       </linearGradient>
//       <radialGradient id="se-glow">
//         <stop offset="0" stopColor="#ffd978" stopOpacity=".75" />
//         <stop offset="1" stopColor="#ffd978" stopOpacity="0" />
//       </radialGradient>
//       <linearGradient id="se-gold" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#f7dfa0" />
//         <stop offset=".5" stopColor="#c8953f" />
//         <stop offset="1" stopColor="#7d5520" />
//       </linearGradient>
//       <linearGradient id="se-paper" x1="0" y1="0" x2="0" y2="1">
//         <stop offset="0" stopColor="#e6c58c" />
//         <stop offset=".35" stopColor="#fff6dd" />
//         <stop offset="1" stopColor="#d9b374" />
//       </linearGradient>
//     </svg>
//   );
// }
// function Peacock() {
//   const tail = [
//     [2, 8],
//     [8, 12],
//     [14, 16],
//     [6, 18],
//     [13, 23],
//     [20, 24],
//     [12, 30],
//     [19, 33],
//     [26, 33],
//     [18, 39],
//     [25, 40],
//   ];
//   return (
//     <g>
//       <path
//         d="M-4 0C8 -4 20 8 26 20C32 32 32 42 24 46C16 48 12 42 14 36C4 34 -4 18 -4 0Z"
//         fill="#5f7f45"
//       />
//       {tail.map(([x, y]) => (
//         <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
//           <ellipse rx="3" ry="3.6" fill="#c8a94a" />
//           <ellipse rx="1.9" ry="2.3" fill="#2c8a78" />
//           <circle r=".9" fill="#1d3566" />
//         </g>
//       ))}
//       <path
//         d="M-5 -22C-9 -14 -14 -8 -13 0C-12 10 -2 13 5 8C8 3 2 -4 -3 -5C-6 -9 -2 -16 -1 -22Z"
//         fill="#1f4f93"
//       />
//       <path d="M-6 -2C0 -5 9 2 9 10C3 12 -5 8 -6 -2Z" fill="#b7894f" />
//       <path d="M-2 4C3 6 7 9 8 12L1 11Z" fill="#a8452f" />
//       <circle cx="-3.5" cy="-24" r="3.8" fill="#1f4f93" />
//       <circle cx="-4.6" cy="-25" r=".8" fill="#fff" />
//       <path d="M-7 -25L-12 -22L-7 -22Z" fill="#8a6a3a" />
//       <path
//         d="M-3 -28L-5 -35M-2 -28L0 -36M-1 -27L5 -33"
//         stroke="#1f4f93"
//         strokeWidth=".7"
//       />
//       <circle cx="-5" cy="-35" r="1.2" fill="#2c8a78" />
//       <circle cx="0" cy="-36" r="1.2" fill="#2c8a78" />
//       <circle cx="5" cy="-33" r="1.2" fill="#2c8a78" />
//       <path
//         d="M-6 11L-7 22L-10 24M-1 11L0 22L-3 24"
//         fill="none"
//         stroke="#9a7b52"
//         strokeWidth="1.2"
//       />
//     </g>
//   );
// }
// function BananaLeaf() {
//   return (
//     <g>
//       {[
//         [-6, -16, 0.85],
//         [6, 15, 0.75],
//         [0, 0, 1.1],
//       ].map(([x, r, k]) => (
//         <g key={r} transform={`translate(${x} 26) rotate(${r}) scale(${k})`}>
//           <path
//             d="M0 0C-12 -14 -10 -40 1 -56C9 -42 12 -16 0 0Z"
//             fill="#4f7d2f"
//             stroke="#35591f"
//             strokeWidth=".8"
//           />
//           <path
//             d="M0 0Q-1 -28 1 -54"
//             fill="none"
//             stroke="#c3d77d"
//             strokeWidth="1.1"
//           />
//           {[-12, -20, -28, -36, -44].map((y) => (
//             <path
//               key={y}
//               d={`M0 ${y}L-7 ${y - 6}M0 ${y}L7 ${y - 6}`}
//               stroke="#86ab4d"
//               strokeWidth=".6"
//             />
//           ))}
//         </g>
//       ))}
//     </g>
//   );
// }
// /* event.icon: ganesha | lotus | peacock | banana | rings | mandap */
// function Motif({ kind, src }) {
//   const img =
//     src ||
//     { peacock: PIC_PEACOCK, mandap: PIC_RECEPTION, rings: PIC_RINGS }[kind];
//   if (img) return <img className={styles.motifImg} src={img} alt="" />;
//   if (kind === "ganesha") {
//     return (
//       <div className="se-ganesha">
//         <GaneshaEmblem />
//       </div>
//     );
//   }
//   return (
//     <svg className={styles.motif} viewBox="-40 -40 80 70" aria-hidden="true">
//       {kind === "banana" ? <BananaLeaf /> : <Lotus x={0} y={14} s={1.25} />}
//     </svg>
//   );
// }

// /* ===== EVENTS ===== */
// /* ===== PICS (is hisse ko mat chhedna) ===== */
// const PIC_PEACOCK =
//   "data:image/webp;base64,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";
// const PIC_RINGS =
//   "data:image/webp;base64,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";
// const PIC_RECEPTION =
//   "data:image/webp;base64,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";

// // Escape special characters for iCalendar format
// function escapeIcsText(value = "") {
//   return String(value)
//     .replace(/\\/g, "\\\\")
//     .replace(/\n/g, "\\n")
//     .replace(/,/g, "\\,")
//     .replace(/;/g, "\\;");
// }

// function downloadIcsFile(event, coupleLabel) {
//   if (!event.calendarStart && !event.calendarDate) return;

//   // exact time na ho to sirf date wali (all day) entry banti hai
//   const startLine = event.calendarStart
//     ? `DTSTART:${event.calendarStart}`
//     : `DTSTART;VALUE=DATE:${event.calendarDate}`;

//   const cleanTitle = `${coupleLabel} — ${event.title}`;

//   const ics = [
//     "BEGIN:VCALENDAR",
//     "VERSION:2.0",
//     "PRODID:-//Royal Wedding Invitation//EN",
//     "CALSCALE:GREGORIAN",
//     "BEGIN:VEVENT",
//     `UID:${event.id}-${event.calendarStart || event.calendarDate}@royal-invitation`,
//     `DTSTAMP:${new Date()
//       .toISOString()
//       .replace(/[-:]/g, "")
//       .replace(/\.\d{3}/, "")}`,
//     startLine,
//     ...(event.calendarEnd ? [`DTEND:${event.calendarEnd}`] : []),
//     `SUMMARY:${escapeIcsText(cleanTitle)}`,
//     `DESCRIPTION:${escapeIcsText(event.tagline)}`,
//     `LOCATION:${escapeIcsText(event.venue)}`,
//     "END:VEVENT",
//     "END:VCALENDAR",
//   ].join("\r\n");

//   const blob = new Blob([ics], {
//     type: "text/calendar;charset=utf-8",
//   });

//   const url = URL.createObjectURL(blob);
//   const link = document.createElement("a");

//   link.href = url;
//   link.download = `${event.id}-wedding-invitation.ics`;

//   document.body.appendChild(link);
//   link.click();
//   link.remove();

//   // Delay cleanup to allow the browser to begin downloading
//   window.setTimeout(() => URL.revokeObjectURL(url), 1000);
// }

// function UnfoldingEventCard({ event, index, onAddToCalendar }) {
//   const cardRef = useRef(null);

//   const [isUnfolded, setIsUnfolded] = useState(() => {
//     if (typeof window === "undefined") return false;

//     return (
//       !("IntersectionObserver" in window) ||
//       window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
//     );
//   });

//   const mapUrl =
//     event.mapUrl ||
//     (event.venue
//       ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue)}`
//       : "");

//   useEffect(() => {
//     const node = cardRef.current;

//     if (!node || isUnfolded) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           // bottom < 0: card scroll hokar upar nikal chuka hai
//           if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
//             setIsUnfolded(true);
//             observer.disconnect();
//           }
//         });
//       },
//       { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
//     );

//     observer.observe(node);

//     return () => observer.disconnect();
//   }, [isUnfolded]);

//   return (
//     <div
//       ref={cardRef}
//       className={`${styles.card} ${isUnfolded ? styles.open : ""}`}
//       style={{ "--delay": `${(index % 3) * 220}ms` }}
//     >
//       <div className={styles.paper}>
//         <Border />
//         <Sparkles />
//         <article className={styles.content}>
//           <Motif kind={event.icon} src={event.motifSrc} />
//           {event.hindiTitle && (
//             <p className={styles.hindi}>{event.hindiTitle}</p>
//           )}
//           <h3
//             className={`${styles.title} ${event.title.length > 18 ? "se-long" : ""}`}
//           >
//             {event.title}
//           </h3>
//           <span className={styles.rule} />
//           <p className={styles.date}>{event.date}</p>
//           <p className={styles.time}>{event.time}</p>
//           {event.tagline && <p className={styles.tagline}>{event.tagline}</p>}

//           <div className={styles.actions}>
//             {mapUrl && (
//               <a
//                 className={styles.map}
//                 href={mapUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//               >
//                 <MapPin size="1.2em" aria-hidden="true" />
//                 View Location
//               </a>
//             )}
//             {(event.calendarStart || event.calendarDate) && (
//               <button
//                 type="button"
//                 className={styles.map}
//                 onClick={() => onAddToCalendar(event)}
//               >
//                 <CalendarPlus size="1.2em" aria-hidden="true" />
//                 Add to Calendar
//               </button>
//             )}
//           </div>
//         </article>
//       </div>
//       <div className={`${styles.roll} ${styles.rollTop}`}>
//         <Roll />
//       </div>
//       <div className={`${styles.roll} ${styles.rollBottom}`}>
//         <Roll />
//       </div>
//     </div>
//   );
// }

// function EventsCarousel({ events = [], coupleLabel }) {
//   const [notice, setNotice] = useState("");
//   const noticeTimerRef = useRef(null);

//   useEffect(() => {
//     return () => {
//       if (noticeTimerRef.current) {
//         clearTimeout(noticeTimerRef.current);
//       }
//     };
//   }, []);

//   const showNotice = (message) => {
//     setNotice(message);

//     if (noticeTimerRef.current) {
//       clearTimeout(noticeTimerRef.current);
//     }

//     noticeTimerRef.current = window.setTimeout(() => {
//       setNotice("");
//     }, 3600);
//   };

//   const handleAddToCalendar = (event) => {
//     downloadIcsFile(event, coupleLabel);
//     showNotice(`${event.title} calendar invite downloaded.`);
//   };

//   if (!events.length) {
//     return (
//       <p className={styles.notice}>
//         <style>{CSS}</style>Wedding events will be announced soon.
//       </p>
//     );
//   }

//   return (
//     <div className={styles.section}>
//       <style>{CSS}</style>
//       <Defs />

//       <div
//         className={styles.grid}
//         role="region"
//         aria-label="Wedding ceremony cards"
//       >
//         {events.map((event, index) => (
//           <UnfoldingEventCard
//             key={event.id}
//             event={event}
//             index={index}
//             onAddToCalendar={handleAddToCalendar}
//           />
//         ))}
//       </div>

//       <p className={styles.notice} role="status" aria-live="polite">
//         {notice}
//       </p>
//     </div>
//   );
// }

// export default EventsCarousel;

import { useEffect, useRef, useState } from "react";
import { CalendarPlus, MapPin } from "lucide-react";
import GaneshaEmblem from "../intro/GaneshaEmblem";

/* ===== DESIGN (CSS) ===== */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap");

.se-section { position: relative; width: 100%; box-sizing: border-box; padding: 32px 12px; background: transparent; }
.se-grid {
  list-style: none; margin: 0 auto; padding: 0; max-width: 1180px;
  display: grid; gap: 48px 40px; justify-content: center;
  grid-template-columns: repeat(3, minmax(0, 360px));
}
@media (max-width: 960px) { .se-grid { grid-template-columns: repeat(2, minmax(0, 360px)); gap: 32px 16px; } }
@media (max-width: 620px) { .se-grid { grid-template-columns: minmax(0, 360px); } }
.se-card {
  --dur: 1.8s;
  --ease: cubic-bezier(.45, .05, .2, 1);
  position: relative; aspect-ratio: 400 / 650; container-type: inline-size;
  filter: drop-shadow(0 12px 16px rgb(0 0 0 / .35));
}
.se-paper {
  position: absolute; inset: 4% 6% 4%;
  background: radial-gradient(ellipse at center, #fffaea 45%, #fbedca 80%, #eed29c);
  clip-path: inset(0 0 100% 0);
  transition: clip-path var(--dur) var(--ease) var(--delay);
}
.se-art { position: absolute; inset: 0; width: 100%; height: 100%; }
.se-roll { position: absolute; left: 0; width: 100%; height: 8%; }
.se-roll svg { display: block; }
.se-rollTop { top: 0; }
.se-rollBottom { top: 7%; transition: top var(--dur) var(--ease) var(--delay); }
.se-content {
  position: relative; height: 100%; box-sizing: border-box; padding: 0 11cqw;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;
  color: #6e1b30; font-family: "Cormorant Garamond", Georgia, serif;
  visibility: hidden; opacity: 0; transform: translateY(10px);
  transition: opacity .9s, transform .9s, visibility .9s;
}
.se-content p { margin: 0; }
.se-motif { width: 20cqw; height: 17.500cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .65)); }
.se-title { margin: 2cqw 0 0; max-width: 68cqw; font: 400 10cqw/1.15 "Alex Brush", cursive; -webkit-text-stroke: .2cqw currentColor; text-wrap: balance; }
.se-rule { width: 14cqw; height: 2px; margin: 3cqw 0 4cqw; background: linear-gradient(90deg, transparent, #c99f3f, transparent); }
.se-date { font-size: 4.2cqw; letter-spacing: .18em; text-transform: uppercase; }
.se-time { font: 700 4.8cqw/1.8 system-ui, sans-serif; letter-spacing: .06em; }
.se-venue { font-size: 4.4cqw; font-style: italic; color: #3d2a22; }
.se-map {
  display: inline-flex; align-items: center; gap: .6em; margin-top: 4cqw; padding: 2.8cqw 5cqw;
  border: 1px solid #d6b45f; border-radius: 99px; background: #f7e5b8; color: inherit;
  font: 700 3.7cqw system-ui, sans-serif; letter-spacing: .1em; text-decoration: none;
  box-shadow: 0 2px 6px rgb(120 80 20 / .2);
}
.se-map:hover { background: #f2d998; }
.se-map:focus-visible { outline: 2px solid #6e1b30; outline-offset: 3px; }
.se-open .se-paper { clip-path: inset(0); }
.se-open .se-rollBottom { top: 92%; }
.se-open .se-content { visibility: visible; opacity: 1; transform: none; transition-delay: calc(var(--delay) + 1.1s); }
@media (prefers-reduced-motion: reduce) {
  .se-paper, .se-rollBottom, .se-content { transition: none !important; }
}
.se-sparks { position: absolute; inset: 0; pointer-events: none; }
.se-sparks span {
  position: absolute; width: 5cqw; height: 5cqw; margin: -2.5cqw;
  background: radial-gradient(circle, #fff 0 12%, #ffd45e 40%, #c8912a);
  clip-path: polygon(50% 0, 58% 42%, 100% 50%, 58% 58%, 50% 100%, 42% 58%, 0 50%, 42% 42%);
  opacity: .35; animation: se-twinkle 2.6s ease-in-out infinite;
}
@keyframes se-twinkle { 0%, 100% { opacity: .15; transform: scale(.5) rotate(0); } 50% { opacity: 1; transform: scale(1.1) rotate(45deg); } }
@media (prefers-reduced-motion: reduce) { .se-sparks span { animation: none; } }
.se-motifImg { width: 24cqw; height: 17.5cqw; object-fit: contain; filter: drop-shadow(0 0 1.6cqw rgb(232 180 60 / .55)); }
.se-content .se-hindi { font-size: 4cqw; margin-top: 1cqw; }
.se-content .se-title { margin-top: 0; max-width: 64cqw; font-size: 8.6cqw; line-height: 1.1; }
.se-content .se-rule { margin: 2cqw 0; flex: none; }
.se-content .se-date { font-size: 3.5cqw; letter-spacing: .06em; }
.se-content .se-time { font-size: 4.2cqw; line-height: 1.5; }
.se-content .se-venue { font-size: 4cqw; line-height: 1.2; }
.se-content .se-tagline { margin-top: 1.5cqw; max-width: 62cqw; font-size: 3.6cqw; line-height: 1.25; color: #6b4a3a; }
.se-content .se-motif, .se-content .se-motifImg { height: 15cqw; flex: none; }
.se-actions { display: flex; flex-direction: column; align-items: center; gap: 1.8cqw; margin-top: 2.5cqw; }
.se-actions .se-map { margin: 0; padding: 2cqw 4cqw; font-size: 3.2cqw; cursor: pointer; line-height: 1.2; }
.se-notice { margin: 24px 0 0; min-height: 1.5em; text-align: center; color: #f7e5b8; }

/* khula layout */
.se-grid { gap: 72px 56px; }
.se-card { aspect-ratio: 400 / 690; }
.se-content .se-title { font-size: 10.5cqw; margin-top: 1cqw; }
.se-content .se-rule { margin: 3cqw 0; }
.se-content .se-date { font-size: 3.8cqw; color: #6e1b30; font-weight: 700; }
.se-content .se-time { margin-top: 1cqw; }
.se-content .se-venue { margin-top: .5cqw; }
.se-content .se-tagline { margin-top: 2.5cqw; }
.se-actions { margin-top: 4cqw; gap: 2.5cqw; }
@media (max-width: 960px) { .se-grid { gap: 48px 24px; } }

/* 7 cards: akela aakhri card beech mein, lambe naam aur address wrap ho */
.se-grid { display: flex; flex-wrap: wrap; justify-content: center; max-width: 1192px; }
.se-card { flex: none; width: calc((100% - 112px) / 3); max-width: 360px; }
@media (max-width: 960px) { .se-card { width: calc((100% - 24px) / 2); } }
@media (max-width: 620px) { .se-card { width: 100%; } }
.se-content .se-title { max-width: 66cqw; overflow-wrap: break-word; text-wrap: balance; }
.se-content .se-title.se-long { font-size: 7.4cqw; max-width: 60cqw; line-height: 1.15; }
.se-content .se-hindi { max-width: 60cqw; line-height: 1.3; }
.se-ganesha { flex: none; }
.se-ganesha .ganesha-crest { width: 19cqw; height: 19cqw; }
.se-ganesha .ganesha-crest__medallion { width: 82%; height: 82%; }
.se-ganesha .ganesha-crest__svg { width: 92%; height: 92%; }
.se-actions .se-map { text-transform: uppercase; }
`;

const styles = {
  actions: "se-actions",
  art: "se-art",
  backdrop: "se-backdrop",
  card: "se-card",
  content: "se-content",
  date: "se-date",
  grid: "se-grid",
  hindi: "se-hindi",
  map: "se-map",
  motif: "se-motif",
  motifImg: "se-motifImg",
  notice: "se-notice",
  open: "se-open",
  paper: "se-paper",
  roll: "se-roll",
  rollBottom: "se-rollBottom",
  rollTop: "se-rollTop",
  rule: "se-rule",
  section: "se-section",
  sparks: "se-sparks",
  tagline: "se-tagline",
  time: "se-time",
  title: "se-title",
  venue: "se-venue",
};

function Lotus({ x, y, s = 1, r = 0 }) {
  const petal = "M0 2C-8 -5 -9 -18 0 -28C9 -18 8 -5 0 2Z";
  const layer = (angles, fill, k) =>
    angles.map((a) => (
      <g key={`${a}-${k}`} transform={`rotate(${a}) scale(${k})`}>
        <path d={petal} fill={fill} stroke="url(#se-gold)" strokeWidth="1.1" />
        <path
          d="M0 -3Q-1 -13 0 -22"
          fill="none"
          stroke="#d98591"
          strokeWidth=".5"
        />
      </g>
    ));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <circle cy="-10" r="30" fill="url(#se-glow)" />
      {layer([-84, 84, -58, 58], "url(#se-petal)", 0.95)}
      {layer([-33, 33, 0], "url(#se-petal)", 1.05)}
      <ellipse
        cy="-9"
        rx="6"
        ry="3.6"
        fill="#c9b45c"
        stroke="#8d7a2e"
        strokeWidth=".5"
      />
      {layer([-68, 68, -30, 30], "url(#se-petal-soft)", 0.68)}
      <path d="M-16 2Q-6 11 0 4Q6 11 16 2Q6 5 0 3Q-6 5 -16 2Z" fill="#96a066" />
    </g>
  );
}
const Bud = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path
      d="M0 0C-9 -4 -8 -13 0 -19C8 -13 9 -4 0 0Z"
      fill="url(#se-petal)"
      stroke="#c2616f"
      strokeWidth=".7"
    />
    <path
      d="M0 2C-7 0 -8 -6 -7 -10C-3 -6 -1 -4 0 0C1 -4 3 -6 7 -10C8 -6 7 0 0 2Z"
      fill="#96a066"
    />
  </g>
);
const Leaf = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path
      d="M0 0C4 -10 16 -10 22 0C16 10 4 10 0 0Z"
      fill="#b3b07a"
      stroke="#83854f"
      strokeWidth=".6"
    />
    <path
      d="M1 0H19M7 0L11 -4M7 0L11 4M13 0L16 -3M13 0L16 3"
      fill="none"
      stroke="#7c7f4a"
      strokeWidth=".45"
    />
  </g>
);
const Blossom = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse
        key={a}
        cy="-3.2"
        rx="2.3"
        ry="3.2"
        fill="#e89b9c"
        transform={`rotate(${a})`}
      />
    ))}
    <circle r="1.6" fill="#d9a441" />
  </g>
);
function HalfBorder() {
  return (
    <g>
      {/* top arch and side vines */}
      <g fill="none" stroke="#c39a58" strokeWidth="1.2" strokeLinecap="round">
        <path d="M200 50C190 36 172 38 168 48C166 56 178 58 179 50M192 42C160 30 140 60 112 60S80 52 72 80" />
        <path d="M150 48C140 34 124 36 122 46C121 52 130 54 132 48M100 60C96 46 80 44 74 52" />
        <path d="M70 92C40 130 68 150 46 188S54 240 42 268C38 280 48 288 53 280" />
        <path d="M46 120C38 112 40 100 50 100M56 170C68 166 74 176 68 182M48 225C62 228 62 244 54 246" />
        <path d="M42 400C50 440 38 470 54 505S60 565 110 585S170 578 200 592" />
        <path d="M54 505C68 500 76 512 68 520M84 572C90 558 106 558 108 568M140 584C146 570 162 570 164 580" />
      </g>
      <Leaf x={106} y={62} r={25} s={1.1} />
      <Leaf x={140} y={52} r={140} s={0.6} />
      <Leaf x={52} y={140} r={130} s={1.15} />
      <Leaf x={54} y={152} r={20} s={1.3} />
      <Leaf x={55} y={120} r={-25} s={0.8} />
      <Leaf x={46} y={232} r={150} s={0.6} />
      <Leaf x={50} y={452} r={-30} s={0.9} />
      <Leaf x={58} y={556} r={-150} s={1.4} />
      <Leaf x={64} y={570} r={100} s={1.5} />
      <Leaf x={96} y={582} r={-35} s={1.2} />
      <Lotus x={68} y={98} s={1.25} r={-18} />
      <Bud x={56} y={212} r={15} s={1.1} />
      <Bud x={52} y={492} r={-12} />
      <Lotus x={72} y={574} s={1.2} r={20} />
      <Bud x={124} y={588} r={50} s={0.9} />
      {[
        [88, 45],
        [128, 60],
        [158, 36],
        [180, 40],
        [52, 262],
        [46, 280],
        [46, 420],
        [150, 594],
      ].map(([x, y]) => (
        <Blossom key={`${x}-${y}`} x={x} y={y} s={1.1} />
      ))}
    </g>
  );
}
function Border() {
  return (
    <svg
      className={styles.art}
      viewBox="0 0 400 650"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <rect
        x="14"
        y="14"
        width="372"
        height="622"
        fill="none"
        stroke="#c9a15b"
        strokeWidth="2"
      />
      <HalfBorder />
      <g transform="translate(400 0) scale(-1 1)">
        <HalfBorder />
      </g>
      <path
        d="M200 36C192 46 192 54 200 60C208 54 208 46 200 36ZM200 60V72M188 56Q200 70 212 56"
        fill="#e6c783"
        stroke="#b88a45"
      />
      <Lotus x={200} y={598} s={1.15} />
    </svg>
  );
}
function Petals() {
  return (
    <>
      <linearGradient id="se-petal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#de6f86" />
        <stop offset=".45" stopColor="#f2aeb4" />
        <stop offset="1" stopColor="#fce2da" />
      </linearGradient>
      <linearGradient id="se-petal-soft" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e98d9d" />
        <stop offset="1" stopColor="#fff0ea" />
      </linearGradient>
    </>
  );
}
const SPARKS = [
  [17, 12],
  [83, 12],
  [20, 16.5],
  [80, 16.5],
  [50, 89],
  [17, 86],
  [83, 86],
  [24, 90],
  [76, 90],
  [50, 8],
];
function Sparkles() {
  return (
    <div className={styles.sparks} aria-hidden="true">
      {SPARKS.map(([x, y], i) => (
        <span
          key={i}
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDelay: `${(i * 0.43) % 2.6}s`,
          }}
        />
      ))}
    </div>
  );
}
function Roll() {
  return (
    <svg
      viewBox="0 0 400 52"
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      aria-hidden="true"
    >
      <rect
        x="24"
        y="5"
        width="352"
        height="42"
        rx="7"
        fill="url(#se-paper)"
        stroke="#b88a45"
      />
      {[0, 1].map((side) => (
        <g
          key={side}
          transform={side ? "translate(400 0) scale(-1 1)" : void 0}
        >
          <circle cx="9" cy="26" r="8" fill="url(#se-gold)" />
          <rect
            x="14"
            y="14"
            width="8"
            height="24"
            rx="3"
            fill="url(#se-gold)"
          />
          <rect
            x="21"
            y="2"
            width="15"
            height="48"
            rx="6"
            fill="url(#se-gold)"
            stroke="#8c6228"
          />
          <rect
            x="25"
            y="5"
            width="3"
            height="42"
            rx="1.5"
            fill="#fbe7b0"
            opacity=".8"
          />
        </g>
      ))}
    </svg>
  );
}
function Defs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute" }}
      aria-hidden="true"
    >
      <Petals />
      <linearGradient id="se-blue" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2a8fd0" />
        <stop offset="1" stopColor="#1a2f7a" />
      </linearGradient>
      <linearGradient id="se-cow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fffdf6" />
        <stop offset="1" stopColor="#ecd6b2" />
      </linearGradient>
      <linearGradient id="se-green" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#2f6b24" />
        <stop offset="1" stopColor="#7fae3a" />
      </linearGradient>
      <radialGradient id="se-glow">
        <stop offset="0" stopColor="#ffd978" stopOpacity=".75" />
        <stop offset="1" stopColor="#ffd978" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="se-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f7dfa0" />
        <stop offset=".5" stopColor="#c8953f" />
        <stop offset="1" stopColor="#7d5520" />
      </linearGradient>
      <linearGradient id="se-paper" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#e6c58c" />
        <stop offset=".35" stopColor="#fff6dd" />
        <stop offset="1" stopColor="#d9b374" />
      </linearGradient>
    </svg>
  );
}
function Peacock() {
  const tail = [
    [2, 8],
    [8, 12],
    [14, 16],
    [6, 18],
    [13, 23],
    [20, 24],
    [12, 30],
    [19, 33],
    [26, 33],
    [18, 39],
    [25, 40],
  ];
  return (
    <g>
      <path
        d="M-4 0C8 -4 20 8 26 20C32 32 32 42 24 46C16 48 12 42 14 36C4 34 -4 18 -4 0Z"
        fill="#5f7f45"
      />
      {tail.map(([x, y]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
          <ellipse rx="3" ry="3.6" fill="#c8a94a" />
          <ellipse rx="1.9" ry="2.3" fill="#2c8a78" />
          <circle r=".9" fill="#1d3566" />
        </g>
      ))}
      <path
        d="M-5 -22C-9 -14 -14 -8 -13 0C-12 10 -2 13 5 8C8 3 2 -4 -3 -5C-6 -9 -2 -16 -1 -22Z"
        fill="#1f4f93"
      />
      <path d="M-6 -2C0 -5 9 2 9 10C3 12 -5 8 -6 -2Z" fill="#b7894f" />
      <path d="M-2 4C3 6 7 9 8 12L1 11Z" fill="#a8452f" />
      <circle cx="-3.5" cy="-24" r="3.8" fill="#1f4f93" />
      <circle cx="-4.6" cy="-25" r=".8" fill="#fff" />
      <path d="M-7 -25L-12 -22L-7 -22Z" fill="#8a6a3a" />
      <path
        d="M-3 -28L-5 -35M-2 -28L0 -36M-1 -27L5 -33"
        stroke="#1f4f93"
        strokeWidth=".7"
      />
      <circle cx="-5" cy="-35" r="1.2" fill="#2c8a78" />
      <circle cx="0" cy="-36" r="1.2" fill="#2c8a78" />
      <circle cx="5" cy="-33" r="1.2" fill="#2c8a78" />
      <path
        d="M-6 11L-7 22L-10 24M-1 11L0 22L-3 24"
        fill="none"
        stroke="#9a7b52"
        strokeWidth="1.2"
      />
    </g>
  );
}
function BananaLeaf() {
  return (
    <g>
      {[
        [-6, -16, 0.85],
        [6, 15, 0.75],
        [0, 0, 1.1],
      ].map(([x, r, k]) => (
        <g key={r} transform={`translate(${x} 26) rotate(${r}) scale(${k})`}>
          <path
            d="M0 0C-12 -14 -10 -40 1 -56C9 -42 12 -16 0 0Z"
            fill="#4f7d2f"
            stroke="#35591f"
            strokeWidth=".8"
          />
          <path
            d="M0 0Q-1 -28 1 -54"
            fill="none"
            stroke="#c3d77d"
            strokeWidth="1.1"
          />
          {[-12, -20, -28, -36, -44].map((y) => (
            <path
              key={y}
              d={`M0 ${y}L-7 ${y - 6}M0 ${y}L7 ${y - 6}`}
              stroke="#86ab4d"
              strokeWidth=".6"
            />
          ))}
        </g>
      ))}
    </g>
  );
}
/* event.icon: ganesha | lotus | peacock | banana | rings | mandap */
function Motif({ kind, src }) {
  const img =
    src ||
    { peacock: PIC_PEACOCK, mandap: PIC_RECEPTION, rings: PIC_RINGS }[kind];
  if (img) return <img className={styles.motifImg} src={img} alt="" />;
  if (kind === "ganesha") {
    return (
      <div className="se-ganesha">
        <GaneshaEmblem />
      </div>
    );
  }
  return (
    <svg className={styles.motif} viewBox="-40 -40 80 70" aria-hidden="true">
      {kind === "banana" ? <BananaLeaf /> : <Lotus x={0} y={14} s={1.25} />}
    </svg>
  );
}

/* ===== EVENTS ===== */
/* ===== PICS (is hisse ko mat chhedna) ===== */
const PIC_PEACOCK =
  "data:image/webp;base64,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";
const PIC_RINGS =
  "data:image/webp;base64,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";
const PIC_RECEPTION =
  "data:image/webp;base64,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";

// "Add to Calendar": Google Calendar khulta hai, event pehle se bhara hua
function calendarUrl(event, coupleLabel) {
  let dates;

  if (event.calendarStart) {
    // end time na diya ho to 1 ghanta maana jata hai
    const start = new Date(
      event.calendarStart.replace(
        /(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)Z/,
        "$1-$2-$3T$4:$5:$6Z",
      ),
    );
    const end =
      event.calendarEnd ||
      new Date(start.getTime() + 60 * 60 * 1000)
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
    dates = `${event.calendarStart}/${end}`;
  } else if (event.calendarDate) {
    // exact time na ho to poore din ka event (end date agla din hoti hai)
    const d = event.calendarDate;
    const next = new Date(
      Date.UTC(+d.slice(0, 4), +d.slice(4, 6) - 1, +d.slice(6, 8) + 1),
    )
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "");
    dates = `${d}/${next}`;
  } else {
    return "";
  }

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${coupleLabel} — ${event.title}`,
    dates,
    details: [event.time, event.mapUrl].filter(Boolean).join("\n"),
    location: event.venue || event.mapUrl || "",
  });

  return `https://calendar.google.com/calendar/render?${params}`;
}

function UnfoldingEventCard({ event, index, coupleLabel }) {
  const cardRef = useRef(null);

  const [isUnfolded, setIsUnfolded] = useState(() => {
    if (typeof window === "undefined") return false;

    return (
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );
  });

  const mapUrl =
    event.mapUrl ||
    (event.venue
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.venue)}`
      : "");

  const calUrl = calendarUrl(event, coupleLabel);

  useEffect(() => {
    const node = cardRef.current;

    if (!node || isUnfolded) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // bottom < 0: card scroll hokar upar nikal chuka hai
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            setIsUnfolded(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isUnfolded]);

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${isUnfolded ? styles.open : ""}`}
      style={{ "--delay": `${(index % 3) * 220}ms` }}
    >
      <div className={styles.paper}>
        <Border />
        <Sparkles />
        <article className={styles.content}>
          <Motif kind={event.icon} src={event.motifSrc} />
          {event.hindiTitle && (
            <p className={styles.hindi}>{event.hindiTitle}</p>
          )}
          <h3
            className={`${styles.title} ${event.title.length > 18 ? "se-long" : ""}`}
          >
            {event.title}
          </h3>
          <span className={styles.rule} />
          <p className={styles.date}>{event.date}</p>
          <p className={styles.time}>{event.time}</p>
          {event.tagline && <p className={styles.tagline}>{event.tagline}</p>}

          <div className={styles.actions}>
            {mapUrl && (
              <a
                className={styles.map}
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MapPin size="1.2em" aria-hidden="true" />
                View Location
              </a>
            )}
            {calUrl && (
              <a
                className={styles.map}
                href={calUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CalendarPlus size="1.2em" aria-hidden="true" />
                Add to Calendar
              </a>
            )}
          </div>
        </article>
      </div>
      <div className={`${styles.roll} ${styles.rollTop}`}>
        <Roll />
      </div>
      <div className={`${styles.roll} ${styles.rollBottom}`}>
        <Roll />
      </div>
    </div>
  );
}

function EventsCarousel({ events = [], coupleLabel }) {
  if (!events.length) {
    return (
      <p className={styles.notice}>
        <style>{CSS}</style>Wedding events will be announced soon.
      </p>
    );
  }

  return (
    <div className={styles.section}>
      <style>{CSS}</style>
      <Defs />

      <div
        className={styles.grid}
        role="region"
        aria-label="Wedding ceremony cards"
      >
        {events.map((event, index) => (
          <UnfoldingEventCard
            key={event.id}
            event={event}
            index={index}
            coupleLabel={coupleLabel}
          />
        ))}
      </div>
    </div>
  );
}

export default EventsCarousel;
