export const siteConfig = {
  name: "Enterprise Garage",
  legalName: "Enterprise Garage (Oldbury) Ltd",
  tagline: "Vehicle servicing, MOTs & repairs in Oldbury",
  description:
    "Independent vehicle repair and maintenance garage in Oldbury. MOT testing, servicing, diagnostics, brakes, clutches, tyres, air conditioning and general repairs for private and commercial customers.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://enterprisegarageoldbury.co.uk",
  serviceArea: "Oldbury, Sandwell and the West Midlands",
  products: [
    "MOT Testing",
    "Servicing",
    "Diagnostics",
    "Brakes",
    "Clutches",
    "Tyres",
    "Air Conditioning",
    "Repairs",
  ],
};

export const contact = {
  // TODO: confirm email and opening hours with the owner before going live.
  address: {
    street: "Unit 4, Broadwell Business Park, Broadwell Road",
    area: "Oldbury",
    city: "Oldbury",
    postcode: "B69 4BL",
    country: "England",
    full: "Unit 4, Broadwell Business Park, Broadwell Road, Oldbury, B69 4BL",
  },
  phone: "0121 552 2302",
  phoneHref: "tel:+441215522302",
  email: "info@enterprisegarageoldbury.co.uk", // TODO: confirm real business email
  emailHref: "mailto:info@enterprisegarageoldbury.co.uk", // TODO: confirm real business email
  // TODO: placeholder opening hours — confirm actual hours with the garage.
  hours: [
    { day: "Monday", hours: "8:30 am – 5:30 pm" },
    { day: "Tuesday", hours: "8:30 am – 5:30 pm" },
    { day: "Wednesday", hours: "8:30 am – 5:30 pm" },
    { day: "Thursday", hours: "8:30 am – 5:30 pm" },
    { day: "Friday", hours: "8:30 am – 5:30 pm" },
    { day: "Saturday", hours: "8:30 am – 12:30 pm" },
    { day: "Sunday", hours: "Closed" },
  ],
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Unit+4+Broadwell+Business+Park,+Broadwell+Road,+Oldbury,+B69+4BL&t=&z=15&ie=UTF8&iwloc=&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Unit+4+Broadwell+Business+Park,+Broadwell+Road,+Oldbury,+B69+4BL",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "MOT Testing", href: "/mot-testing" },
  { label: "Servicing & Repairs", href: "/servicing" },
  { label: "Tyres & Air Con", href: "/tyres" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQs", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const trustPillars = [
  {
    title: "MOT Testing You Can Trust",
    description:
      "MOTs carried out by qualified testers, with straight-talking results and clear advice on anything that needs putting right.",
    icon: "shield" as const,
  },
  {
    title: "A Full Garage Under One Roof",
    description:
      "Servicing, diagnostics, brakes, clutches, tyres, air conditioning and general repairs — everything your vehicle needs in one place.",
    icon: "wrench" as const,
  },
  {
    title: "Private & Commercial Welcome",
    description:
      "Reliable workmanship and professional service for private motorists and commercial customers alike, right here in Oldbury.",
    icon: "car" as const,
  },
];

export const categories = [
  {
    title: "MOT Testing",
    description:
      "MOT testing for cars, vans and commercial vehicles — booked in and tested by qualified examiners.",
    tag: "Cars · vans · commercial",
    href: "/mot-testing",
    image:
      "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=800&q=80",
  },
  {
    title: "Servicing & Repairs",
    description:
      "Servicing, diagnostics, brakes, clutches and general mechanical repairs to keep you running reliably.",
    tag: "Servicing · diagnostics · brakes · clutches",
    href: "/servicing",
    image:
      "https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80",
  },
  {
    title: "Tyres & Air Conditioning",
    description:
      "Tyre supply and fitting plus air conditioning recharge and repair — quick, fairly-priced and done right.",
    tag: "Tyres · air con",
    href: "/tyres",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
  },
];

// Small, local trust cues — shown as badges rather than corporate benefit cards.
export const localTrust = [
  { label: "MOT testing", icon: "shield" as const },
  { label: "Servicing, brakes & clutches", icon: "wrench" as const },
  { label: "Tyres & air conditioning", icon: "car" as const },
  { label: "Serving Oldbury & the West Midlands", icon: "map" as const },
  { label: "Private & commercial welcome", icon: "smile" as const },
];

// Simple, customer-friendly explanation of how booking your vehicle in works.
export const bookingSteps = [
  {
    title: "Book your slot",
    text: "Give us a call on 0121 552 2302 and tell us what your vehicle needs. We'll find a time that works for you.",
    icon: "phone" as const,
  },
  {
    title: "Bring your vehicle in",
    text: "Drop it off at our garage on Broadwell Business Park, Oldbury. Private and commercial vehicles all welcome.",
    icon: "car" as const,
  },
  {
    title: "Full inspection",
    text: "Our experienced technicians check your vehicle thoroughly, whether it's an MOT, a service or a repair.",
    icon: "search" as const,
  },
  {
    title: "Clear report & fair quote",
    text: "We explain exactly what we found in plain English, with an honest, no-surprises price for any work needed.",
    icon: "receipt" as const,
  },
  {
    title: "Back on the road",
    text: "Once it's passed or the work is done, you're good to go. We're right here in Oldbury whenever you need us again.",
    icon: "check" as const,
  },
];

export const motServices = [
  {
    title: "Car & Small Van MOTs",
    description:
      "Routine MOT testing for cars and small vans, carried out by qualified testers. We'll let you know clearly whether it's passed and explain anything that needs attention.",
    features: [
      "Cars & small vans",
      "Qualified MOT testers",
      "Clear, honest results",
      "Private & commercial welcome",
    ],
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
  },
  {
    title: "Van & Commercial Vehicle MOTs",
    description:
      "MOT testing for larger vans and commercial vehicles, so your work vehicles stay legal and safe. Ideal for local businesses and fleets across Oldbury.",
    features: [
      "Vans & light commercials",
      "Great for local businesses",
      "Minimal downtime",
      "Friendly, professional service",
    ],
    image:
      "https://images.unsplash.com/photo-1600661653561-629509216228?w=800&q=80",
  },
  {
    title: "Failed? We'll Fix It & Retest",
    description:
      "Because we're a full garage as well as a test centre, any repairs needed to pass — brakes, tyres, lights and more — can be handled in-house, then retested without the hassle of a second garage.",
    features: [
      "Repairs carried out in-house",
      "Retest handled for you",
      "Quality parts",
      "No unnecessary work",
    ],
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?w=800&q=80",
  },
];

// TODO: placeholder reviews — replace with genuine customer reviews before go-live.
export const testimonials = [
  {
    name: "Michael P.",
    location: "Oldbury",
    rating: 5,
    quote:
      "Booked my car in for an MOT and a service. Friendly, honest and quick — they talked me through everything and the price was fair. Wouldn't go anywhere else now.",
  },
  {
    name: "Sandeep K.",
    location: "Smethwick",
    rating: 5,
    quote:
      "Had two new tyres fitted and my air conditioning recharged the same morning. Great service, sensible prices and a really helpful team.",
  },
  {
    name: "Laura B.",
    location: "West Bromwich",
    rating: 5,
    quote:
      "My car failed its MOT elsewhere and I was quoted a fortune. Enterprise sorted the brakes and retested it for a fraction of the price. Genuinely trustworthy.",
  },
  {
    name: "Darren M.",
    location: "Tipton",
    rating: 5,
    quote:
      "We use them for our work vans — reliable, quick turnaround and they keep us on the road. Exactly what you want from a local garage.",
  },
  {
    name: "Priya S.",
    location: "Rowley Regis",
    rating: 5,
    quote:
      "Warning light came on and they had the diagnostics done and the fault fixed the same day. Professional and no fuss. Highly recommend.",
  },
  {
    name: "Tom H.",
    location: "Halesowen",
    rating: 5,
    quote:
      "Clutch replaced at a fair price and kept me updated throughout. Proper local garage that clearly knows what they're doing.",
  },
];

export const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We're a full-service garage offering MOT testing, servicing, diagnostics, brakes, clutches, tyres, air conditioning and general vehicle repairs and maintenance — for both private and commercial customers.",
  },
  {
    question: "Do you carry out MOTs?",
    answer:
      "Yes. We carry out MOT testing for cars, vans and commercial vehicles. And because we're a full garage, if anything fails we can carry out the repairs in-house and retest — all in one place. Call us on 0121 552 2302 to book.",
  },
  {
    question: "Can you supply and fit tyres?",
    answer:
      "Yes. We supply and fit tyres to suit your vehicle and budget. Get in touch with your registration or tyre size and we'll sort it out for you.",
  },
  {
    question: "Do you service air conditioning?",
    answer:
      "We do. If your air conditioning isn't blowing cold, we offer air con recharge and repair to get it working properly again — ideal before the warmer months.",
  },
  {
    question: "Do you work on commercial vehicles?",
    answer:
      "Yes. We look after private motorists and commercial customers alike, including vans and light commercial vehicles for local businesses and fleets.",
  },
  {
    question: "What happens if my vehicle fails its MOT?",
    answer:
      "As a full garage we can carry out any repairs needed to get your vehicle through — brakes, tyres, lights and more — and then retest it. We'll always explain what's required and give you an honest price first.",
  },
  {
    question: "What areas do you cover?",
    answer:
      "We're based at Unit 4, Broadwell Business Park, Broadwell Road in Oldbury and serve customers across Oldbury, Sandwell and the wider West Midlands, including Smethwick, West Bromwich, Tipton, Rowley Regis and Halesowen.",
  },
  {
    question: "How do I book my vehicle in?",
    answer:
      "The quickest way is to call us on 0121 552 2302. Tell us what your vehicle needs and we'll find you a slot. You can also drop by the garage at Unit 4, Broadwell Business Park, Broadwell Road, Oldbury, B69 4BL.",
  },
];

export const pageMetadata = {
  home: {
    title: "Enterprise Garage (Oldbury) | MOTs, Servicing & Repairs in Oldbury",
    description:
      "Independent garage in Oldbury. MOT testing, servicing, diagnostics, brakes, clutches, tyres, air conditioning and repairs for private & commercial customers. Call 0121 552 2302.",
  },
  about: {
    title: "About Us | Enterprise Garage (Oldbury)",
    description:
      "Learn about Enterprise Garage (Oldbury) Ltd — your local independent vehicle repair and maintenance garage on Broadwell Business Park, Oldbury.",
  },
  mot: {
    title: "MOT Testing | Cars, Vans & Commercial | Enterprise Garage Oldbury",
    description:
      "MOT testing in Oldbury for cars, vans and commercial vehicles. Failed? We repair in-house and retest. Book on 0121 552 2302.",
  },
  servicing: {
    title: "Servicing & Repairs | Brakes, Clutches & Diagnostics | Enterprise Garage",
    description:
      "Full vehicle servicing and mechanical repairs in Oldbury — brakes, clutches, diagnostics and general repairs for private and commercial customers.",
  },
  tyres: {
    title: "Tyres & Air Conditioning | Enterprise Garage (Oldbury)",
    description:
      "Tyre supply and fitting plus air conditioning recharge and repair in Oldbury. Quick, fairly-priced and done right. Call 0121 552 2302.",
  },
  testimonials: {
    title: "Reviews | Enterprise Garage (Oldbury)",
    description:
      "Read what our customers say about Enterprise Garage (Oldbury) Ltd — honest MOTs, servicing, tyres and repairs in Oldbury.",
  },
  faq: {
    title: "FAQs | Enterprise Garage (Oldbury)",
    description:
      "Frequently asked questions about MOTs, servicing, tyres, air conditioning and booking at Enterprise Garage (Oldbury) Ltd.",
  },
  contact: {
    title: "Contact Us | Enterprise Garage (Oldbury)",
    description:
      "Find Enterprise Garage at Unit 4, Broadwell Business Park, Broadwell Road, Oldbury, B69 4BL. Call 0121 552 2302 to book your MOT, service or repair.",
  },
};
