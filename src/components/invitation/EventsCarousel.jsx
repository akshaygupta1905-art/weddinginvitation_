import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  CalendarPlus,
  Clock,
  Flower2,
  Heart,
  MapPin,
  Music,
  Sparkles,
  Sun,
} from "lucide-react";

const EVENT_ICONS = {
  haldi: Sun,
  mehendi: Flower2,
  sangeet: Music,
  wedding: Heart,
  reception: Sparkles,
};

// Escape special characters for iCalendar format
function escapeIcsText(value = "") {
  return String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

function downloadIcsFile(event, coupleLabel) {
  if (!event.calendarStart) return;

  const cleanTitle = `${coupleLabel} — ${event.title}`;

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Royal Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.calendarStart}@royal-invitation`,
    `DTSTAMP:${new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "")}`,
    `DTSTART:${event.calendarStart}`,
    `DTEND:${event.calendarEnd || event.calendarStart}`,
    `SUMMARY:${escapeIcsText(cleanTitle)}`,
    `DESCRIPTION:${escapeIcsText(event.tagline)}`,
    `LOCATION:${escapeIcsText(event.venue)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], {
    type: "text/calendar;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${event.id}-wedding-invitation.ics`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  // Delay cleanup to allow the browser to begin downloading
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function UnfoldingEventCard({ event, index, onAddToCalendar }) {
  const cardRef = useRef(null);

  const [isUnfolded, setIsUnfolded] = useState(() => {
    if (typeof window === "undefined") return false;

    return (
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );
  });

  const [isSettled, setIsSettled] = useState(isUnfolded);

  const Icon = EVENT_ICONS[event.id] || Sparkles;

  useEffect(() => {
    const node = cardRef.current;

    if (!node || isUnfolded) return;

    if (!("IntersectionObserver" in window)) {
      setIsUnfolded(true);
      setIsSettled(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsUnfolded(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [isUnfolded]);

  useEffect(() => {
    if (!isUnfolded || isSettled) return;

    const timer = window.setTimeout(() => {
      setIsSettled(true);
    }, 950);

    return () => window.clearTimeout(timer);
  }, [isUnfolded, isSettled]);

  return (
    <div
      ref={cardRef}
      className={`event-scroll-item${
        isUnfolded ? " is-unfolded" : ""
      }${isSettled ? " is-settled" : ""}`}
      style={{
        "--event-delay": `${index % 2 === 0 ? 0 : 120}ms`,
      }}
    >
      <div
        className="event-scroll-rod event-scroll-rod--top"
        aria-hidden="true"
      />

      <div className="event-scroll-body">
        <div className="event-scroll-clip">
          <div className="event-scroll-inner">
            <article className={`event-card event-card--${event.accent}`}>
              <span className="event-card__ornament" aria-hidden="true">
                <Icon size={22} />
              </span>

              <p className="event-card__hindi">{event.hindiTitle}</p>

              <h3 className="event-card__title">{event.title}</h3>

              <p className="event-card__tagline">{event.tagline}</p>

              <div className="event-card__divider" aria-hidden="true">
                ✦ ─── ✦
              </div>

              <ul className="event-card__meta">
                <li>
                  <Calendar size={14} aria-hidden="true" />
                  <span>{event.date}</span>
                </li>

                <li>
                  <Clock size={14} aria-hidden="true" />
                  <span>{event.time}</span>
                </li>

                <li>
                  <MapPin size={14} aria-hidden="true" />
                  <span>{event.venue}</span>
                </li>
              </ul>

              <button
                type="button"
                className="event-card__cal-btn"
                onClick={() => onAddToCalendar(event)}
              >
                <CalendarPlus size={14} aria-hidden="true" />
                <span>Add to Calendar</span>
              </button>
            </article>
          </div>
        </div>
      </div>

      <div
        className="event-scroll-rod event-scroll-rod--bottom"
        aria-hidden="true"
      />
    </div>
  );
}

function EventsCarousel({ events = [], coupleLabel }) {
  const [notice, setNotice] = useState("");
  const noticeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  const showNotice = (message) => {
    setNotice(message);

    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
    }

    noticeTimerRef.current = window.setTimeout(() => {
      setNotice("");
    }, 3600);
  };

  const handleAddToCalendar = (event) => {
    if (event.calendarStart) {
      downloadIcsFile(event, coupleLabel);
      showNotice(`${event.title} calendar invite downloaded.`);
    } else {
      showNotice(`${event.title} date & time will be announced soon.`);
    }
  };

  if (!events.length) {
    return (
      <p className="events-notice">Wedding events will be announced soon.</p>
    );
  }

  return (
    <div className="events-scroll-section">
      <div
        className="events-unfold-grid"
        role="region"
        aria-label="Wedding ceremony cards"
      >
        {events.map((event, index) => (
          <UnfoldingEventCard
            key={event.id}
            event={event}
            index={index}
            onAddToCalendar={handleAddToCalendar}
          />
        ))}
      </div>

      <p className="events-notice" role="status" aria-live="polite">
        {notice}
      </p>
    </div>
  );
}

export default EventsCarousel;
