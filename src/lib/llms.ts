import type { Property } from "../data/properties";
import { SITE } from "./schema";

const INTRO = `# Wanderlund

> Wanderlund manages boutique short-term vacation rentals in Knoxville, Tennessee, and offers full-service property management to Knoxville owners.`;

const CONTACT = `## Contact

- [Contact](${SITE}/contact/)
- Phone: +1 (865) 712-1490
- Email: wanderlundventures@gmail.com`;

/** A published guide, as listed in llms.txt. */
export interface LlmsGuide {
  slug: string;
  title: string;
  description: string;
  audience: "guest" | "owner";
}

/** "## Guides" section, or nothing when there are no published guides. */
function guidesSection(guides: LlmsGuide[]): string {
  if (guides.length === 0) return "";
  const line = (g: LlmsGuide) => `- [${g.title}](${SITE}/guides/${g.slug}/): ${g.description}`;
  const forGuests = guides.filter((g) => g.audience === "guest").map(line);
  const forOwners = guides.filter((g) => g.audience === "owner").map(line);
  const parts = ["## Guides", `All guides: ${SITE}/guides/`];
  if (forGuests.length) parts.push(`For guests visiting Knoxville:\n\n${forGuests.join("\n")}`);
  if (forOwners.length) parts.push(`For Knoxville property owners:\n\n${forOwners.join("\n")}`);
  return parts.join("\n\n") + "\n\n";
}

function bathLabel(n: number): string {
  return `${n} bathroom${n === 1 ? "" : "s"}`;
}

function bookingLine(p: Property): string {
  return p.hospitablePropertyId
    ? `Book direct: ${SITE}/properties/${p.slug}/ (also on Airbnb: ${p.airbnbUrl})`
    : `Book on Airbnb: ${p.airbnbUrl}`;
}

/** Short llms.txt index: one line per active property plus service links. */
export function llmsSummary(properties: Property[], guides: LlmsGuide[] = []): string {
  const listings = properties
    .filter((p) => p.isActive)
    .map(
      (p) =>
        `- [${p.title}](${SITE}/properties/${p.slug}/): ${p.location}. ` +
        `${p.bedrooms} bedrooms, ${bathLabel(p.bathrooms)}, sleeps ${p.guests}. ` +
        `From $${p.nightlyFrom}/night. Amenities: ${p.amenities.join(", ")}. ` +
        bookingLine(p),
    )
    .join("\n");

  return `${INTRO}

Full text version: ${SITE}/llms-full.txt

## Vacation rentals

${listings}

## Property management services

- [Management Services](${SITE}/services/): Full-service short-term rental management for furnished residential properties in Knoxville. Covers Airbnb and VRBO listing management, dynamic pricing, guest services, turnover cleaning, routine inspections, and monthly financial reporting. Fees: a percentage management fee on the accommodation rate, a one-time onboarding fee, and a flat monthly supply fee.
- [Rental Protection](${SITE}/services/rental-protection/): What Airbnb (AirCover) and Vrbo ($1M liability program, damage deposits) cover for Knoxville rental owners, where the gaps are, and why owners carry their own short-term rental insurance.
- [About](${SITE}/about/): A small, hands-on firm that limits how many properties it manages.

${guidesSection(guides)}${CONTACT}
`;
}

/** Long-form llms-full.txt: full property details and service copy in one document. */
export function llmsFull(properties: Property[], guides: LlmsGuide[] = []): string {
  const listings = properties
    .filter((p) => p.isActive)
    .map(
      (p) => `### ${p.title}

- URL: ${SITE}/properties/${p.slug}/
- Location: ${p.location}
- Sleeps ${p.guests}. ${p.bedrooms} bedrooms, ${p.beds} beds, ${bathLabel(p.bathrooms)}.
- Nightly rate: from $${p.nightlyFrom} before taxes and fees.
- Amenities: ${p.amenities.join(", ")}
- ${bookingLine(p)}

${p.description}`,
    )
    .join("\n\n");

  // Service and about copy mirrors src/pages/services.astro and about.astro.
  // Update both places when that copy changes.
  return `${INTRO}

## Vacation rentals

All rentals are entire homes in Knoxville, Tennessee, managed by Wanderlund. Rates are starting prices before taxes and fees; exact totals depend on dates.

${listings}

## Property management services

Source: ${SITE}/services/

Wanderlund is a full-service vacation rental property management company for Knoxville homeowners, managing Airbnb, Vrbo and direct-booking stays. It is owner-run and deliberately keeps a small, capped portfolio, so each property gets direct attention from ownership.

### Included for every property

- Airbnb, Vrbo and direct booking: listings on all three, on one synced calendar.
- Dynamic Pricing: nightly rates that follow Knoxville demand to capture peak rates and fill the calendar.
- Guest Screening and Damage Protection: guests are screened before arrival, and stays are backed by damage protection.
- 24/7 Guest Support: round-the-clock support, including after-hours emergencies.
- Automated Check-In and Guidebooks: self check-in and a custom digital guidebook for every home.
- Cleaning With In-House Linens: turnovers after every stay, with linens laundered in-house.
- Restocking: coffee, toiletries, paper goods and other essentials kept stocked.
- Routine Inspections: regular walkthroughs to catch small issues early.
- Monthly Owner Statements: monthly reporting on bookings, revenue and expenses, plus real-time booking information.

### Add-on services (additional fee)

- Preventive maintenance through local vendors
- Seasonal prep: winterizing, freeze protection and HVAC checks
- Deep or off-season cleaning
- New-rental setup and furnishing
- Interior design and staging
- Professional video and photo refreshes
- Social media promotion

### Pricing

- Management Fee: A percentage of the accommodation rate, net of taxes and platform fees.
- Onboarding Fee: A one-time setup fee covering professional photography, listing and booking setup, and the guidebook.
- Supply Fee: A flat monthly rate to keep the property stocked with essentials.
- Exact rates are shared after Wanderlund has seen the property.

### Owner perks

- Unlimited Personal Use: Owners keep full access for personal stays with no blackout dates.
- Maintenance Authority: Minor repairs are handled right away to protect the property and the guest experience.

## About Wanderlund

Source: ${SITE}/about/

Wanderlund is a Knoxville-based firm that manages boutique vacation stays in the city's most desirable neighborhoods, concentrated in Old City and downtown. It is deliberately not a high-volume management company: it limits how many properties it represents so each one gets individual strategy and hands-on oversight, and it accepts properties that meet its standards for design, comfort, and local character. Its team is local, with people on the ground in Knoxville.

${guidesSection(guides)}${CONTACT}
`;
}
