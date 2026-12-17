/* =====================================================================
   Allure By Bisma — business details
   ---------------------------------------------------------------------
   This is the ONE file to edit for contact details, hours and booking.
   Everything marked TODO is a placeholder and must be replaced before
   the site goes live.
   ===================================================================== */
window.ALLURE_CONFIG = {
  name: "Allure By Bisma",
  tagline: "Hair · Makeup · Bridal · Skin · Nails",
  description: "Beauty salon offering bridal and party makeup, hairstyling, skin treatments and nail care.",
  siteUrl: "https://allurebybisma.com/",

  /* WhatsApp number in international format, digits only — no +, spaces or leading 0.
     Example for a Pakistani mobile 0300 1234567  ->  "923001234567" */
  whatsappNumber: "923450930955",

  phoneDisplay: "+92 345 0930955",
  email: "arfayousafzai040@gmail.com",                                           // TODO: optional, e.g. "hello@allurebybisma.com"
  locations: [
    {
      id: "wah-cantt",
      name: "Wah Cantt Studio",
      address: "Wah Cantt, Punjab, Pakistan",
      addressLocality: "Wah Cantt",
      addressRegion: "Punjab",
      addressCountry: "PK",
      streetAddress: "",
      postalCode: "",
      mapUrl: "",                                      // Add this location's Google Maps share link when available
      mapEmbedUrl: "",                                 // Optional: Google Maps Embed URL for the exact pin
      latitude: null,                                  // Optional: exact pin coordinates for structured data
      longitude: null,
      hours: [
        { days: "Monday – Saturday", time: "11:00 AM – 8:00 PM",
          schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "11:00", closes: "20:00" },
        { days: "Sunday", time: "By appointment" }
      ]
    }
  ],

  instagram: "https://www.instagram.com/allurebybisma",                                       // TODO: full URL, e.g. "https://instagram.com/allurebybisma"
  facebook: "https://www.facebook.com/profile.php?id=61597271631566",                                        // TODO: full URL
  tiktok: "https://www.tiktok.com/@allurebyBisma",

  currency: "Rs.",                                     // shown before every price
  currencyCode: "PKR",                                 // ISO code, used for Google search data

  /* Time slots offered in the booking form (24-hour clock) */
  booking: {
    firstSlot: "11:00",
    lastSlot:  "19:00",
    stepMinutes: 60,
    minDaysAhead: 0,                                   // 1 = earliest booking is tomorrow
    autoOpenWhatsApp: true                             // false = show a "Send on WhatsApp" button instead
  },

  /* Backend switch — see README.md, "Adding a backend later".
     "static": everything runs in the browser, bookings go straight to WhatsApp.
     "api":    content is loaded from, and bookings are saved to, your server first. */
  backend: {
    mode: "static",
    baseUrl: "/api",
    openWhatsAppAfterSaving: true
  }
};
