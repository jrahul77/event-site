import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Event";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "event",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8004",
  frontendPort: 3004,
  navShowcaseLabel: "Packages & Venues",
  theme: {
  "heroBg": "from-[#09090B] via-[#120A1E] to-[#09090B]",
  "accentBg": "bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white",
  "accentText": "text-violet-400",
  "accentSoft": "bg-violet-500/10 text-violet-300 border-violet-500/25",
  "badgeDark": "bg-white/[0.05] text-fuchsia-300 border-white/15",
  "surfaceTint": "bg-[#09090B]",
  "primaryHex": "#A855F7",
  "accentHex": "#EC4899"
},
  inquiryTypes: [
  {
    "value": "wedding",
    "label": "Luxury / Destination Wedding"
  },
  {
    "value": "corporate_summit",
    "label": "Corporate Summit / Conference"
  },
  {
    "value": "product_launch",
    "label": "Brand Activation / Product Launch"
  },
  {
    "value": "concert_gala",
    "label": "Live Concert / Award Gala"
  },
  {
    "value": "venue_booking",
    "label": "Venue & Catering Quotation"
  }
],
  extraFields: [
  {
    "key": "event_date",
    "label": "Tentative Event Date",
    "placeholder": "e.g., Feb 14, 2027"
  },
  {
    "key": "guest_count",
    "label": "Estimated Guest Count",
    "placeholder": "e.g., 350 Guests"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Creative Brief & Venue Match",
    "desc": "Share your occasion, guest count, and vision; we match curated venues and themes."
  },
  {
    "step": "02",
    "title": "Itemized Proposal & Budget",
    "desc": "Receive transparent ERP quotations covering decor, staging, catering, and AV production."
  },
  {
    "step": "03",
    "title": "RSVP, Vendor & Asset Sync",
    "desc": "Track guest confirmations, VIP groups, vendor call sheets, and QR entry passes live."
  },
  {
    "step": "04",
    "title": "Flawless Live Show-Calling",
    "desc": "Our on-ground producers execute every cue from guest arrival to grand finale."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "Turnkey Event Production, Luxury Weddings & Corporate Summits ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Booking 2026-27 Destination Weddings, Corporate Summits & Live Concerts \u2014 Request a Custom Proposal!",
  "announcement_active": true,
  "hero_badge": "Turnkey Production House \u2022 Live Venue & Event ERP",
  "hero_title": "Unforgettable Galas, Summits & Celebrations \u2014 Engineered to Perfection",
  "hero_subtitle": `Browse curated event packages, signature venues, bespoke decor themes, and gourmet catering menus powered directly by our ${BRAND_LOGO_TEXT} Production ERP.`,
  "hero_cta_text": "Request Event Proposal",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Explore Venues & Packages",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Events Produced",
      "value": "950",
      "suffix": "+"
    },
    {
      "label": "Curated Partner Venues",
      "value": "120",
      "suffix": "+"
    },
    {
      "label": "Guests Checked In",
      "value": "250K",
      "suffix": "+"
    },
    {
      "label": "Client Satisfaction",
      "value": "4.9",
      "suffix": "/5"
    }
  ],
  "features_section_title": "Full-Spectrum Event Production & Execution",
  "features_section_subtitle": "Every budget line, vendor shift, guest RSVP, and QR gate scan is orchestrated through our live ERP.",
  "features_json": [
    {
      "title": "Turnkey Event Packages",
      "description": "Transparent base pricing, included guest counts, and customizable production add-ons.",
      "icon": "sparkles",
      "badge": "Curated"
    },
    {
      "title": "Signature Venues Network",
      "description": "Ballrooms, vineyard estates, convention halls, and oceanfront pavilions with verified capacity & amenities.",
      "icon": "map-pin",
      "badge": "Venues"
    },
    {
      "title": "Bespoke Decor & Lighting",
      "description": "Architectural stage design, floral installations, and synchronized lighting themes.",
      "icon": "palette",
      "badge": "Design"
    },
    {
      "title": "Gourmet Catering Curation",
      "description": "Multi-cuisine per-plate menus tailored for executive summits, weddings, and gala dinners.",
      "icon": "utensils",
      "badge": "Culinary"
    },
    {
      "title": "RSVP & QR Gate Ticketing",
      "description": "Digital invitations, VIP seating groups, and instant QR ticket verification at entry gates.",
      "icon": "qr-code",
      "badge": "Smart Entry"
    },
    {
      "title": "Live Budget & Vendor Control",
      "description": "Tax-compliant quotations, vetted vendor dispatch, and real-time production schedules.",
      "icon": "clipboard-check",
      "badge": "Precision"
    }
  ],
  "showcase_title": "Live Event Packages, Signature Venues & Production Themes",
  "showcase_subtitle": `Loaded straight from our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 compare turnkey packages, check venue capacities, and explore decor & catering concepts.`,
  "testimonials_json": [
    {
      "name": "Lauren & Tyler Hayes",
      "role": "Destination Wedding Clients",
      "organization": "Napa Valley Estate Celebration",
      "quote": "From decor moodboards to 350 guest RSVPs and multi-day vendor coordination, every single cue was flawless.",
      "rating": 5
    },
    {
      "name": "Brandon Cho",
      "role": "VP of Marketing",
      "organization": "FinEdge Americas Summit",
      "quote": "Our 1,800-attendee leadership conference ran like clockwork with zero QR check-in delays and crystal-clear budgeting.",
      "rating": 5
    },
    {
      "name": "Sophia Ramirez",
      "role": "Brand Director",
      "organization": "Luxe Atelier New York",
      "quote": "Their ability to turn a brief into a detailed itemized quotation and stunning live set is unmatched.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the packages, venues, and themes updated from your live ERP?",
      "answer": `Yes! Every venue, package rate, event category, decoration theme, and catering menu is served directly from ${BRAND_LOGO_TEXT} ERP.`
    },
    {
      "question": "How do I request a custom quotation for my event date?",
      "answer": "Submit your event type, expected guest count, and target date on our Contact page. It immediately enters our Admin Panel for our producers to craft a tailored proposal."
    },
    {
      "question": "Can you handle both corporate conferences and destination weddings?",
      "answer": "Absolutely \u2014 our specialized producer pods handle corporate summits, product launches, luxury weddings, exhibitions, and concerts."
    },
    {
      "question": "Do clients get a live portal to track schedules and invoices?",
      "answer": "Yes, confirmed clients receive access to our Client Portal to review schedules, guest lists, quotations, and payment milestones."
    }
  ],
  "cta_banner_title": "Let's Produce Your Next Landmark Event",
  "cta_banner_subtitle": "Share your vision, preferred date, and guest count \u2014 our creative producers will build a bespoke proposal.",
  "cta_banner_button_text": "Start Your Proposal",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT}`,
  "about_subtitle": "Where theatrical creativity meets military-grade ERP logistics.",
  "about_story": `${BRAND_LOGO_TEXT} is a full-service event architecture and production house backed by our proprietary Event Management ERP. Whether orchestrating an intimate luxury celebration or a 5,000-delegate corporate summit, we unify venue booking, creative staging, vendor orchestration, asset inventory, guest hospitality, and itemized sales-tax billing into one seamless experience.`,
  "mission": "To craft extraordinary live experiences delivered on time, on budget, and without operational stress.",
  "vision": "To redefine modern event production by pairing imaginative design with real-time digital execution.",
  "values_json": [
    {
      "title": "Design Craftsmanship",
      "description": "Every stage, floral palette, and lighting cue is thoughtfully custom-directed."
    },
    {
      "title": "Operational Reliability",
      "description": "Minute-by-minute run sheets, backup contingencies, and vetted vendor SLAs."
    },
    {
      "title": "Budget Transparency",
      "description": "Itemized quotations and milestone invoices with zero hidden surprises."
    }
  ],
  "team_json": [
    {
      "name": "Grant Donovan",
      "role": "Founder & Executive Producer",
      "bio": "Directed 400+ flagship corporate conferences, award galas, and luxury weddings across Los Angeles, New York, and Miami."
    },
    {
      "name": "Maya Lin",
      "role": "Head of Creative & Spatial Design",
      "bio": "Architects bespoke scenic design, floral installations, and immersive lighting."
    },
    {
      "name": "Trevor Wallace",
      "role": "Director of Venues & Operations",
      "bio": "Manages venue alliances, hospitality logistics, and live show-calling teams."
    }
  ],
  "contact_email": "concierge@thrumble-event.com",
  "contact_phone": "+1 (310) 555-0194",
  "contact_address": "8420 Melrose Place, Suite 400, Los Angeles, CA 90069",
  "business_hours": "Mon \u2013 Sat: 9:00 AM \u2013 6:30 PM PST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Information We Collect\nWhen you request an event proposal or contact ${BRAND_LOGO_TEXT}, we collect your name, email, phone number, company or family name, event preferences, venue interests, and guest estimates.\n\n## 2. How We Use Inquiry & Guest Data\nWe use your information to prepare itemized quotations, verify venue availability, coordinate vetted event vendors, and manage guest RSVPs or QR gate passes for confirmed events.\n\n## 3. Confidentiality of Private & Corporate Events\nGuest lists, VIP seating charts, budgets, and corporate keynote details are kept strictly confidential within our access-controlled ERP.\n\n## 4. Partner Disclosures & US Privacy Rights\nInformation is shared only with assigned venue managers, caterers, and production partners strictly as required to execute your contracted event. We honor applicable US state privacy rights, including the California Consumer Privacy Act (CCPA).\n\n## 5. Contact Us\nFor privacy questions or data removal requests, email concierge@thrumble-event.com.`,
  "terms_of_service_content": `## 1. Proposals & Indicative Pricing\nPackage base prices, venue day rentals, and per-plate catering rates displayed from our ERP are in USD and subject to final date availability, customization, and applicable state and local sales tax.\n\n## 2. Booking Confirmation\nEvent dates and venues are locked only upon execution of a formal Event Agreement and receipt of the agreed booking deposit.\n\n## 3. Force Majeure & Rescheduling\nRescheduling, cancellation schedules, and vendor standby terms are detailed in your individual Event Contract.\n\n## 4. Creative & Media Rights\nAll moodboards, 3D stage renders, and production blueprints remain the intellectual property of ${BRAND_LOGO_TEXT} until commissioned.\n\n## 5. Governing Law\nThese terms are governed by the laws of the State of California, subject to the jurisdiction of state and federal courts in Los Angeles County, California.`,
  "footer_description": "Enterprise event production house & turnkey ERP for luxury weddings, corporate summits, and live experiences.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/event-erp",
    "twitter": "https://x.com/event_erp",
    "instagram": "https://instagram.com/event.erp"
  },
  "primary_color": "#A855F7",
  "accent_color": "#EC4899"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "event",
  "stats": {
    "events_count": 954,
    "venues_count": 124,
    "packages_count": 18,
    "services_count": 46,
    "clients_count": 680
  },
  "categories": [
    {
      "id": 1,
      "name": "Destination Weddings",
      "slug": "weddings",
      "description": "Multi-day estate & coastal celebrations"
    },
    {
      "id": 2,
      "name": "Corporate Summits",
      "slug": "corporate",
      "description": "Keynotes, expos & executive retreats"
    },
    {
      "id": 3,
      "name": "Gala & Awards",
      "slug": "gala",
      "description": "Red-carpet productions & live concerts"
    }
  ],
  "packages": [
    {
      "id": 1,
      "event_category_id": 1,
      "name": "Napa Estate Luxury Wedding Production",
      "package_type": "Turnkey Luxury",
      "base_price": 95000,
      "guest_count_included": 350,
      "features": "3-Day Estate Styling, Welcome Reception & Rehearsal Dinner, Floral Pavilion, Guest RSVP Concierge & QR Hospitality",
      "description": "Complete multi-day wedding architecture with dedicated lead producer.",
      "is_active": true
    },
    {
      "id": 2,
      "event_category_id": 2,
      "name": "Enterprise Leadership Summit Suite",
      "package_type": "Corporate Flagship",
      "base_price": 45000,
      "guest_count_included": 600,
      "features": "4K LED Keynote Wall, Broadcast AV, QR Badge Check-In, Executive Lunch & Breakout Rooms",
      "description": "Turnkey annual summit production built for zero-friction delegate check-in.",
      "is_active": true
    },
    {
      "id": 3,
      "event_category_id": 3,
      "name": "Signature Brand Launch & Cocktail Gala",
      "package_type": "Boutique Production",
      "base_price": 18500,
      "guest_count_included": 200,
      "features": "Immersive Product Reveal Stage, Press Wall, Craft Mixology Lounge & Architectural Lighting",
      "description": "High-impact experiential showcase for media, VIPs, and investors.",
      "is_active": true
    }
  ],
  "venues": [
    {
      "id": 1,
      "name": "Manhattan Rooftop Ballroom",
      "venue_code": "NYC-MRB",
      "type": "Indoor Ballroom",
      "capacity": 850,
      "city": "New York",
      "state": "NY",
      "rental_cost_per_day": 24000,
      "amenities": "Pillarless Hall, 30ft Ceiling, VIP Green Rooms, Valet for 250 Vehicles"
    },
    {
      "id": 2,
      "name": "Napa Valley Estate & Vineyard Lawn",
      "venue_code": "NPA-EVL",
      "type": "Outdoor Estate",
      "capacity": 600,
      "city": "Napa",
      "state": "CA",
      "rental_cost_per_day": 32000,
      "amenities": "Vineyard Amphitheatre, Historic Stone Courtyard, 45 On-Site Villas"
    },
    {
      "id": 3,
      "name": "Miami Beachfront Pavilion",
      "venue_code": "MIA-MBP",
      "type": "Oceanfront Pavilion",
      "capacity": 1500,
      "city": "Miami Beach",
      "state": "FL",
      "rental_cost_per_day": 28500,
      "amenities": "Fiber Broadcast Backbone, 6 Oceanview Lounges, Private Beach Terrace"
    }
  ],
  "themes": [
    {
      "id": 1,
      "theme_name": "Ivory & Champagne Glasshouse",
      "color_palette": "Ivory, Champagne Gold, Sage",
      "lighting_concept": "Warm architectural pin-spots & crystal chandeliers",
      "estimated_cost": 22000
    },
    {
      "id": 2,
      "theme_name": "Obsidian Kinetic Tech Keynote",
      "color_palette": "Midnight Slate, Electric Violet, Rose",
      "lighting_concept": "Synchronized DMX beam arrays & curved LED monolith",
      "estimated_cost": 19500
    }
  ],
  "catering_menus": [
    {
      "id": 1,
      "menu_name": "Coastal California & Artisanal European Gala",
      "meal_type": "Plated Dinner + Live Chef Stations",
      "per_plate_cost": 185,
      "expected_plates": 350
    },
    {
      "id": 2,
      "menu_name": "Executive Conference All-Day Culinary",
      "meal_type": "Artisanal Coffee Service + Gourmet Lunch",
      "per_plate_cost": 95,
      "expected_plates": 500
    }
  ]
};
