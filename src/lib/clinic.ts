export const clinic = {
  name: "Cyrus Medical Centre",
  subline: "General Medicine · Surgery · Paediatrics",
  url: "https://cyrusmedicalcentre.com",
  rating: "4.9",
  reviewCount: "122",
  consultFee: "250",
  doctor: {
    name: "Dr. Rufus Ranjitsingh Edwin",
    quals: "MS – General Surgery, MBBS",
    experience: "8 years",
  },
  phoneDisplay: "098416 83333",
  phoneIntl: "+91 98416 83333",
  tel: "+919841683333",
  whatsapp: "919841683333",
  address: {
    line1: "21/10, Anna Nedum Pathai",
    line2: "Choolaimedu",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600094",
    country: "IN",
  },
  geo: {
    latitude: 13.062557,
    longitude: 80.220323,
  },
  hours: "Mon–Sat 8:00 AM – 10:00 PM",
  hoursNote: "Open · closes 10:30 pm",
  mapsSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7959710.289345017!2d70.46624162499998!3d13.06255700000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5267d15bbfb0f3%3A0xf680c01ec7e4e7bc!2sCyrus%20Medical%20Centre!5e0!3m2!1sen!2sin!4v1781876453909!5m2!1sen!2sin",
} as const;

export const fullAddress = `${clinic.address.line1}, ${clinic.address.line2}, ${clinic.address.city}, ${clinic.address.region} ${clinic.address.postalCode}`;

export const waLink = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text)}`;

export const waDefault = waLink(
  "Hi Cyrus Medical Centre, I'd like to book an appointment. My name is __ and I'd like to come in for __."
);

export const telLink = `tel:${clinic.tel}`;

export type Cluster = {
  id: string;
  name: string;
  blurb: string;
  items: string[];
  accent: "green" | "sky";
};

export const clusters: Cluster[] = [
  {
    id: "everyday",
    name: "Everyday Medicine",
    blurb: "The first stop for the whole family — when something feels off, start here.",
    items: [
      "Family / General physician",
      "Fever, cough & cold",
      "Asthma & COPD",
      "Pneumonia",
      "Tonsils",
    ],
    accent: "green",
  },
  {
    id: "surgery",
    name: "Surgery — Non-Surgical & Laser",
    blurb: "Modern options for piles, fissure and fistula — many treated without open surgery.",
    items: [
      "Piles (non-surgical options)",
      "Fissure",
      "Fistula",
      "Pilonidal sinus",
      "Cuts & wounds",
    ],
    accent: "green",
  },
  {
    id: "skin-hair",
    name: "Skin & Hair",
    blurb: "Dermatology and hair restoration, from everyday skin concerns to transplants.",
    items: [
      "Dermatology",
      "FUE / DHI hair transplant",
      "PRP therapy",
      "Anti-ageing",
      "Aesthetic treatments",
    ],
    accent: "green",
  },
  {
    id: "diagnostics",
    name: "Diagnostics — in-house Medall lab",
    blurb: "Blood work and scans on site, so you get answers without a second trip.",
    items: [
      "Blood tests",
      "HbA1c",
      "Cholesterol",
      "Glucose tolerance",
      "CRP",
      "CBCT digital radiography",
    ],
    accent: "sky",
  },
  {
    id: "specialised",
    name: "Specialised Care",
    blurb: "Focused, careful attention for the things that need a steadier hand.",
    items: ["Diabetic foot", "Paediatrics", "Burn & wound care"],
    accent: "green",
  },
];

// Finder pills → each maps to a cluster id it scrolls to.
export const finderPills: { label: string; target: string }[] = [
  { label: "Fever", target: "everyday" },
  { label: "Cough & cold", target: "everyday" },
  { label: "Asthma", target: "everyday" },
  { label: "Piles", target: "surgery" },
  { label: "Fissure", target: "surgery" },
  { label: "Fistula", target: "surgery" },
  { label: "Skin", target: "skin-hair" },
  { label: "Hair transplant", target: "skin-hair" },
  { label: "Blood test", target: "diagnostics" },
  { label: "HbA1c", target: "diagnostics" },
  { label: "Paediatrics", target: "specialised" },
  { label: "Diabetic foot", target: "specialised" },
  { label: "Burn care", target: "specialised" },
];

export const valueTiles = [
  {
    stat: "₹250",
    title: "Fair consults",
    body: "One honest consultation fee, no surprises — care that doesn't make you think twice about coming in.",
  },
  {
    stat: "8am–10pm",
    title: "Open six days",
    body: "Before work, after work, or on a Saturday — long hours, Monday through Saturday.",
  },
  {
    stat: "All welcome",
    title: "Inclusive & accessible",
    body: "LGBTQ+ friendly, gender-neutral toilets, a wheelchair-accessible entrance and on-site parking.",
  },
  {
    stat: "In-house",
    title: "Medall lab on site",
    body: "Tests and results under one roof — no second trip across town for your blood work.",
  },
];

export const testimonials = [
  {
    quote:
      "Compassionate, professional staff from start to finish, and Dr. Rufus took the time to explain everything clearly.",
    name: "Google review",
  },
  {
    quote:
      "Clean, modern clinic and genuinely reasonable fees — felt looked after, not rushed, even when it was urgent.",
    name: "Google review",
  },
  {
    quote:
      "Came in with a bad leg burn. The dressing was calm and meticulous, with clear instructions for caring for it at home.",
    name: "Google review",
  },
];

export const trustChips = [
  `${clinic.rating} ★ ${clinic.reviewCount} reviews`,
  `₹${clinic.consultFee} consult`,
  "LGBTQ+ friendly",
  "Wheelchair access",
  "On-site lab",
];
