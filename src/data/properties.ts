export interface Property {
  id: string;
  slug: string;
  title: string;
  location: string;
  /** Google vacation rental type. Condos map to Apartment; Google lists no Condo value. */
  propertyType: "Apartment" | "House";
  /** Lowest nightly rate in USD, before taxes and fees. */
  nightlyFrom: number;
  guests: number;
  bedrooms: number;
  beds: number;
  bathrooms: number;
  image: string;
  images: string[];
  description: string;
  /** Search result title, before " | Wanderlund". Falls back to title. */
  metaTitle?: string;
  /** Search result description, at most 160 chars. Falls back to a cut of description. */
  metaDescription?: string;
  amenities: string[];
  airbnbUrl: string;
  /** Hospitable property ID for the direct booking widget. Omit to fall back to Airbnb. */
  hospitablePropertyId?: string;
  /** Neighborhood-level coordinates, rounded to 2 decimals (~1 km). Never the exact address. */
  geo?: { latitude: number; longitude: number };
  /**
   * Guest review summary and hand-picked excerpts from Hospitable. Shown as
   * page text only: Google's guidelines bar marking up ratings collected on
   * other sites (Airbnb, VRBO), so these stay out of the JSON-LD.
   */
  reviews?: PropertyReviews;
  /** Site path of the interactive 3D view, a standalone page under public/. */
  tour3d?: string;
  isActive: boolean;
}

export interface ReviewExcerpt {
  text: string;
  platform: "Airbnb" | "VRBO";
  /** Month of the review, e.g. "October 2026". */
  date: string;
}

export interface PropertyReviews {
  count: number;
  /** Average star rating out of 5. */
  average: number;
  /** When count and average were pulled, e.g. "November 2026". */
  asOf: string;
  excerpts: ReviewExcerpt[];
}

export const properties: Property[] = [
  {
    id: "1",
    isActive: true,
    slug: "jackson-flat-old-city-knoxville",
    title: "Jackson Flat Old City Knoxville",
    tour3d: "/jackson-flat-3d/",
    metaTitle: "Jackson Flat: 2BR Old City Condo, Knoxville",
    metaDescription:
      "2BR/2BA condo in the historic JFG Flats building in Old City, Knoxville. Sleeps 6 with free parking, a full kitchen and a short walk to Covenant Health Park.",
    location: "Knoxville, TN",
    propertyType: "Apartment",
    nightlyFrom: 250,
    guests: 6,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
    image: "/images/properties/jackson/EL8A9726.jpg",
    images: [
      "/images/properties/jackson/EL8A9726.jpg",
      "/images/properties/jackson/AKD-9761.jpg",
      "/images/properties/jackson/AKD-9764.jpg",
      "/images/properties/jackson/AKD-9782.jpg",
      "/images/properties/jackson/AKD-9789.jpg",
      "/images/properties/jackson/AKD-9791.jpg",
      "/images/properties/jackson/EL8A9663.jpg",
      "/images/properties/jackson/EL8A9666.jpg",
      "/images/properties/jackson/EL8A9672.jpg",
      "/images/properties/jackson/EL8A9675.jpg",
      "/images/properties/jackson/EL8A9684.jpg",
      "/images/properties/jackson/EL8A9693.jpg",
      "/images/properties/jackson/EL8A9696.jpg",
      "/images/properties/jackson/EL8A9702.jpg",
      "/images/properties/jackson/EL8A9705.jpg",
      "/images/properties/jackson/EL8A9711.jpg",
      "/images/properties/jackson/EL8A9714.jpg",
      "/images/properties/jackson/EL8A9717.jpg",
      "/images/properties/jackson/EL8A9720.jpg",
      "/images/properties/jackson/EL8A9732.jpg",
      "/images/properties/jackson/EL8A9735.jpg",
      "/images/properties/jackson/EL8A9741.jpg",
      "/images/properties/jackson/EL8A9744.jpg",
      "/images/properties/jackson/EL8A9750.jpg",
      "/images/properties/jackson/EL8A9753.jpg",
      "/images/properties/jackson/EL8A9759.jpg",
      "/images/properties/jackson/EL8A9772.jpg",
      "/images/properties/jackson/EL8A9781.jpg",
      "/images/properties/jackson/EL8A9784.jpg",
      "/images/properties/jackson/EL8A9794.jpg",
      "/images/properties/jackson/EL8A9797.jpg",
      "/images/properties/jackson/EL8A9800.jpg"
    ],
    description:
      "Discover the charm of downtown in our new beautifully appointed 2BR/2BA condo in the historic JFG Flats building, situated in the heart of Old City. Enjoy FREE PARKING, a king & queen bed, smart TVs in each room, & fully equipped kitchen. Steps from your door, you'll discover acclaimed restaurants, lively breweries & bars and the new Covenant Health Park. Whether you're in town for a weekend getaway, UT sporting event, wedding, or exploring Knoxville, our condo offers the ideal urban retreat!",
    amenities: [
      "Free Parking",
      "Wi-Fi",
      "Full Kitchen",
      "Smart TVs",
      "Walking Distance to Restaurants and Breweries",
      "Walking Distance to Covenant Health Park",
    ],
    airbnbUrl: "https://www.airbnb.com/rooms/1421115194865410926",
    hospitablePropertyId: "2351088",
    geo: { latitude: 35.97, longitude: -83.92 },
    reviews: {
      count: 154,
      average: 4.96,
      asOf: "December 2026",
      excerpts: [
        {
          text: "Location is outstanding for access to the old city and downtown. Apartment is well appointed/stocked, clean and easy to access. I would recommend it to anyone interested in exploring Knoxville’s attractions and dining/cocktail/entertainment options.",
          platform: "VRBO",
          date: "November 2026",
        },
        {
          text: "Location was perfect for our stay. Being able to walk to Market Square and all the restaurants was great. We spent a lot of time at UT during the day and getting back and forth was really easy. We will stay again if we are back in the area.",
          platform: "Airbnb",
          date: "August 2026",
        },
        {
          text: "Great place and a great host. Location in a fun part of the city with easy walking to the market square and other attractions. Short bus or rideshare rides over to campus. Condo has everything you need, including things you wouldn't have thought of. Highly recommended.",
          platform: "Airbnb",
          date: "October 2026",
        },
      ],
    },
  },
  {
    id: "2",
    isActive: true,
    slug: "white-lily-old-city-knoxville",
    title: "White Lily Old City Knoxville",
    tour3d: "/white-lily-3d/",
    metaTitle: "White Lily: 2BR Industrial Old City Condo",
    metaDescription:
      "Industrial 2BR condo in Old City Knoxville with two king beds, a queen pull-out, free parking and a full kitchen. Sleeps 6.",
    location: "Knoxville, TN",
    propertyType: "Apartment",
    nightlyFrom: 180,
    guests: 6,
    bedrooms: 2,
    beds: 3,
    bathrooms: 1,
    image:
      "/images/properties/white_lily/3fd1c5db-d174-4376-b57d-88d78d10e04d.jpeg",
    images: [
      "/images/properties/white_lily/3fd1c5db-d174-4376-b57d-88d78d10e04d.jpeg",
      "/images/properties/white_lily/003abff4-a3fd-4f71-9a63-4269836409eb.jpeg",
      "/images/properties/white_lily/02457d04-9d7b-40c9-8c60-8c94647deefb.jpeg",
      "/images/properties/white_lily/063405ef-793a-414a-ae78-5729289a33fc.jpeg",
      "/images/properties/white_lily/06ec0511-ae63-4575-ad0e-e0ae308b913d.jpeg",
      "/images/properties/white_lily/1045d6ba-26ca-41d6-892d-ec9cc0ad04a3.jpeg",
      "/images/properties/white_lily/10c2d1cc-c62d-407b-b5a5-6e7eca8a1bb8.jpeg",
      "/images/properties/white_lily/11c207f2-6143-488a-8721-2a7c2f3e3010.jpeg",
      "/images/properties/white_lily/179686ad-ec51-41af-b921-b9794094f981.jpeg",
      "/images/properties/white_lily/18ae3d00-5db2-40f9-befb-26480615cc35.jpeg",
      "/images/properties/white_lily/190dc809-c85c-4e48-aa3b-27609feafa5b.jpeg",
      "/images/properties/white_lily/22264deb-d29a-4bdf-8b72-1d3ea96ee01e.jpeg",
      "/images/properties/white_lily/22fcc0c6-ff4f-4f13-bc9e-8c0859e9864b.jpeg",
      "/images/properties/white_lily/26e75654-6deb-4724-bb7b-6991674e4487.jpeg",
      "/images/properties/white_lily/2c16adf3-7eb5-41fe-b974-ad6c86cd8913.jpeg",
      "/images/properties/white_lily/34239b0c-d6bd-4c2e-a456-6d3087649dd6.jpeg",
      "/images/properties/white_lily/436b4ffb-0f5a-445a-845f-d6c549f3c642.jpeg",
      "/images/properties/white_lily/4723934c-d1a3-485d-b401-4f5757b89415.jpeg",
      "/images/properties/white_lily/4bba9f70-fe97-4682-82eb-9d46a0586573.jpeg",
      "/images/properties/white_lily/4de3bca7-87be-4663-ab9f-a2a936825d57.jpeg",
      "/images/properties/white_lily/500a0633-fdb0-427f-8f89-60d5ff20e5cb.jpeg",
      "/images/properties/white_lily/5071b825-3b7c-4374-bf17-a3c171600bb6.jpeg",
      "/images/properties/white_lily/53a6aff7-0ded-4c21-ae2c-dca58c7137c0.jpeg",
      "/images/properties/white_lily/572f6ae6-ab60-4097-8fdf-654155b503c8.jpeg",
      "/images/properties/white_lily/5b4cf2f5-6bb0-4929-bce9-30f4fc247fad.jpeg",
      "/images/properties/white_lily/611c90cc-4936-4381-a0b7-cfc6894c0805.jpeg",
      "/images/properties/white_lily/64f20062-7ae9-4a26-b2bb-070dfffe1a56.jpeg",
      "/images/properties/white_lily/6cbe2c04-a16a-4a7d-b8f8-a9046d4cbfba.jpeg",
      "/images/properties/white_lily/717ab306-b5d8-468e-bc72-5d968c475a8c.jpeg",
      "/images/properties/white_lily/72245cc0-5630-4039-a31a-59e731ebcc32.jpeg",
      "/images/properties/white_lily/81b595b2-7a83-4473-a425-29d1e6f2d03b.jpeg",
      "/images/properties/white_lily/883ec367-e00e-4be4-b014-0d8e891607f3.jpeg",
      "/images/properties/white_lily/88fa1cc8-0448-4a87-8605-7da229204983.jpeg",
      "/images/properties/white_lily/8b075d2d-b9d9-4b40-8b06-256833a235e5.jpeg",
      "/images/properties/white_lily/8db93aee-4ab4-435b-a6a4-a8f27241b196.jpeg",
      "/images/properties/white_lily/8e61d7b9-b562-44f4-b254-42f2590e310d.jpeg",
      "/images/properties/white_lily/96425736-7de7-48dc-84ed-aab6f34d8513.jpeg",
      "/images/properties/white_lily/a226b14a-8580-494c-8214-99b3817290ac.jpeg",
      "/images/properties/white_lily/a5f91dcc-52bc-4460-803b-913fcbd21473.jpeg",
      "/images/properties/white_lily/a73d234e-28f9-4f13-8db0-08550e9d56a4.jpeg",
      "/images/properties/white_lily/a9420328-cbcb-4d90-89ec-41458a04ba80.jpeg",
      "/images/properties/white_lily/af564ad9-6d46-4d71-9d96-b60981d9a67d.jpeg",
      "/images/properties/white_lily/b11117cb-8808-48eb-bffa-cf0f8af6cd47.jpeg",
      "/images/properties/white_lily/b812a895-622f-4539-bdd1-4ba5d94c66b1.jpeg",
      "/images/properties/white_lily/bcbc2ece-94ce-4a2e-8bfa-803718c807ca.jpeg",
      "/images/properties/white_lily/c5703eb3-e049-4292-81a0-c025b522b2f9.jpeg",
      "/images/properties/white_lily/c5d59657-4462-420b-ae69-095684f1e19a.jpeg",
      "/images/properties/white_lily/c66ea8fd-eb9d-453c-87b9-4d80376861d8.jpeg",
      "/images/properties/white_lily/c9032049-990a-4df5-9996-bd9897dd4116.jpeg",
      "/images/properties/white_lily/cab166d2-2719-40be-94da-2986a8e8b8ea.jpeg",
      "/images/properties/white_lily/d90a3b3c-abdc-4511-8b7c-9c7f8e11780d.jpeg",
      "/images/properties/white_lily/de2a29ec-1de9-424f-b8ab-d08c62851868.jpeg",
      "/images/properties/white_lily/e3d821c4-7d4e-4e7b-b1cb-39db08416837.jpeg",
      "/images/properties/white_lily/e5b1f262-26bf-4911-9648-6b9cb00e50a4.jpeg",
      "/images/properties/white_lily/e96ebcc3-d6de-4863-9cb3-4b720ce5fcd7.jpeg",
      "/images/properties/white_lily/ecc0b761-7e30-44cf-8a51-2c7e1a3045d4.jpeg",
      "/images/properties/white_lily/eda9a1ff-023b-4b48-bca3-cef8d2fc5108.jpeg",
      "/images/properties/white_lily/ede3f9bf-df07-4fbc-bec0-e0260e19e151.jpeg",
      "/images/properties/white_lily/efa8a7e9-d9f7-4330-ac10-9a89c2828455.jpeg",
      "/images/properties/white_lily/f31efb06-7e46-454c-9de9-841c1bad44b7.jpeg",
      "/images/properties/white_lily/f352fd82-63e6-41cd-a487-0b1950aba629.jpeg",
      "/images/properties/white_lily/f3f9e34d-4413-431e-a8c5-62f64093cfe7.jpeg",
      "/images/properties/white_lily/fd35c73d-0499-4afe-b8fd-90c0bd6ac2dc.jpeg"
    ],
    description:
      "This new modern 2 bedroom industrial condo in the heart of Old City is the ideal place for couples, friends,  wedding guests, or small families traveling together. Enjoy FREE PARKING, two king beds, a queen pull-out couch, an oversized living/dining area, one bathroom with dual sinks and a fully equipped kitchen.  Explore restaurants, bars, breweries, shops, Smokies/ One Knox games, UT sporting events and wedding/entertainment venues such as the Mill and Mine just steps from your front door.",
    amenities: [
      "Free Parking",
      "Wi-Fi",
      "Full Kitchen",
      "Smart TVs",
      "Walking Distance to Restaurants and Breweries",
      "Walking Distance to Covenant Health Park",
    ],
    airbnbUrl: "https://www.airbnb.com/rooms/1618479981136128375",
    hospitablePropertyId: "2351089",
    geo: { latitude: 35.97, longitude: -83.92 },
    reviews: {
      count: 68,
      average: 4.99,
      asOf: "December 2026",
      excerpts: [
        {
          text: "We really loved this place! Plenty of room to spread out, and the two bedrooms with king beds were great. We hung out in the living room and enjoyed some foosball. Excellent location, walkable to all kinds of great restaurants and activities.",
          platform: "Airbnb",
          date: "June 2026",
        },
        {
          text: "Amazing stay! So spacious and the rooms were very cozy. We benefited so much from the proximity to the stadium. Would definitely recommend. 10/10",
          platform: "Airbnb",
          date: "August 2026",
        },
        {
          text: "We absolutely loved this place! Short stay but still got to do a lot because of how close we were to down town. Clean, cozy and super peaceful. Would absolutely stay here again!!",
          platform: "Airbnb",
          date: "September 2026",
        },
      ],
    },
  },
  {
    id: "3",
    isActive: true,
    slug: "sokno-101",
    title: "SoKno 101 Getaway",
    tour3d: "/sokno-101-3d/",
    metaTitle: "SoKno 101: 2BR Townhome in South Knoxville",
    metaDescription:
      "Two-story 2BR/2.5BA townhome in South Knoxville. Sleeps 8, free parking for multiple cars, near Urban Wilderness trails and downtown.",
    location: "Knoxville, TN",
    propertyType: "House",
    nightlyFrom: 180,
    guests: 8,
    bedrooms: 2,
    beds: 3,
    bathrooms: 2.5,
    image: "/images/properties/sokno101/hero.jpg",
    images: [
      "/images/properties/sokno101/hero.jpg",
      "/images/properties/sokno101/DSC_2068.jpg",
      "/images/properties/sokno101/DSC_2070.jpg",
      "/images/properties/sokno101/DSC_2071.jpg",
      "/images/properties/sokno101/DSC_2072.jpg",
      "/images/properties/sokno101/DSC_2074.jpg",
      "/images/properties/sokno101/DSC_2075.jpg",
      "/images/properties/sokno101/DSC_2076.jpg",
      "/images/properties/sokno101/DSC_2077.jpg",
      "/images/properties/sokno101/DSC_2081.jpg",
      "/images/properties/sokno101/DSC_2082.jpg",
      "/images/properties/sokno101/DSC_2083.jpg",
      "/images/properties/sokno101/DSC_2084.jpg",
      "/images/properties/sokno101/DSC_2085.jpg",
      "/images/properties/sokno101/DSC_2086.jpg",
      "/images/properties/sokno101/DSC_2088.jpg",
      "/images/properties/sokno101/DSC_2091.jpg",
      "/images/properties/sokno101/DSC_2092.jpg",
      "/images/properties/sokno101/DSC_2093.jpg",
      "/images/properties/sokno101/DSC_2095.jpg",
      "/images/properties/sokno101/DSC_2096.jpg",
      "/images/properties/sokno101/DSC_2100.jpg",
      "/images/properties/sokno101/DSC_2101.jpg",
      "/images/properties/sokno101/DSC_2102.jpg",
      "/images/properties/sokno101/DSC_2104.jpg",
      "/images/properties/sokno101/DSC_2109.jpg",
      "/images/properties/sokno101/DSC_2111.jpg",
      "/images/properties/sokno101/DSC_2113.jpg",
      "/images/properties/sokno101/DSC_2115.jpg",
      "/images/properties/sokno101/DSC_2116.jpg",
      "/images/properties/sokno101/DSC_2117.jpg",
      "/images/properties/sokno101/DSC_2118.jpg",
      "/images/properties/sokno101/DSC_2121.jpg",
      "/images/properties/sokno101/DSC_2124.jpg",
      "/images/properties/sokno101/DSC_2125.jpg",
      "/images/properties/sokno101/DSC_2129.jpg",
      "/images/properties/sokno101/DSC_2131.jpg",
      "/images/properties/sokno101/DSC_2132.jpg",
      "/images/properties/sokno101/DSC_2133.jpg",
      "/images/properties/sokno101/DSC_2134.jpg",
      "/images/properties/sokno101/DSC_2135.jpg",
      "/images/properties/sokno101/DSC_2136.jpg",
      "/images/properties/sokno101/DSC_2137.jpg",
      "/images/properties/sokno101/DSC_2138.jpg",
      "/images/properties/sokno101/DSC_2139.jpg",
      "/images/properties/sokno101/DSC_2140.jpg",
      "/images/properties/sokno101/DSC_2141.jpg",
      "/images/properties/sokno101/DSC_2145.jpg",
      "/images/properties/sokno101/DSC_2146.jpg",
      "/images/properties/sokno101/DSC_2147.jpg",
      "/images/properties/sokno101/DSC_2149.jpg",
      "/images/properties/sokno101/DSC_2150.jpg",
      "/images/properties/sokno101/DSC_2151.jpg",
      "/images/properties/sokno101/DSC_2152.jpg",
      "/images/properties/sokno101/DSC_2153.jpg",
      "/images/properties/sokno101/DSC_2156.jpg",
      "/images/properties/sokno101/DSC_2157.jpg",
      "/images/properties/sokno101/DSC_2159.jpg",
      "/images/properties/sokno101/DSC_2160.jpg",
      "/images/properties/sokno101/DSC_2161.jpg",
      "/images/properties/sokno101/DSC_2162.jpg",
      "/images/properties/sokno101/DSC_2163.jpg",
      "/images/properties/sokno101/DSC_2164.jpg",
      "/images/properties/sokno101/DSC_2165.jpg",
      "/images/properties/sokno101/DSC_2166.jpg",
      "/images/properties/sokno101/DSC_2167.jpg",
      "/images/properties/sokno101/DSC_2168.jpg",
      "/images/properties/sokno101/DSC_2169.jpg",
      "/images/properties/sokno101/DSC_2170.jpg",
      "/images/properties/sokno101/DSC_2171.jpg",
      "/images/properties/sokno101/DSC_2172.jpg",
      "/images/properties/sokno101/DSC_2174.jpg",
      "/images/properties/sokno101/DSC_2175.jpg",
      "/images/properties/sokno101/DSC_2176.jpg",
      "/images/properties/sokno101/DSC_2181.jpg",
      "/images/properties/sokno101/DSC_2182.jpg",
    ],
    description:
      "Welcome to SoKno 101! This brand new two-story townhome offers 2BD/2.5BA, FREE PARKING for multiple cars, a king & queen bed, smart TVs in each room, & fully equipped kitchen. Whether you're visiting for a game day, exploring local nature trails, attending a wedding or enjoying the city's restaurants & nightlife, this comfortable and conveniently located home makes the perfect getaway. Skip the hassle of downtown parking & late-night noise while still being only minutes away from all the action.",
    amenities: ["Free Parking", "Wi-Fi", "Full Kitchen", "Smart TVs"],
    airbnbUrl: "https://www.airbnb.com/rooms/1639502685847073970",
    hospitablePropertyId: "2351090",
    geo: { latitude: 35.96, longitude: -83.9 },
    reviews: {
      count: 52,
      average: 5.0,
      asOf: "December 2026",
      excerpts: [
        {
          text: "This was the perfect spot for our Knoxville trip! 5 minutes from Neyland Stadium and downtown. Extremely clean, and all around beautiful air bnb. Would 100% recommend!",
          platform: "Airbnb",
          date: "May 2026",
        },
        {
          text: "Loved the idea of having our own place versus a hotel. Loved the location. Close enough to campus but far enough to feel like we had a little get away. Love the SoKno area. Great little restaurants and coffee shop",
          platform: "Airbnb",
          date: "November 2026",
        },
        {
          text: "This place was so pretty. It's not immediately walkable, but it's only a half a mile from a lot of great places to eat and hang out. It's quiet, comfortable, and the host has great recs! I wish every place was like this one.",
          platform: "Airbnb",
          date: "May 2026",
        },
      ],
    },
  },
  {
    id: "4",
    isActive: true,
    slug: "lilys-landing-old-city-knoxville",
    title: "Lily's Landing",
    tour3d: "/lilys-landing-3d/",
    metaTitle: "Lily's Landing: 2BR Old City Condo, No Stairs",
    metaDescription:
      "First-floor 2BR/2BA condo with no stairs in the White Lily Building, Old City Knoxville. Sleeps 6, dedicated parking and a remote work set-up.",
    location: "Knoxville, TN",
    propertyType: "Apartment",
    nightlyFrom: 200,
    guests: 6,
    bedrooms: 2,
    beds: 2,
    bathrooms: 2,
    image: "/images/properties/lilys_landing/hero.png",
    images: [
      "/images/properties/lilys_landing/hero.png",
      "/images/properties/lilys_landing/02.jpg",
      "/images/properties/lilys_landing/03.jpg",
      "/images/properties/lilys_landing/04.jpg",
      "/images/properties/lilys_landing/05.jpg",
      "/images/properties/lilys_landing/06.jpg",
      "/images/properties/lilys_landing/07.jpg",
      "/images/properties/lilys_landing/08.jpg",
      "/images/properties/lilys_landing/09.jpg",
      "/images/properties/lilys_landing/10.jpg",
      "/images/properties/lilys_landing/11.jpg",
      "/images/properties/lilys_landing/12.jpg",
      "/images/properties/lilys_landing/13.jpg",
      "/images/properties/lilys_landing/14.jpg",
      "/images/properties/lilys_landing/15.jpg",
      "/images/properties/lilys_landing/16.jpg",
      "/images/properties/lilys_landing/17.jpg",
      "/images/properties/lilys_landing/18.jpg",
      "/images/properties/lilys_landing/19.jpg",
      "/images/properties/lilys_landing/20.jpg",
    ],
    description:
      "Experience the perfect blend of historic charm & modern luxury at Lily's Landing. A spacious, 2bd/2ba, 1st floor condo in the iconic White Lily Building in the Old City. Perfectly suited for couples, friends, wedding guests, or small families, this unit offers the ultimate downtown Knoxville convenience with NO stairs, remote work set-up, and dedicated parking. You are just moments away from the new Smokies stadium, the Mill & Mine, Market Square, Jackson Terminal and UT sporting events/campus.",
    amenities: [
      "Free Parking",
      "Wi-Fi",
      "Full Kitchen",
      "Smart TVs",
      "Walking Distance to Restaurants and Breweries",
      "Walking Distance to Covenant Health Park",
      "No Stairs",
      "Remote Work Set-Up",
    ],
    airbnbUrl: "https://www.airbnb.com/rooms/1735870827601562766",
    hospitablePropertyId: "2351092",
    geo: { latitude: 35.97, longitude: -83.92 },
    reviews: {
      count: 40,
      average: 4.97,
      asOf: "December 2026",
      excerpts: [
        {
          text: "Wonderful space! The high ceilings really made it feel spacious. The brick walls really absorbed outside noise. Great amenities and very comfortable.",
          platform: "Airbnb",
          date: "October 2026",
        },
        {
          text: "Beautiful space, super convenient to the old city and downtown. Very clean, responsive host, easy check in and check out. We enjoyed our stay and would go back!",
          platform: "Airbnb",
          date: "August 2026",
        },
        {
          text: "Clean and comfortable place perfectly located near everything you could need!",
          platform: "Airbnb",
          date: "November 2026",
        },
      ],
    },
  },
];
