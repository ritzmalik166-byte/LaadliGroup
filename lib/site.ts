const L = (w: number, h: number, suf = "") => `/assets/images/Laadli-Website-Images-Home-Page-${w}-${h}px${suf}.jpg`;
/** Responsive Laadli artwork sets: src (largest) + srcSet for all devices. */
export const laadli = {
  flute: { src: L(500, 640), srcSet: `${L(266, 341)} 266w, ${L(500, 640)} 500w`, mobile: L(309, 305) },
  gaushala: { src: L(900, 1200, "-2"), srcSet: `${L(600, 800, "-2")} 600w, ${L(720, 960, "-2")} 720w, ${L(900, 1200, "-2")} 900w` },
  krishna: { src: L(440, 728), srcSet: `${L(347, 573)} 347w, ${L(426, 704)} 426w, ${L(440, 728)} 440w` },
};

export const site = {
  name: "Laadli Group",
  legalName: "Laadli Infra Private Limited",
  tagline: "Where Dreams Come Home",
  url: "https://www.laadligroup.com",
  whatsapp: "https://wa.me/917037030598",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  title: "Laadli Group | Homes in Vrindavan",
  description:
    "Contemporary homes in the land of Shri Krishna, shaped by the calm of the Yamuna, the colours of the peacock and the timeless spirit of Vrindavan.",
  phone: { href: "tel:+917037030598", nav: "+91 70370 30598", display: "+91 703-703-0598" },
  email: { sales: "sales@laadligroup.in", info: "info@laadligroup.com", careers: "careers@laadligroup.in" },
  map: "https://maps.app.goo.gl/hM65YTwyVA24okzZ6",
  social: {
    instagram: "https://www.instagram.com/laadligroup.in/",
    facebook: "https://www.facebook.com/laadligroup.in",
    linkedin: "https://www.linkedin.com/company/laadligroup/",
  },
  // Banner film, streamed from blob storage.
  film: "https://otherassets.blob.core.windows.net/rmw/Laadli%20GovindVan%204k%20Walkthrough%20(1)%20(1).mp4",
};

export const menu = [
  { label: "About", href: "/#story" },
  { label: "Projects", href: "/#projects" },
  { label: "Amenities", href: "/#amenities" },
  { label: "Vrindavan", href: "/#braj" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#visit" },
];

export const heroFacts = [
  { label: "LOCATION", value: "Chandrodaya Temple Road" },
  { label: "DEVELOPED", value: "50+ acres of thoughtful land" },
  { label: "COMMUNITY", value: "1200+ happy families" },
  { label: "IN PROGRESS", value: "10+ acres under construction" },
];

export const stats = [
  { value: 4, label: "Projects delivered" },
  { value: 1200, label: "Happy families" },
  { value: 75, label: "Team members" },
  { value: 50, label: "Acres developed" },
  { value: 10, label: "Acres under construction" },
];

export const advantages = [
  { title: "The spiritual heart", text: "Moments from the temples, ghats and parikrama marg that make Vrindavan one of India’s most visited spiritual destinations." },
  { title: "Connected to the capital", text: "The Yamuna Expressway links Mathura with Delhi NCR and Agra, with Noida International Airport at Jewar on the same corridor." },
  { title: "A region on the rise", text: "Better roads, growing tourism and rising demand for quality homes make Braj a rewarding place to put down roots." },
];


export const projectTiles = [
  { title: "Low-density living", text: "Generous plots and open greens that give every home room to breathe." },
  { title: "Vastu-conscious planning", text: "Layouts oriented for natural light, cross ventilation and a sense of calm." },
  { title: "Secure gated community", text: "Controlled entry and round-the-clock security for complete peace of mind." },
  { title: "Minutes from the temples", text: "Close to ISKCON, Prem Mandir and the ghats of the Yamuna." },
];

// Amenities as listed on laadligroup.com.
export const amenities = [
  { image: "amenity-gaushala", set: laadli.gaushala, title: "Gaushala", text: "A shelter for cows, kept in the spirit of seva that Braj has always known." },
  { image: "amenity-meditation", title: "Meditation Center", text: "Quiet, open space set aside for stillness, breath and morning light." },
  { image: "amenity-golf", title: "Mini Golf Course", text: "Rolling greens for an unhurried round, a few steps from home." },
  { image: "amenity-resort", title: "Resort", text: "Leisure and hospitality within the community, for family and guests." },
  { image: "amenity-gym", title: "Open Gym", text: "Outdoor fitness under the trees, for every age in the family." },
  { image: "amenity-pool", title: "Swimming Pool", text: "Clear water and open sky, for laps in the morning and calm in the evening." },
];

export const moreAmenities = ["Club House", "Kids’ Play Area", "Landscape Garden", "Jogging Tracks", "Sports Complex", "24×7 Security"];

// `src` is a full path so the gallery can mix renders and project photographs.
export const gallery = [
  { src: "/assets/images/aerial-masterplan.jpg", ratio: "760/540", caption: "Masterplan at golden hour" },
  { src: "/assets/photos/gv-hero.webp", ratio: "900/540", caption: "Laadli Govindvan, entrance" },
  { src: "/assets/images/living-room.jpg", ratio: "400/540", caption: "Residence interiors" },
  { src: "/assets/photos/sv-hero.webp", ratio: "900/540", caption: "Laadli Shyamavan, arched gateway" },
  { src: "/assets/images/villa-blue-hour.jpg", ratio: "640/540", caption: "Villa at blue hour" },
  { src: "/assets/photos/gv-family-walk.webp", ratio: "640/540", caption: "Open greens" },
  { src: "/assets/photos/sv-z-padma.webp", ratio: "560/540", caption: "Padma Sarovar" },
  { src: "/assets/images/boulevard.jpg", ratio: "560/540", caption: "Arrival boulevard" },
  { src: "/assets/photos/sv-z-mayur.webp", ratio: "560/540", caption: "Mayur Chowk" },
  { src: "/assets/images/amenity-pool.jpg", ratio: "400/540", caption: "Resort pool" },
];

export type PlaceGroup = "spiritual" | "connectivity" | "everyday";

export const placeGroups: { key: PlaceGroup; label: string }[] = [
  { key: "spiritual", label: "Spiritual" },
  { key: "connectivity", label: "Connectivity" },
  { key: "everyday", label: "Everyday needs" },
];

// Laadli Group site, from the Google Maps link in `site.map`.
export const sitePin = { name: "Laadli Group", sub: "Chandrodaya Temple Road", lat: 27.5724625, lng: 77.6505469 };

// `pin` = real coordinates (lat, lng) of each landmark, shown on the map.
export const places: { name: string; km: number; groups: PlaceGroup[]; pin?: [number, number] }[] = [
  { name: "ISKCON Vrindavan", km: 3, groups: ["spiritual"], pin: [27.572499055132344, 77.67791852166904] },
  { name: "Prem Mandir", km: 4, groups: ["spiritual"], pin: [27.57217050046987, 77.67213303146615] },
  { name: "Banke Bihari Temple", km: 6, groups: ["spiritual"], pin: [27.58025258240416, 77.70170386954308] },
  { name: "Shri Krishna Janmabhoomi", km: 12, groups: ["spiritual"], pin: [27.504864697076002, 77.66976411242577] },
  { name: "Mathura Junction", km: 14, groups: ["spiritual", "connectivity"], pin: [27.480926765020616, 77.67441438093367] },
  { name: "Yamuna Expressway", km: 15, groups: ["spiritual", "connectivity"], pin: [27.830012546394812, 77.72798165790417] },
];

export const img = (name: string) => `/assets/images/${name}.jpg`;
export const icon = (name: string) => `/assets/icons/${name}.svg`;
export const photo = (name: string) => `/assets/photos/${name}.webp`;

// ── Content carried over from laadligroup.com ──

export const ethos = [
  {
    eyebrow: "Who we are", title: "Homes shaped by", em: "care.", image: "township-aerial",
    alt: "Aerial view of a Laadli Group community at dusk", note: "Artist’s impression",
    lead: "Laadli Group is a real estate developer devoted to creating thoughtfully designed homes in and around Vrindavan, Mathura.",
    text: "We bring together modern architecture, considered planning, and an abiding respect for the spiritual heritage of the region. For us, development is not merely about building structures — it is about crafting spaces where families can live with comfort, dignity, and a sense of belonging.",
  },
  {
    eyebrow: "Our vision", title: "Tradition and today,", em: "in harmony.", image: "madan-mohan-temple",
    alt: "The red sandstone Shri Radha Madan Mohan Temple in Vrindavan", note: "Shri Radha Madan Mohan Temple, Vrindavan. Photograph: Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0",
    lead: "We envision Vrindavan as a place where the warmth of tradition and the ease of contemporary living exist in harmony.",
    text: "Our goal is to develop residences and communities that honour the sanctity of this land while meeting the aspirations of today’s homebuyers — thoughtfully located, well built, and designed to stand the test of time.",
  },
  {
    eyebrow: "Our philosophy", title: "A home is a", em: "sanctuary.", image: "radha-krishna-kadamba", set: laadli.krishna,
    alt: "Shri Krishna playing the flute by a lotus pond at night, a calf resting beside him", note: "Devotional artwork",
    lead: "“Where Dreams Come Home” is more than a tagline — it is our commitment.",
    text: "We believe a home is a sanctuary, a place of peace and permanence. Every project is guided by attention to detail, quality of construction, and a deep respect for the devotional spirit of Vrindavan. We build not just for the present, but as a lasting part of this timeless landscape.",
  },
];

// Genuine testimonials as published on laadligroup.com.
export const testimonials = [
  { quote: "Buying at Laadli Govindvan felt less like a transaction and more like coming home. The devotion in every detail is real.", name: "Ms. Seema Khurana", project: "Laadli Govindvan" },
  { quote: "From the first site visit to handover, the team was transparent and genuinely caring. Our family couldn't be happier.", name: "Mr. Sunny Kapoor", project: "Laadli Heights" },
  { quote: "The location, the peace, the quality of construction — everything exceeded what we were promised. Truly a sacred space.", name: "Mr. Rajan Mehta", project: "Laadli Govindvan" },
  { quote: "I've invested in property before, but never with a builder this attentive. The amenities alone make it worth every rupee.", name: "Mrs. Anita Sharma", project: "Laadli Heights" },
  { quote: "Living so close to Vrindavan's spiritual heart, in a home built with such care, has been a blessing for my parents.", name: "Mr. Vikram Singh", project: "Laadli Govindvan" },
  { quote: "What stood out was the honesty. No hidden costs, no delays — just a beautiful home delivered exactly as shown.", name: "Ms. Priya Nair", project: "Laadli Heights" },
  { quote: "A rare mix of modern comfort and devotional calm. My family finally has the sanctuary we always dreamed of.", name: "Mr. Arun Gupta", project: "Laadli Govindvan" },
];

export const values = [
  { letter: "C", title: "Customer Delight", text: "At Laadli, we create warm, transparent and truly differentiated experiences for every family that trusts us with their home." },
  { letter: "O", title: "Ownership", text: "We take ownership of business goals and collaborate with the organisation's best interests at heart." },
  { letter: "R", title: "Result Orientation", text: "We act with focus and deliver results consistently — on quality, on timelines and on every promise we make." },
  { letter: "E", title: "Ethics", text: "We work with honesty and full compliance to build an ethical, respectful work environment." },
];

// These pages live on the main website.
export const stories = [
  { title: "Careers at Laadli", tag: "Company", text: "Join a purpose-driven team building sacred, thoughtfully crafted spaces in Vrindavan — where growth is rooted in devotion and care.", href: "https://www.laadligroup.com/careers/", image: "careers-team" },
  { title: "Media Hub", tag: "News & Media", text: "Your go-to source for the latest updates, launches, and announcements from across the Laadli Group.", href: "https://www.laadligroup.com/news-media/#media-hub", image: "media-hub" },
  { title: "Laadli Blog", tag: "Journal", text: "Insights, stories, and perspectives on sacred living, real estate, and life in Vrindavan.", href: "https://www.laadligroup.com/news-media/#blog", image: "blog" },
];

// Places of Braj. Descriptions are limited to widely documented facts; photo credits must stay.
export const braj = [
  { name: "Shri Banke Bihari Ji", where: "Vrindavan", image: "phool-bangla", text: "Among the most beloved temples of Vrindavan, home to Shri Krishna as Banke Bihari. Devotees fill its lanes from early morning, carrying flowers for darshan. Pictured: a phool bangla, the temple's summer decoration of fresh flowers.", credit: "Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0" },
  { name: "Prem Mandir", where: "Vrindavan", image: "prem-mandir", text: "A temple of white marble dedicated to Shri Radha Krishna, established by Jagadguru Shri Kripalu Ji Maharaj and opened to devotees in 2012.", credit: "Vijayanrajapuram / Wikimedia Commons, CC BY-SA 4.0" },
  { name: "The Yamuna at Keshi Ghat", where: "Vrindavan", image: "keshi-ghat", text: "The sandstone ghat where Vrindavan meets the Yamuna. Each evening the river is honoured here with lamps and aarti.", credit: "Aliva Sahoo / Wikimedia Commons, CC BY-SA 3.0" },
  { name: "Shri Krishna Janmasthan", where: "Mathura", image: "janmasthan-mathura", text: "The temple complex in Mathura revered as the birthplace of Shri Krishna, a short drive from Vrindavan.", credit: "Diego Delso / Wikimedia Commons, CC BY-SA 3.0" },
  { name: "Shri Radha Rani Temple", where: "Barsana", image: "radharani-temple-barsana", text: "On a hill above Barsana, the town revered as the home of Shri Radha Rani, stands the temple devotees lovingly call Shriji Mandir.", credit: "Kridha20 / Wikimedia Commons, CC BY-SA 4.0" },
  { name: "Kusum Sarovar", where: "Govardhan", image: "kusum-sarovar-chhatris", text: "Sandstone pavilions beside a sacred reservoir on the Govardhan parikrama path, still and golden at first light.", credit: "Ashishsharmaaa / Wikimedia Commons, CC BY-SA 4.0" },
];

export const offices = [
  { title: "Corporate Office", lines: ["Laadli Group Infra Pvt. Ltd.,", "Near Omaxe Eternity,", "Vrindavan, Uttar Pradesh – 281121"], map: "https://maps.app.goo.gl/hM65YTwyVA24okzZ6" },
  { title: "Noida Office", lines: ["2B, Tapasya Corp Heights,", "Noida–Greater Noida Expressway, Sector 126,", "Noida, Uttar Pradesh – 201313"], map: "https://www.google.com/maps/search/?api=1&query=Tapasya+Corp+Heights+Sector+126+Noida+201313" },
];
