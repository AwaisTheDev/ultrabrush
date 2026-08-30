import { services } from "./services";
import { serviceAreas } from "./areas";

export const siteName = "Ultra Brush";
export const siteLegalName = "Ultra Brush Painting & Restoration";
export const siteUrl = "https://ultrabrush.com.au";
export const siteEmail = "info@ultrabrush.com.au";
export const sitePhones = ["+61438285242", "+61481113066"] as const;
export const defaultOgImage = "/images/hero-banner.jpg";

export const businessDescription =
  "Melbourne painting, restoration, flooring, gardening and small renovations for homeowners, landlords, property managers, real estate agents, builders, designers and commercial clients.";

export function absoluteUrl(path: string) {
  return new URL(path.startsWith("/") ? path : `/${path}`, siteUrl).href;
}

export function localBusinessSchema(imagePath = defaultOgImage) {
  return {
    "@type": ["HousePainter", "HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": `${siteUrl}/#business`,
    name: siteLegalName,
    alternateName: "Ultra Brush",
    url: siteUrl,
    image: absoluteUrl(imagePath),
    logo: absoluteUrl("/images/logo.svg"),
    email: siteEmail,
    telephone: sitePhones[0],
    priceRange: "$$",
    description: businessDescription,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Melbourne",
      addressRegion: "VIC",
      addressCountry: "AU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -37.8136,
      longitude: 144.9631,
    },
    areaServed: serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    knowsAbout: services.map((service) => service.name),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Painting, restoration and property improvement services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: absoluteUrl(`/services/${service.slug}/`),
          areaServed: "Melbourne",
          provider: { "@id": `${siteUrl}/#business` },
        },
      })),
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: sitePhones[0],
        contactType: "customer service",
        areaServed: "AU",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        telephone: sitePhones[1],
        contactType: "customer service",
        areaServed: "AU",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteLegalName,
    description: businessDescription,
    publisher: { "@id": `${siteUrl}/#business` },
    inLanguage: "en-AU",
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: {
  name: string;
  summary: string;
  description: string;
  slug: string;
  image: string;
}) {
  return {
    "@type": "Service",
    name: service.name,
    description: service.description,
    image: absoluteUrl(service.image),
    url: absoluteUrl(`/services/${service.slug}/`),
    provider: { "@id": `${siteUrl}/#business` },
    areaServed: serviceAreas.map((name) => ({
      "@type": "City",
      name,
    })),
    serviceType: service.name,
  };
}
