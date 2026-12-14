import { describe, expect, it } from "vitest";
import type { Property } from "../data/properties";
import {
  EMAIL,
  GOOGLE_PROFILE_URL,
  PHONE,
  breadcrumbSchema,
  guideSchema,
  jsonLdString,
  layoutSchemas,
  managementServiceSchema,
  organizationSchema,
  vacationRentalSchema,
  webPageSchema,
  websiteSchema,
} from "./schema";

const base: Property = {
  id: "1",
  isActive: true,
  slug: "test-flat",
  title: "Test Flat",
  location: "Knoxville, TN",
  propertyType: "Apartment",
  nightlyFrom: 250,
  guests: 6,
  bedrooms: 2,
  beds: 2,
  bathrooms: 2,
  image: "/images/a.jpg",
  images: ["/images/a.jpg", "/images/b.jpg"],
  description: "A nice place.",
  amenities: ["Wi-Fi", "Free Parking"],
  airbnbUrl: "https://www.airbnb.com/rooms/1",
};

describe("vacationRentalSchema", () => {
  it("maps a property to VacationRental fields", () => {
    const s = vacationRentalSchema(base) as any;
    expect(s["@type"]).toBe("VacationRental");
    expect(s.url).toBe("https://www.wanderlund.com/properties/test-flat/");
    expect(s.image).toEqual([
      "https://www.wanderlund.com/images/a.jpg",
      "https://www.wanderlund.com/images/b.jpg",
    ]);
    expect(s.containsPlace.numberOfBedrooms).toBe(2);
    expect(s.containsPlace.occupancy.value).toBe(6);
    expect(s.containsPlace.bed).toEqual({ "@type": "BedDetails", numberOfBeds: 2 });
    expect(s.containsPlace.amenityFeature).toHaveLength(2);
    expect(s.additionalType).toBe("Apartment");
    expect(s.priceRange).toBe("From $250/night");
    expect(s.parentOrganization["@id"]).toBe(organizationSchema()["@id"]);
  });

  it("leaves out makesOffer, which Google reads as an invalid lodging offer", () => {
    const s = vacationRentalSchema({ ...base, hospitablePropertyId: "123" });
    expect(s).not.toHaveProperty("makesOffer");
    expect(s.sameAs).toEqual(["https://www.airbnb.com/rooms/1"]);
  });

  it("omits amenityFeature when there are no amenities", () => {
    const s = vacationRentalSchema({ ...base, amenities: [] }) as any;
    expect(s.containsPlace).not.toHaveProperty("amenityFeature");
  });

  it("adds GeoCoordinates when coordinates are set", () => {
    const s = vacationRentalSchema({
      ...base,
      geo: { latitude: 35.97, longitude: -83.92 },
    }) as any;
    expect(s.geo).toEqual({
      "@type": "GeoCoordinates",
      latitude: 35.97,
      longitude: -83.92,
    });
    expect(s.latitude).toBe(35.97);
    expect(s.longitude).toBe(-83.92);
  });

  it("omits geo when coordinates are not set", () => {
    const s = vacationRentalSchema(base);
    expect(s).not.toHaveProperty("geo");
    expect(s).not.toHaveProperty("latitude");
  });

  it("adds check-in and check-out times and the brand", () => {
    const s = vacationRentalSchema(base) as any;
    expect(s.checkinTime).toBe("16:00:00");
    expect(s.checkoutTime).toBe("10:00:00");
    expect(s.brand).toEqual({ "@type": "Brand", name: "Wanderlund" });
  });

  it("keeps third-party review ratings out of the markup", () => {
    const s = vacationRentalSchema({
      ...base,
      reviews: { count: 10, average: 4.9, asOf: "November 2026", excerpts: [] },
    });
    expect(s).not.toHaveProperty("aggregateRating");
    expect(s).not.toHaveProperty("review");
  });
});

describe("managementServiceSchema", () => {
  it("describes the Knoxville management service and links to the organization", () => {
    const s = managementServiceSchema() as any;
    expect(s["@type"]).toBe("Service");
    expect(s.url).toBe("https://www.wanderlund.com/services/");
    expect(s.provider["@id"]).toBe(organizationSchema()["@id"]);
    expect(s.areaServed.name).toBe("Knoxville, TN");
    const names = s.hasOfferCatalog.itemListElement.map(
      (o: any) => o.itemOffered.name,
    );
    expect(names).toEqual([
      "Airbnb, Vrbo and Direct Booking Listings",
      "Dynamic Pricing",
      "Guest Screening and Damage Protection",
      "24/7 Guest Support",
      "Automated Check-In and Guidebooks",
      "Cleaning With In-House Linens",
      "Restocking",
      "Routine Inspections",
      "Monthly Owner Statements",
    ]);
  });
});

describe("guideSchema", () => {
  const guide = {
    slug: "vols-game-day",
    title: "Vols Game Day",
    description: "Where to stay and park.",
    published: new Date("2026-12-01T00:00:00Z"),
  };

  it("builds an Article published by Wanderlund", () => {
    const schema = guideSchema(guide);
    expect(schema["@type"]).toBe("Article");
    expect(schema.url).toBe("https://www.wanderlund.com/guides/vols-game-day/");
    expect(schema.publisher).toEqual({ "@id": "https://www.wanderlund.com/#organization" });
  });

  it("includes an absolute image URL only when the guide has one", () => {
    expect(guideSchema(guide).image).toBeUndefined();
    expect(guideSchema({ ...guide, image: "/images/guides/neyland.jpg" }).image).toBe(
      "https://www.wanderlund.com/images/guides/neyland.jpg",
    );
  });

  it("uses the publish date as modified date until the guide is updated", () => {
    expect(guideSchema(guide).dateModified).toBe("2026-12-01");
    const updated = guideSchema({ ...guide, updated: new Date("2027-01-15T00:00:00Z") });
    expect(updated.dateModified).toBe("2027-01-15");
  });
});

describe("jsonLdString", () => {
  it("escapes < so text cannot close the script tag", () => {
    const out = jsonLdString({ description: "</script><b>" });
    expect(out).not.toContain("<");
    expect(JSON.parse(out).description).toBe("</script><b>");
  });
});

describe("breadcrumbSchema", () => {
  it("numbers items from 1 with absolute URLs", () => {
    const s = breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Properties", path: "/properties/" },
      { name: "Jackson Flat Old City Knoxville", path: "/properties/jackson-flat-old-city-knoxville/" },
    ]) as any;
    expect(s["@type"]).toBe("BreadcrumbList");
    expect(s["@id"]).toBe(
      "https://www.wanderlund.com/properties/jackson-flat-old-city-knoxville/#breadcrumb",
    );
    expect(s.itemListElement).toHaveLength(3);
    expect(s.itemListElement[2]).toEqual({
      "@type": "ListItem",
      position: 3,
      name: "Jackson Flat Old City Knoxville",
      item: "https://www.wanderlund.com/properties/jackson-flat-old-city-knoxville/",
    });
  });
});

describe("websiteSchema and webPageSchema", () => {
  it("links the website to the organization", () => {
    const s = websiteSchema() as any;
    expect(s["@id"]).toBe("https://www.wanderlund.com/#website");
    expect(s.publisher["@id"]).toBe(organizationSchema()["@id"]);
    expect(s.inLanguage).toBe("en-US");
  });

  it("makes the page part of the website and about the organization", () => {
    const s = webPageSchema({ path: "/", name: "X" }) as any;
    expect(s["@id"]).toBe("https://www.wanderlund.com/#webpage");
    expect(s.isPartOf["@id"]).toBe(websiteSchema()["@id"]);
    expect(s.about["@id"]).toBe(organizationSchema()["@id"]);
    expect(s.name).toBe("X");
  });
});

describe("layoutSchemas", () => {
  it("returns only the organization when a page has no JSON-LD", () => {
    expect(layoutSchemas()).toEqual([organizationSchema()]);
  });

  it("puts the organization first, then a single page block", () => {
    expect(layoutSchemas({ a: 1 })).toEqual([organizationSchema(), { a: 1 }]);
  });

  it("puts the organization first, then each block of an array", () => {
    const out = layoutSchemas([{ a: 1 }, { b: 2 }]);
    expect(out).toHaveLength(3);
    expect(out[0]).toEqual(organizationSchema());
  });
});

describe("contact constants", () => {
  it("are the values in the organization schema", () => {
    expect(PHONE).toBe("+1-865-712-1490");
    expect(EMAIL).toBe("wanderlundventures@gmail.com");
    expect(organizationSchema().telephone).toBe(PHONE);
    expect(organizationSchema().email).toBe(EMAIL);
  });
});

describe("organization profiles", () => {
  it("links the Google Business Profile with sameAs", () => {
    expect(GOOGLE_PROFILE_URL).toBe("https://www.google.com/search?kgmid=/g/11_08t_fpg");
    expect(organizationSchema().sameAs).toEqual([GOOGLE_PROFILE_URL]);
  });
});
