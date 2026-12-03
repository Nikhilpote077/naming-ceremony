// ============================================================
//  EDIT THIS ONE FILE to personalise the whole invitation.
// ============================================================
export const invitation = {
  babyName: "Our Little Princess",
  blessings: {
    top: "|| Shree Ganeshaya Namah ||",
    ceremonyTitle: "Namkaran Sohala",
    closing: "|| Shubh Aashirwad ||",
  },
  parents: { father: "Vinayak", mother: "Darshana" },
  // Optional. Leave [] to hide the grandparents line.
  grandparents: ["Mr. & Mrs. Jadhav", "Mr. & Mrs. Gavi"],

  ceremony: {
    // Countdown target. Use ISO format with your timezone offset.
    iso: "2026-12-14T11:00:00+05:30",
    timeZone: "Asia/Kolkata",
    timeLabel: "06:00 PM onwards",
  },

  venue: {
    name: "Roopali Convention Center",
    address:
      "Dharwad Rd, opp. Hind Engineering Works, Shahapur, Belagavi, Karnataka 590016",
    // Text used for Google Maps directions. Make it as precise as you can.
    mapsQuery:
      ", Dharwad Rd, opp. Hind Engineering Works, Shahapur, Belagavi, Karnataka 590016",
  },

  // Put your photo in /public and set e.g. "/baby.jpg". Empty = elegant placeholder frame.
  photoUrl: "",

  timeline: [
    {
      icon: "Sparkles",
      title: "Welcome & Greetings",
      note: "Blessings over a warm welcome",
    },
    {
      icon: "Flower2",
      title: "Traditional Naming Ceremony",
      note: "The name is revealed",
    },
    {
      icon: "HeartHandshake",
      title: "Family Blessings",
      note: "Elders bless our little one",
    },
    {
      icon: "Camera",
      title: "Photography & Celebration",
      note: "Memories to treasure",
    },
    {
      icon: "UtensilsCrossed",
      title: "Dinner & Festivities",
      note: "Join us for a festive meal",
    },
  ],

  celebrationMessage:
    "Join us as we welcome our little princess with a name chosen with love and blessings.",
  // Small, quiet credit at the very bottom. Set text to "" to hide it.
  credit: {
    text: "Crafted by @websby.nikhil",
    url: "https://www.instagram.com/websby.nikhil/",
  },
  music: {
    volume: 0.18,
    file: "/music/lullaby.mp3",
    startAt: 20, // seconds to skip at the start (0 = play from the beginning)
  },
};

export const shareText = (url) =>
  `🌸 You are invited to our little princess's naming ceremony! 🌸\n\n` +
  `${invitation.parents.father} & ${invitation.parents.mother} request the joy of your company.\n\n` +
  `Open your invitation: ${url}`;

export const ceremonyDate = () => new Date(invitation.ceremony.iso);

export const formatDate = () => {
  const d = ceremonyDate();
  const tz = invitation.ceremony.timeZone;
  return {
    full: d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: tz,
    }),
    day: d.toLocaleDateString("en-IN", { weekday: "long", timeZone: tz }),
  };
};

export const mapEmbedUrl = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(invitation.venue.mapsQuery)}&output=embed`;

export const mapsUrl = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(invitation.venue.mapsQuery)}`;
