// Centralized wedding details configuration.
// Replace clearly marked placeholder values with confirmed details when ready.

export const weddingConfig = {
  couple: {
    bride: "Nandani",
    groom: "Aditya",
    monogram: "N & A",
    // Set photoUrl to a path inside /public (e.g. "/images/couple/portrait.jpg")
    photoUrl: null,
    photoAlt: "Nandani and Aditya portrait",
  },

  headings: {
    invocation: "॥ श्री गणेशाय नमः ॥",
    hindiTitle: "शुभ विवाह",
    eyebrow: "With the Divine Blessings of Lord Ganesha",
  },

  dateDisplay: "Wedding Date — To Be Announced",
  cityDisplay: "City — To Be Announced",

  invitationMessage: {
    hindiHeading: "सादर आमंत्रण",
    hindiLines: [
      "मंगल परिणय के इस पावन अवसर पर,",
      "हम आपको एवं आपके समस्त परिवार को सादर आमंत्रित करते हैं।",
      "आपकी स्नेहमयी उपस्थिति एवं शुभाशीष हमारे लिए अमूल्य हैं।",
    ],
    englishHeading: "A Royal Invitation",
    englishBody:
      "With boundless joy and gratitude, we warmly invite you and your cherished family to grace the auspicious union of Nandani and Aditya, and bestow your heartfelt blessings as they begin a lifelong journey of love, harmony, and togetherness.",
    familyBlessings: {
      brideFamily: "[Bride's Parents & Family Names — To Be Added]",
      groomFamily: "[Groom's Parents & Family Names — To Be Added]",
    },
  },

  events: [
    {
      id: "haldi",
      title: "Haldi",
      hindiTitle: "हल्दी समारोह",
      tagline: "Blessings of turmeric, sunlight & joy",
      date: "Date — To Be Announced",
      time: "Time — To Be Announced",
      venue: "Venue — To Be Announced",
      accent: "marigold",
      // Optional ISO strings once confirmed, e.g. "20270118T050000Z"
      calendarStart: null,
      calendarEnd: null,
    },
    {
      id: "mehendi",
      title: "Mehendi",
      hindiTitle: "मेहंदी उत्सव",
      tagline: "Fragrant henna, folk melodies & laughter",
      date: "Date — To Be Announced",
      time: "Time — To Be Announced",
      venue: "Venue — To Be Announced",
      accent: "emerald",
      calendarStart: null,
      calendarEnd: null,
    },
    {
      id: "sangeet",
      title: "Sangeet",
      hindiTitle: "संगीत संध्या",
      tagline: "An evening of royal music, dance & celebration",
      date: "Date — To Be Announced",
      time: "Time — To Be Announced",
      venue: "Venue — To Be Announced",
      accent: "wine",
      calendarStart: null,
      calendarEnd: null,
    },
    {
      id: "wedding",
      title: "Wedding",
      hindiTitle: "शुभ विवाह",
      tagline: "Sacred pheras & eternal vows of togetherness",
      date: "Date — To Be Announced",
      time: "Time — To Be Announced",
      venue: "Venue — To Be Announced",
      accent: "burgundy",
      calendarStart: null,
      calendarEnd: null,
    },
    {
      id: "reception",
      title: "Reception",
      hindiTitle: "प्रीतिभोज",
      tagline: "A grand evening welcoming the newlyweds",
      date: "Date — To Be Announced",
      time: "Time — To Be Announced",
      venue: "Venue — To Be Announced",
      accent: "gold",
      calendarStart: null,
      calendarEnd: null,
    },
  ],

  venue: {
    name: "Venue Name — To Be Announced",
    address: "Full Address, City, State & PIN Code — To Be Added",
    note: "Exact palace address and map pin will be updated once confirmed.",
    // Paste your Google Maps embed URL here when available
    mapEmbedUrl: null,
    // Paste your Google Maps directions URL here when available
    directionsUrl: null,
  },

  audio: {
    // Provide a licensed audio file path in /public (e.g. "/audio/royal-theme.mp3")
    src: null,
    label: "Ambient Placeholder Audio",
  },

  closing: {
    hindiBlessing: "॥ शुभम् भवतु · मंगलम् ॥",
    heading: "Thank You",
    message:
      "Your presence, warmth, and blessings mean the world to our families. We eagerly look forward to celebrating these sacred moments together with you.",
    signOff: "With Love & Warm Regards",
  },
};
