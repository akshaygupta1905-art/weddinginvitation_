import { useEffect, useRef } from "react";
import {
  ArrowLeft,
  Calendar,
  ChevronDown,
  Compass,
  ExternalLink,
  ImagePlus,
  MapPin,
  RotateCcw,
} from "lucide-react";
import { weddingConfig } from "../../config/weddingConfig";
import GaneshaEmblem from "../intro/GaneshaEmblem";
import { FloralArchCrown, FloralCluster } from "../intro/FloralGarland";
import {
  CornerFiligree,
  MandalaHalo,
  RoyalDivider,
} from "../intro/RoyalOrnaments";
import EventsCarousel from "./EventsCarousel";
import InvitationPetals from "./InvitationPetals";
import MusicPlayer from "./MusicPlayer";
import "./WeddingInvitation.css";

function useScrollReveal(containerRef) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const items = root.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      // threshold 0: lamba section bhi time par dikhe
      { threshold: 0, rootMargin: "0px 0px -12% 0px" },
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [containerRef]);
}

function WeddingInvitation({ onBackToVandana, onBackToLanding }) {
  const pageRef = useRef(null);
  const {
    couple,
    headings,
    dateDisplay,
    cityDisplay,
    invitationMessage,
    events,
    venue,
    audio,
    closing,
  } = weddingConfig;
  const coupleLabel = `${couple.bride} Weds ${couple.groom}`;

  useScrollReveal(pageRef);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div ref={pageRef} className="royal-invite-site">
      {/* Persistent Minimal Royal Top Navigation */}
      <header className="invite-nav">
        <div className="invite-nav__inner">
          {onBackToVandana && (
            <button
              type="button"
              className="invite-nav__back"
              onClick={onBackToVandana}
              aria-label="Back to Ganesh Vandana envelope"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Envelope</span>
            </button>
          )}

          <nav className="invite-nav__links" aria-label="Invitation sections">
            <a href="#invite-hero">Home</a>
            <a href="#invite-message">Message</a>
            <a href="#invite-events">Events</a>
            <a href="#invite-venue">Venue</a>
          </nav>

          <span className="invite-nav__monogram" aria-hidden="true">
            {couple.monogram}
          </span>
        </div>
      </header>

      <main>
        {/* ------------------------------------------------------------------
            SECTION 1 — Wedding Hero Section
        ------------------------------------------------------------------- */}
        <section
          id="invite-hero"
          className="invite-hero"
          aria-label="Wedding Hero"
        >
          <div className="invite-hero__jaali" aria-hidden="true" />
          <div className="invite-hero__glow" aria-hidden="true" />
          <div className="invite-hero__mandala" aria-hidden="true">
            <MandalaHalo />
          </div>

          <InvitationPetals />

          <div className="invite-hero__arch-frame">
            <CornerFiligree className="invite-hero__corner invite-hero__corner--tl" />
            <CornerFiligree className="invite-hero__corner invite-hero__corner--tr" />
            <CornerFiligree className="invite-hero__corner invite-hero__corner--bl" />
            <CornerFiligree className="invite-hero__corner invite-hero__corner--br" />

            <p className="invite-hero__invocation">{headings.invocation}</p>
            <h1 className="invite-hero__hindi">{headings.hindiTitle}</h1>

            <RoyalDivider className="invite-hero__divider" />

            <p className="invite-hero__eyebrow">{headings.eyebrow}</p>

            {/* Couple Heading */}
            <h2 className="invite-hero__couple" aria-label={coupleLabel}>
              <span className="invite-hero__name">{couple.bride}</span>
              <span className="invite-hero__weds">Weds</span>
              <span className="invite-hero__name">{couple.groom}</span>
            </h2>

            {/* Decorative Arch Frame for Couple Photograph */}
            <figure className="couple-frame">
              <div className="couple-frame__halo" aria-hidden="true" />
              <div className="couple-frame__arch">
                {couple.photoUrl ? (
                  <img
                    src={couple.photoUrl}
                    alt={couple.photoAlt}
                    className="couple-frame__img"
                  />
                ) : (
                  <div
                    className="couple-frame__placeholder"
                    role="img"
                    aria-label="Couple photograph placeholder"
                  >
                    <ImagePlus size={26} aria-hidden="true" />
                    <span className="couple-frame__monogram">
                      {couple.monogram}
                    </span>
                    <span className="couple-frame__caption">
                      Couple Photograph — Coming Soon
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="sr-only">{coupleLabel}</figcaption>
            </figure>

            {/* Wedding Date & City */}
            <div className="invite-hero__details">
              <div className="hero-detail-pill">
                <Calendar size={14} aria-hidden="true" />
                <span>{dateDisplay}</span>
              </div>
              <span className="hero-detail-sep" aria-hidden="true">
                ✦
              </span>
              <div className="hero-detail-pill">
                <MapPin size={14} aria-hidden="true" />
                <span>{cityDisplay}</span>
              </div>
            </div>

            <a
              href="#invite-message"
              className="invite-hero__scroll"
              aria-label="Scroll to invitation message"
            >
              <span>Scroll to Explore</span>
              <ChevronDown size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 2 — Traditional Invitation Message Section
        ------------------------------------------------------------------- */}
        <section
          id="invite-message"
          className="invite-section invite-message-section"
        >
          <div className="invite-container reveal-on-scroll">
            <div className="parchment-card">
              <div className="parchment-card__florals" aria-hidden="true">
                <FloralArchCrown />
              </div>

              <CornerFiligree className="parchment-card__corner parchment-card__corner--tl" />
              <CornerFiligree className="parchment-card__corner parchment-card__corner--tr" />
              <CornerFiligree className="parchment-card__corner parchment-card__corner--bl" />
              <CornerFiligree className="parchment-card__corner parchment-card__corner--br" />

              <p className="section-kicker">{headings.invocation}</p>
              <h2 className="parchment-card__hindi-heading">
                {invitationMessage.hindiHeading}
              </h2>

              <div className="parchment-card__hindi-body" lang="hi">
                {invitationMessage.hindiLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <RoyalDivider className="parchment-card__divider" />

              <h3 className="parchment-card__english-heading">
                {invitationMessage.englishHeading}
              </h3>
              <p className="parchment-card__english-body">
                {invitationMessage.englishBody}
              </p>

              <div className="family-blessings">
                <div className="family-blessings__block">
                  <span className="family-blessings__label">
                    Bride&apos;s Family
                  </span>
                  <p className="family-blessings__names">
                    {invitationMessage.familyBlessings.brideFamily}
                  </p>
                </div>
                <span className="family-blessings__ornament" aria-hidden="true">
                  ✦
                </span>
                <div className="family-blessings__block">
                  <span className="family-blessings__label">
                    Groom&apos;s Family
                  </span>
                  <p className="family-blessings__names">
                    {invitationMessage.familyBlessings.groomFamily}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 3 — Wedding Events Section (Interactive Carousel)
        ------------------------------------------------------------------- */}
        <section
          id="invite-events"
          className="invite-section invite-events-section"
        >
          {/* Cards ka apna reveal hai, isliye yahan sirf heading fade hoti hai */}
          <div className="invite-container">
            <div className="section-heading-block reveal-on-scroll">
              <p className="section-kicker section-kicker--light">
                विवाह समारोह
              </p>
              <h2 className="section-title section-title--light">
                Wedding Celebrations
              </h2>
              <p className="section-subtitle section-subtitle--light">
                Swipe on mobile or use arrows to explore each auspicious
                ceremony
              </p>
            </div>

            <EventsCarousel events={events} coupleLabel={coupleLabel} />
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 4 — Wedding Venue Section
        ------------------------------------------------------------------- */}
        <section
          id="invite-venue"
          className="invite-section invite-venue-section"
        >
          <div className="invite-container reveal-on-scroll">
            <div className="section-heading-block">
              <p className="section-kicker">विवाह स्थल</p>
              <h2 className="section-title">The Royal Venue</h2>
            </div>

            <div className="venue-palace-card">
              <CornerFiligree className="venue-palace-card__corner venue-palace-card__corner--tl" />
              <CornerFiligree className="venue-palace-card__corner venue-palace-card__corner--tr" />
              <CornerFiligree className="venue-palace-card__corner venue-palace-card__corner--bl" />
              <CornerFiligree className="venue-palace-card__corner venue-palace-card__corner--br" />

              <div className="venue-info">
                <span className="venue-info__icon" aria-hidden="true">
                  <MapPin size={24} />
                </span>
                <h3 className="venue-info__name">{venue.name}</h3>
                <p className="venue-info__address">{venue.address}</p>
                <p className="venue-info__note">{venue.note}</p>

                {venue.directionsUrl ? (
                  <a
                    href={venue.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="venue-directions-btn"
                  >
                    <span>Get Directions</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="venue-directions-btn venue-directions-btn--disabled"
                    disabled
                    title="Google Maps link will be added once the venue is confirmed"
                  >
                    <Compass size={15} aria-hidden="true" />
                    <span>Get Directions (Coming Soon)</span>
                  </button>
                )}
              </div>

              <div className="venue-map-frame">
                {venue.mapEmbedUrl ? (
                  <iframe
                    src={venue.mapEmbedUrl}
                    title={`Map to ${venue.name}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                ) : (
                  <div className="venue-map-placeholder">
                    <Compass size={34} aria-hidden="true" />
                    <h4>Google Map Location</h4>
                    <p>
                      Interactive map will appear here once exact venue
                      coordinates are added.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SECTION 5 — Closing & Blessing Section
        ------------------------------------------------------------------- */}
        <section id="invite-closing" className="invite-closing">
          <div className="invite-closing__mandala" aria-hidden="true">
            <MandalaHalo />
          </div>
          <div className="invite-closing__florals" aria-hidden="true">
            <FloralCluster side="left" />
            <FloralCluster side="right" />
          </div>

          <div className="invite-container reveal-on-scroll">
            <div className="invite-closing__content">
              <div className="invite-closing__crest">
                <GaneshaEmblem />
              </div>

              <p className="invite-closing__blessing">
                {closing.hindiBlessing}
              </p>
              <h2 className="invite-closing__title">{closing.heading}</h2>

              <RoyalDivider className="invite-closing__divider" />

              <p className="invite-closing__message">{closing.message}</p>

              <p className="invite-closing__signoff">{closing.signOff}</p>
              <p className="invite-closing__couple">{coupleLabel}</p>

              <div className="invite-closing__actions">
                {onBackToVandana && (
                  <button
                    type="button"
                    className="closing-btn closing-btn--gold"
                    onClick={onBackToVandana}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>Replay Envelope</span>
                  </button>
                )}
                {onBackToLanding && (
                  <button
                    type="button"
                    className="closing-btn closing-btn--outline"
                    onClick={onBackToLanding}
                  >
                    <span>Return to Entrance</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Optional Background Music Control (Starts Paused — User-Initiated Only) */}
      <MusicPlayer src={audio.src} label={audio.label} />
    </div>
  );
}

export default WeddingInvitation;
