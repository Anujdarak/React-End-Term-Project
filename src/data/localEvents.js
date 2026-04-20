// Local hardcoded events — always visible to every visitor
const localEvents = [
  {
    id: "local-1",
    title: "Puducherry Food & Culture Festival",
    description:
      "Celebrate the rich culinary heritage of Puducherry with live cooking demos, street food stalls, folk music, and traditional dance performances from across the region.",
    category: "Festival",
    location: "Goubert Avenue, White Town, Puducherry",
    date: "2026-05-03",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&auto=format&fit=crop",
    likes: ["u1", "u2", "u3"],
    rsvps: ["u1", "u2"],
    createdAt: { seconds: 1745000001 },
    isLocal: true,
  },
  {
    id: "local-2",
    title: "Auroville Sustainability Summit",
    description:
      "Join researchers, architects, and eco-enthusiasts for a one-day summit on sustainable living, green architecture, and renewable energy innovations inspired by Auroville.",
    category: "Workshop",
    location: "Auroville, Tamil Nadu",
    date: "2026-05-10",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&auto=format&fit=crop",
    likes: ["u1"],
    rsvps: ["u1", "u3", "u4"],
    createdAt: { seconds: 1745000002 },
    isLocal: true,
  },
  {
    id: "local-3",
    title: "Coastal Cleanup Drive – Promenade Beach",
    description:
      "Be part of a community-led beach cleanup at the iconic Promenade. Gloves and bags provided. Help keep our coastline clean and raise awareness about ocean plastic pollution.",
    category: "Community",
    location: "Promenade Beach, Puducherry",
    date: "2026-05-17",
    image:
      "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=800&auto=format&fit=crop",
    likes: ["u2", "u5"],
    rsvps: ["u2", "u5", "u6"],
    createdAt: { seconds: 1745000003 },
    isLocal: true,
  },
  {
    id: "local-4",
    title: "French Quarter Heritage Walk",
    description:
      "Explore the charming lanes of White Town with a guided heritage walk. Learn about Puducherry's French colonial history, architecture, and the stories behind its iconic mustard-yellow buildings.",
    category: "Cultural",
    location: "Romain Rolland Street, White Town, Puducherry",
    date: "2026-05-24",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800&auto=format&fit=crop",
    likes: ["u1", "u3", "u7"],
    rsvps: ["u1", "u7"],
    createdAt: { seconds: 1745000004 },
    isLocal: true,
  },
  {
    id: "local-5",
    title: "Tamil Nadu Startup Meetup – Pondicherry Edition",
    description:
      "Network with founders, investors, and developers at this monthly startup meetup. Featuring lightning talks, a pitch session, and open networking over coffee.",
    category: "Tech",
    location: "iHub, Puducherry University Campus",
    date: "2026-05-30",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop",
    likes: ["u4", "u5", "u8"],
    rsvps: ["u4", "u8", "u9"],
    createdAt: { seconds: 1745000005 },
    isLocal: true,
  },
  {
    id: "local-6",
    title: "Sunset Yoga on the Beach",
    description:
      "Wind down your week with a free community yoga session by the sea. Suitable for all levels — just bring a mat and yourself. Led by certified instructors from the Sri Aurobindo Ashram.",
    category: "Wellness",
    location: "Serenity Beach, Puducherry",
    date: "2026-06-07",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop",
    likes: ["u2", "u6", "u10"],
    rsvps: ["u2", "u6"],
    createdAt: { seconds: 1745000006 },
    isLocal: true,
  },
  {
    id: "local-7",
    title: "Live Jazz Night at Café des Arts",
    description:
      "An intimate evening of jazz and bossa nova performed by local and visiting musicians. Enjoy craft cocktails, French pastries, and soulful music in the heart of White Town.",
    category: "Music",
    location: "Café des Arts, Puducherry",
    date: "2026-06-14",
    image:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&auto=format&fit=crop",
    likes: ["u3", "u7", "u11"],
    rsvps: ["u3", "u7", "u11", "u12"],
    createdAt: { seconds: 1745000007 },
    isLocal: true,
  },
  {
    id: "local-8",
    title: "Photography Walk – Temples & Backstreets",
    description:
      "A guided photography walk through Puducherry's Tamil Quarter, capturing the vivid colours of temple gopurams, flower markets, and morning street life. Open to all skill levels.",
    category: "Art",
    location: "Manakula Vinayagar Temple, Puducherry",
    date: "2026-06-21",
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&auto=format&fit=crop",
    likes: ["u1", "u9"],
    rsvps: ["u1", "u9", "u13"],
    createdAt: { seconds: 1745000008 },
    isLocal: true,
  },
  {
    id: "local-9",
    title: "Coastal Cycling Challenge",
    description:
      "A 40 km cycling route along the East Coast Road from Puducherry to Mahabalipuram. All fitness levels welcome. Helmets mandatory. Refreshment stops every 10 km.",
    category: "Sports",
    location: "Paradise Beach, Puducherry",
    date: "2026-06-28",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop",
    likes: ["u5", "u8", "u14"],
    rsvps: ["u5", "u8"],
    createdAt: { seconds: 1745000009 },
    isLocal: true,
  },
  {
    id: "local-10",
    title: "Handloom & Handicraft Expo",
    description:
      "Browse and buy directly from local artisans showcasing handloom sarees, pottery, leather goods, and handmade jewellery. Live weaving demonstrations throughout the day.",
    category: "Festival",
    location: "Indira Gandhi Sports Complex, Puducherry",
    date: "2026-07-05",
    image:
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&auto=format&fit=crop",
    likes: ["u6", "u10", "u15"],
    rsvps: ["u6", "u10", "u15", "u16"],
    createdAt: { seconds: 1745000010 },
    isLocal: true,
  },
  {
    id: "local-11",
    title: "Web Dev Workshop for Beginners",
    description:
      "A hands-on full-day workshop covering HTML, CSS, and JavaScript fundamentals. Ideal for students and career changers. Laptops required. Lunch and refreshments included.",
    category: "Tech",
    location: "Pondicherry Engineering College, Puducherry",
    date: "2026-07-12",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop",
    likes: ["u4", "u12"],
    rsvps: ["u4", "u12", "u17"],
    createdAt: { seconds: 1745000011 },
    isLocal: true,
  },
  {
    id: "local-12",
    title: "Monsoon Mela – Art & Music Carnival",
    description:
      "Welcome the monsoon with an open-air carnival featuring indie bands, street art installations, food trucks, and workshops on pottery and mural painting.",
    category: "Music",
    location: "Bharati Park, Puducherry",
    date: "2026-07-19",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&auto=format&fit=crop",
    likes: ["u1", "u2", "u3", "u7", "u11"],
    rsvps: ["u1", "u2", "u7"],
    createdAt: { seconds: 1745000012 },
    isLocal: true,
  },
];

export default localEvents;
