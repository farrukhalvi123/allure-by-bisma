/* =====================================================================
   Allure By Bisma — site content (services, packages, gallery, about)
   ---------------------------------------------------------------------
   TODO: every price below is a SAMPLE. Replace them with the salon's
   real prices before going live. Use  price: null  to show
   "On consultation" instead of a number.

   When a backend is added, the server returns exactly this shape from
   GET /api/content, and this file becomes the offline fallback.
   ===================================================================== */
window.ALLURE_CONTENT = {

  /* ---- Images ----
     Each service and package can have an image: { file, alt }.
       file: base name in assets/img/photos/ — the site loads  <file>-640.webp  and  <file>-1200.webp
       alt:  a short description of the photo (read by Google and screen readers; keep it accurate)
     Leave "image" out and the card simply shows no photo.
     NOTE: the current photos are free-licence stock images (Unsplash) used for illustration.
     Replace them with Bisma's own work over time — original photos are better for trust and SEO. */

  /* Wide banner behind the "Your day, your look" bridal section */
  bridalBanner: { file: "bridal-banner-red-dupatta-gold-jewellery", alt: "Bride in a red dupatta with gold necklace and bridal makeup" },

  /* ---- Services menu (icon: hair | makeup | bridal | skin | nails | lashes) ---- */
  services: [
    {
      id: "hair", icon: "hair", title: "Hair",
      image: { file: "hair-styling-soft-curls-salon", alt: "Hairstylist creating soft curls with a curling iron in a salon" },
      blurb: "Cuts, colour and styling that suit your face and your life.",
      items: [
        { name: "Haircut & blow-dry",          price: 2000 },
        { name: "Blow-dry / curls / waves",    price: 1500 },
        { name: "Global colour", price: 5000 },
        { name: "Highlights / balayage",       price: 15000 },
        { name: "Keratin / protein treatment", price: 15000 },
        { name: "Party Hairdo",                price: 2500 }
      ]
    },
    {
      id: "makeup", icon: "makeup", title: "Makeup",
      image: { file: "makeup-artist-applying-eye-makeup", alt: "Makeup artist applying eye makeup to a client wearing traditional jewellery" },
      blurb: "From a soft day look to full evening glam.",
      items: [
        { name: "Signature makeup", price: 5000 },
        { name: "Party makeup",          price: 3000 },
        { name: "Engagement / Nikkah makeup", price: 18000 },
        // { name: "Eye makeup only",       price: 3000 },
        { name: "Saree / dupatta draping", price: 1000 }
      ]
    },
    {
      id: "bridal", icon: "bridal", title: "Bridal",
      image: { file: "bridal-makeup-gold-jewellery-bride", alt: "Smiling bride with bridal makeup and gold kundan jewellery" },
      blurb: "Your day, your look — planned with you, perfected on the day.",
      items: [
        { name: "Bridal makeup & hairstyling", price: 35000 },
         { name: "Hair Protien ",        price: 10000 },
         { name: "One-tone Dye",      price: 10000 },
        { name: "Bridesmaid / family makeup",  price: 8000 },
        { name: "Brow shaping & tint", price: 1500 }
      ]
    },
    {
      id: "skin", icon: "skin", title: "Skin",
      image: { file: "facial-treatment-face-mask", alt: "Beautician applying a face mask during a facial treatment" },
      blurb: "Facials and treatments for calm, glowing skin.",
      items: [
        { name: "Deep-cleansing facial", price: 4500 },
        { name: "Whitening / glow facial", price: 6000 },
        // { name: "Hydra facial",          price: 8000 },
        { name: "Full-body waxing",      price: 5000 },
        { name: "Threading (brows & face)", price: 600 }
      ]
    },
    {
      id: "nails", icon: "nails", title: "Nails",
      image: { file: "manicure-nail-salon", alt: "Nail technician giving a manicure at a nail salon" },
      blurb: "Neat, long-lasting nails, hands and feet.",
      items: [
        { name: "Signature Mani/Pedi",          price: 5000 },
        { name: "Basic Mani/Pedi",          price: 2500 },
        { name: "Gel polish",        price: 2500 },
        // { name: "Acrylic extensions", price: 6000 },
        // { name: "Nail art (per set)", price: 1500 }
      ]
    },
    // {
    //   id: "lashes", icon: "lashes", title: "Brows & Lashes",
    //   image: { file: "lash-extensions-beauty-artist", alt: "Beauty artist applying eyelash extensions to a client" },
    //   blurb: "Frame your eyes with shape and definition.",
    //   items: [
    //     { name: "Brow shaping & tint", price: 1500 },
    //     // { name: "Lash lift & tint",    price: 4500 },
    //     // { name: "Lash extensions",     price: 7000 },
    //     { name: "Strip lashes (applied)", price: 1000 }
    //   ]
    // }
  ],

  /* ---- Packages (category: everyday | party | bridal) ---- */
  packages: [
    {
      id: "glow-up", category: "everyday", name: "Glow Up",
      price: 7500, duration: "2 hours",
      image: { file: "glow-up-skincare-facial", alt: "Client relaxing during a skincare facial with a beautician" },
      summary: "A full refresh for skin, hands and hair.",
      includes: ["Deep-cleansing facial", "Manicure", "Threading", "Blow-dry"]
    },
    {
      id: "signature-transformation", category: "everyday", name: "Signature Transformation",
      price: 12000, duration: "3½ hours",
      image: { file: "pamper-day-relaxing-facial-massage", alt: "Woman enjoying a relaxing facial massage" },
      summary: "An unhurried afternoon of complete care.",
      includes: ["Glow facial", "Manicure & pedicure", "Hair protein treatment", "Threading"]
    },
    {
      id: "party-ready", category: "party", name: "Party Ready",
      price: 5000, duration: "1½ hours",
      image: { file: "party-makeup-glam-lipstick", alt: "Makeup artist applying lipstick for a glamorous party look" },
      summary: "Camera-ready glam for any evening out.",
      includes: ["Party makeup", "Hairstyling", "Strip lashes", "Dupatta setting"]
    },
    {
      id: "engagement-glam", category: "party", name: "Engagement Glam",
      price: 20000, duration: "3 hours", featured: true,
      image: { file: "engagement-nikkah-soft-glam-makeup", alt: "Bride with soft glam makeup, gold jewellery and an embroidered dupatta" },
      summary: "Soft, luminous makeup for your engagement or Nikkah.",
      includes: ["Engagement makeup", "Hairstyling", "Lashes", "Dupatta setting", "Final Touches"]
    },
    {
      id: "signature-bride", category: "bridal", name: "Signature Bride",
      price: 35000, duration: "Full session", featured: true,
      image: { file: "signature-bride-red-lehenga-bridal-makeup", alt: "Bride in a red embroidered lehenga with gold jewellery and bridal makeup" },
      summary: "Our complete look for the main event, planned with you.",
      includes: ["Bridal makeup", "Bridal hairstyling", "Jewellery & dupatta setting", "Lashes", "Free trial session"]
    },
    {
      id: "bridal-trio", category: "bridal", name: "Bridal Trio",
      price: null, duration: "3 events",
      image: { file: "bridal-trio-traditional-bridal-look", alt: "Bride in a traditional red and gold bridal outfit with jewellery" },
      summary: "One consistent look across all three of your wedding events.",
      includes: ["Three bridal looks", "Hairstyling for each event", "Pre-bridal facial", "Manicure & pedicure", "Free trial session"]
    }
  ],

  /* ---- Portfolio photos ----
     Put photos in assets/gallery/ and set "src", e.g. "assets/gallery/bride-01.jpg".
     Tiles with an empty src show an elegant placeholder until a photo is added. */
  gallery: [
    {
      src: "assets/gallery/bridal-makeup-golden-glam.jpg",
      category: "Bridal",
      caption: "Golden bridal glam",
      alt: "Bride wearing gold eye makeup and softly curled hair with traditional jewelry",
      objectPosition: "center 18%"
    },
    {
      src: "assets/gallery/bridal-hair-soft-curls.jpg",
      category: "Hair",
      caption: "Soft cascading curls",
      alt: "Long, loose curls styled for an event, photographed from behind"
    },
    {
      src: "assets/gallery/henna-nail-art.png",
      category: "Nails & Henna",
      caption: "Henna & nail art",
      alt: "Hands decorated with detailed henna patterns and turquoise nail polish"
    },
    {
      src: "assets/gallery/silver-bridal-look.jpg",
      category: "Bridal",
      caption: "Silver bridal look",
      alt: "Bride in an embroidered silver-lilac outfit with traditional jewelry and bridal makeup"
    },
    {
      src: "assets/gallery/balayage-highlights.jpg",
      category: "Hair",
      caption: "Balayage highlights",
      alt: "Long, smooth brown hair with lighter balayage highlights, viewed from behind"
    },
    {
      src: "assets/gallery/soft-glam-eye-makeup.jpg",
      category: "Makeup",
      caption: "Soft glam eye makeup",
      alt: "Close-up of softly blended eye makeup, defined lashes and brows"
    }
  ],

  /* ---- About ---- TODO: replace with Bisma's own words */
  about: {
    heading: "Meet Bisma",
    paragraphs: [
      "Allure By Bisma is a beauty salon in Wah Cantt, Punjab, offering bridal and party makeup, hairstyling, skin treatments and nail care.",
      "From a quick blow-dry to a full bridal look, every appointment starts with listening to your style and the occasion, so your look feels personal and considered."
    ],
    highlights: [
      { title: "Personal consultations", text: "Every look is planned with you first." },
      { title: "Quality products",       text: "Trusted brands, chosen for your skin type." },
      { title: "Hygiene first",          text: "Clean tools and fresh disposables for every client." },
      { title: "Bridal trials",          text: "See and refine your look before the big day." }
    ]
  }
};
