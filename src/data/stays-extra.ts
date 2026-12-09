import type { Stay } from "./stay-model";

export const EXTRA_STAYS: Stay[] = [
  {
    slug: "tasman-jervis-bay",
    name: "Tasman Holiday Parks – Jervis Bay",
    aka: "Jervis Bay Holiday Park",
    category: "tourist-park",
    subsection: "waterfront-park",
    also: ["big-rig"],
    region: "Woollamia, Jervis Bay",
    state: "NSW",
    address: "785 Woollamia Road, Woollamia NSW 2540",
    lat: -35.02315,
    lng: 150.66077,
    score: 8.9,
    priceBand: "$$",
    priceNote: "Powered sites and cabins. Pet fees apply. Peak and school holiday rates higher. Book early for summer.",
    attributes: ["powered", "pets", "camp-kitchen", "hot-shower", "laundry", "wifi", "two-wd", "kids", "larger-rigs", "pool", "boat-ramp"],
    photos: [],
    summary: "Tourist park on Currambene Creek, waterfront base for Jervis Bay Territory. Private boat ramp and pontoon, synthetic grass sites, pool, and pets welcome. The practical caravan stay when you want the white sand without the national park ballot.",
    aoraExperience: "AORA and Dingo stayed here. The park sits on the creek with its own ramp and floating pontoon, so you launch a kayak or SUP and you are on the water in minutes. Sites are mostly synthetic grass — level, clean, and you do not track half the South Coast into the van. Solar-heated pool, splash zone, camp kitchen, laundry, and the 1979 coffee van for a proper brew. Huskisson is a short drive or cycle path; Hyams Beach and Booderee National Park are the reason you are here. Dolphin cruises leave from Huskisson. It is not a bush camp. It is the well-run tourist park that puts you next to the Territory without the no-dogs, no-power rules of Green Patch.",
    verdict: "The right caravan base for Jervis Bay Territory if you want power, a dog, a pool and a private ramp. Use it for the white sand days, then move on if you need a true national park night.",
    bestFor: "Families, dogs on sites or the pet villas, anyone who wants to launch a kayak or SUP from the park, and crews using Huskisson as the base for Booderee and Hyams Beach.",
    skipIf: "You need a true bush camp inside Booderee, you want no neighbours, or you are looking for the national park ballot sites at Green Patch.",
    scores: [
      { label: "Location", value: 9.4 },
      { label: "Water access", value: 9.6 },
      { label: "Facilities", value: 8.7 },
      { label: "Pets", value: 8.8 },
      { label: "Ease", value: 8.5 },
    ],
    sections: [
      {
        heading: "The creek park that serves the Territory",
        paragraphs: [
          "Tasman Holiday Parks – Jervis Bay (formerly Jervis Bay Holiday Park) is at 785 Woollamia Road, on Currambene Creek. It is in NSW, not inside the Territory itself, but it is the practical powered caravan base for exploring Jervis Bay Territory, Booderee National Park and Hyams Beach. Private boat ramp and floating pontoon are the standout. Synthetic grass sites keep the van clean. Solar-heated pool, splash zone, camp kitchen, laundry, dump point and a guest EV charger. The 1979 coffee van does breakfast rolls.",
          "Pets are welcome on sites (maximum two, fee applies) and in three pet-friendly villas. Huskisson town, cafes, bakeries and dolphin cruise departures are minutes away. Hyams Beach and the white sand of Booderee are a short drive. Book early for summer and school holidays.",
        ],
      },
    ],
    practical: [
      { label: "Kind of stay", value: "Tourist park: powered sites, cabins, villas, glamping" },
      { label: "Pets", value: "Yes on sites (max two, fee) and three pet-friendly villas" },
      { label: "Water access", value: "Private boat ramp and floating pontoon on Currambene Creek" },
      { label: "Facilities", value: "Solar-heated pool, splash zone, camp kitchen, laundry, dump point, EV charger, coffee van" },
      { label: "Check-in", value: "Sites from 11am, cabins from 2pm. Out by 10am" },
      { label: "Access", value: "Sealed road. Ordinary 2WD. Short drive to Huskisson, Hyams Beach and Booderee" },
    ],
    pros: [
      "Private ramp and pontoon on the creek",
      "Pets welcome on sites and some villas",
      "Synthetic grass sites and a proper pool",
      "Minutes from Huskisson, Hyams Beach and Booderee National Park",
    ],
    cons: [
      "Not inside the Territory or Booderee — you drive to the white sand",
      "Peak season and school holidays fill it",
      "A tourist park, not a bush camp",
      "Pet fees and site size matter for larger rigs",
    ],
    sources: [
      "Tasman Holiday Parks Jervis Bay: 785 Woollamia Road, private ramp and pontoon, pet policy, pool, coffee van, facilities, checked December 2026",
      "AORA and Dingo stay notes: synthetic sites, water access, base for the Territory",
      "Park coordinates approximate: -35.02315, 150.66077",
    ],
  },
];
