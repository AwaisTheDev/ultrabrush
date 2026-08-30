export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
};

export const services: Service[] = [
  {
    slug: "interior-exterior-painting",
    name: "Interior & Exterior Painting",
    shortName: "Painting",
    summary: "Careful preparation and premium finishes for Melbourne homes, offices and commercial properties.",
    description:
      "Refresh a room, protect a weathered exterior or repaint an entire property with a tidy, dependable team. We prepare every surface properly and recommend coatings suited to Melbourne conditions.",
    features: ["Residential and commercial", "Detailed surface preparation", "Durable, weather-resistant finishes"],
    image: "/images/interior.jpg",
    alt: "Professionally painted Melbourne interior with detailed heritage features",
  },
  {
    slug: "cladding-restoration",
    name: "Cladding Repairs & Restoration",
    shortName: "Cladding",
    summary: "Repairs and refinishing for weatherboard, render and exterior cladding.",
    description:
      "Damaged cladding can let moisture in and bring the whole exterior down. We repair affected areas, blend new work into existing surfaces and finish them for long-term protection.",
    features: ["Weatherboard repairs", "Render patching", "Seamless colour and finish matching"],
    image: "/images/heritage.jpg",
    alt: "Restored heritage exterior with freshly painted window surrounds",
  },
  {
    slug: "sash-window-repairs",
    name: "Sash Window Repairs",
    shortName: "Sash Windows",
    summary: "Traditional window restoration that improves movement, sealing and appearance.",
    description:
      "Keep the character of your period property while making its windows easier to live with. We repair timber, replace cords, improve draught sealing and restore tired finishes.",
    features: ["Cord replacement", "Timber repairs", "Draught proofing and refinishing"],
    image: "/images/sash-windows.jpg",
    alt: "Restored timber sash windows on a Melbourne weatherboard home",
  },
  {
    slug: "flooring-deck-restoration",
    name: "Flooring & Deck Restoration",
    shortName: "Floors & Decks",
    summary: "Repairs, sanding and protective finishes for timber floors and outdoor decks.",
    description:
      "Bring worn timber back to life and help it stand up to daily use. We repair damaged sections, prepare the surface and apply a finish selected for the space.",
    features: ["Timber floor repairs", "Sanding and polishing", "Protective deck coatings"],
    image: "/images/deck.jpg",
    alt: "Freshly restored timber deck with a durable protective finish",
  },
  {
    slug: "plastering-small-renovations",
    name: "Plastering & Small Renovations",
    shortName: "Renovations",
    summary: "Practical repairs and coordinated improvements without the stress of multiple trades.",
    description:
      "From damaged plaster to doors, trim and compact room updates, we coordinate the details and leave the space ready to use. It is a straightforward solution for owners and property managers.",
    features: ["Crack and wall repairs", "Skim coating and cornices", "Doors, trim and minor upgrades"],
    image: "/images/renovation.jpg",
    alt: "Tradesperson completing a small residential renovation",
  },
  {
    slug: "gardening-property-maintenance",
    name: "Gardening & Property Maintenance",
    shortName: "Maintenance",
    summary: "Reliable upkeep for homes, rentals, body corporates and commercial sites.",
    description:
      "Keep indoor and outdoor areas presentable with one responsive property team. We can handle one-off clean-ups or ongoing maintenance around your schedule.",
    features: ["Garden clean-ups", "Pruning and waste removal", "Planned property maintenance"],
    image: "/images/property-maintenance.jpg",
    alt: "Tidy Melbourne garden and painted fence after property maintenance",
  },
];
