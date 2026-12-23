import type { PinType } from "./types";

export interface TypeInfo {
  name: string;
  one: string;
  hz: number;
  delay: number;
  d: string;
}

export const TYPES: Record<PinType, TypeInfo> = {
  pothole: {
    name: "Potholes",
    one: "Pothole",
    hz: 1,
    delay: 0.6,
    d: "Deep holes that damage tyres and rims. Shown with how much of the lane they take up.",
  },
  flood: {
    name: "Flooding",
    one: "Flooded section",
    hz: 1,
    delay: 4,
    d: "Standing water on the carriageway, with the reported depth. Floods clear on their own as drivers report them gone.",
  },
  closure: {
    name: "Closures",
    one: "Road or lane closure",
    hz: 1,
    delay: 6,
    d: "Closed roads and lanes for works, crashes or events. Routes avoid full closures automatically.",
  },
  bump: {
    name: "Bumps",
    one: "Speed bump",
    hz: 0,
    delay: 0.3,
    d: "Speed bumps and rumble strips, with a flag on the ones that have no paint or signage yet.",
  },
  camera: {
    name: "Speed cameras",
    one: "Speed camera",
    hz: 0,
    delay: 0,
    d: "Fixed speed cameras and the limit they enforce, so the number on your dash is the right one.",
  },
  washroom: {
    name: "Women-friendly washrooms",
    one: "Women-friendly washroom",
    hz: 0,
    delay: 0,
    d: "Lit, lockable and stocked stops along busy routes, checked against four plain criteria.",
  },
  garage: {
    name: "Trusted garages",
    one: "Garage or mechanic",
    hz: 0,
    delay: 0,
    d: "Garages and mechanics drivers vouch for. Added by the community, then visited and verified by Voita in person.",
  },
  scout: {
    name: "Scouts",
    one: "Scout",
    hz: 0,
    delay: 0,
    d: "Vetted Voita Scouts near you, for a second opinion at the garage, a ride home, or company on an unfamiliar road.",
  },
};
export const ORDER: PinType[] = [
  "pothole",
  "flood",
  "closure",
  "bump",
  "camera",
  "washroom",
  "garage",
  "scout",
];

/** The only pin types the homepage map shows. */
export const STATIC_TYPES: PinType[] = ["pothole", "bump", "camera"];
