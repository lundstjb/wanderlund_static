import type { Property } from "../data/properties";

export const SITE = "https://www.wanderlund.com";
const ORG_ID = `${SITE}/#organization`;

type JsonLd = Record<string, unknown>;

export const PHONE = "+1-865-712-1490";
export const EMAIL = "wanderlundventures@gmail.com";
/** Google Business Profile, by its Knowledge Graph ID (stable, unlike the share link). */
export const GOOGLE_PROFILE_URL = "https://www.google.com/search?kgmid=/g/11_08t_fpg";

const KNOXVILLE_ADDRESS = {
  "@type": "PostalAddress",
  addressLocality: "Knoxville",
  addressRegion: "TN",
  addressCountry: "US",
};

/** Absolute URL for a site path. */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE).toString();
}

/** Schema.org LocalBusiness for Wanderlund, included on every page. */
export function organizationSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: "Wanderlund",
    url: `${SITE}/`,
    description:
      "Boutique vacation rentals and full-service short-term rental property management in Knoxville, Tennessee.",
    telephone: PHONE,
    email: EMAIL,
    address: KNOXVILLE_ADDRESS,
    areaServed: { "@type": "City", name: "Knoxville, TN" },
    sameAs: [GOOGLE_PROFILE_URL],
  };
}

/** Same for every property in Hospitable (4:00 PM in, 10:00 AM out). */
const CHECKIN_TIME = "16:00:00";
const CHECKOUT_TIME = "10:00:00";

const MANAGEMENT_SERVICES = [
  "Airbnb, Vrbo and Direct Booking Listings",
  "Dynamic Pricing",
  "Guest Screening and Damage Protection",
  "24/7 Guest Support",
  "Automated Check-In and Guidebooks",
  "Cleaning With In-House Linens",
  "Restocking",
  "Routine Inspections",
  "Monthly Owner Statements",
];

/** Schema.org Service for the property management offering on /services/. */
export function managementServiceSchema(): JsonLd {
  const url = absoluteUrl("/services/");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Vacation rental property management in Knoxville, TN",
    serviceType: "Vacation rental property management",
    description:
      "Full-service vacation rental and Airbnb property management for furnished residential properties in Knoxville, Tennessee, including Vrbo and direct booking.",
    url,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "City", name: "Knoxville, TN" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Property management services",
      itemListElement: MANAGEMENT_SERVICES.map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

/** Schema.org VacationRental for a single property page. */
export function vacationRentalSchema(property: Property): JsonLd {
  const url = absoluteUrl(`/properties/${property.slug}/`);
  const accommodation: JsonLd = {
    "@type": "Accommodation",
    additionalType: "EntirePlace",
    numberOfBedrooms: property.bedrooms,
    numberOfBathroomsTotal: property.bathrooms,
    occupancy: { "@type": "QuantitativeValue", value: property.guests },
    bed: { "@type": "BedDetails", numberOfBeds: property.beds },
  };
  if (property.amenities.length > 0) {
    accommodation.amenityFeature = property.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    }));
  }

  // Google's vacation rental markup reads top-level latitude/longitude; geo is kept for other consumers.
  const geo = property.geo
    ? { ...property.geo, geo: { "@type": "GeoCoordinates", ...property.geo } }
    : {};

  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    ...geo,
    "@id": `${url}#rental`,
    additionalType: property.propertyType,
    identifier: property.slug,
    name: property.title,
    url,
    description: property.description,
    image: property.images.map(absoluteUrl),
    address: KNOXVILLE_ADDRESS,
    priceRange: `From $${property.nightlyFrom}/night`,
    checkinTime: CHECKIN_TIME,
    checkoutTime: CHECKOUT_TIME,
    brand: { "@type": "Brand", name: "Wanderlund" },
    parentOrganization: { "@id": ORG_ID },
    sameAs: [property.airbnbUrl],
    containsPlace: accommodation,
  };
}

export interface GuideSchemaInput {
  slug: string;
  title: string;
  description: string;
  published: Date;
  updated?: Date;
  /** Site path of the hero image. */
  image?: string;
}

/** Schema.org Article for a guide page, published by Wanderlund. */
export function guideSchema(guide: GuideSchemaInput): JsonLd {
  const url = absoluteUrl(`/guides/${guide.slug}/`);
  const day = (d: Date) => d.toISOString().slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: guide.title,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    datePublished: day(guide.published),
    dateModified: day(guide.updated ?? guide.published),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@type": "City", name: "Knoxville, TN" },
    ...(guide.image ? { image: absoluteUrl(guide.image) } : {}),
  };
}

const WEBSITE_ID = `${SITE}/#website`;

/** Schema.org WebSite for the homepage. */
export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE}/`,
    name: "Wanderlund",
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
  };
}

/** Schema.org WebPage, part of the website and about the organization. */
export function webPageSchema(opts: { path: string; name: string }): JsonLd {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

/** Schema.org BreadcrumbList, one item per level from Home to the current page. */
export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(items[items.length - 1].path)}#breadcrumb`,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Every JSON-LD block for a page: the organization first, then the page's own. */
export function layoutSchemas(jsonLd?: JsonLd | JsonLd[]): JsonLd[] {
  const own = jsonLd === undefined ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd];
  return [organizationSchema(), ...own];
}

/** Serialize JSON-LD for a <script> tag, escaping "<" so content cannot close the tag. */
export function jsonLdString(data: JsonLd | JsonLd[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
