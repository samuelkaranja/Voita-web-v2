import type { Point } from "./types";

export type RoadClass = "A" | "B" | "C";
export interface Road {
  id: string;
  name: string;
  c: RoadClass;
  n: string[];
}

export const NODES: Record<string, Point> = {
  uh0: [860, -80],
  uh1: [900, 300],
  museum: [960, 560],
  cbd: [1000, 700],
  nyayo: [1060, 860],
  uhs: [1120, 1010],
  ng0: [-80, 985],
  ng1: [300, 930],
  ng2: [560, 840],
  kilimani: [600, 822],
  prestige: [740, 760],
  ng4: [880, 700],
  wa0: [-80, 236],
  wa1: [300, 300],
  westlands: [600, 420],
  wa3: [800, 520],
  ngara: [1050, 620],
  th1: [1150, 500],
  th2: [1400, 330],
  roysambu: [1700, 180],
  th4: [2080, 30],
  ki1: [1100, 330],
  gigiri: [1130, 170],
  ki3: [1170, -80],
  jo1: [1300, 740],
  buruburu: [1600, 760],
  jo3: [2080, 780],
  cabanas: [1250, 930],
  mo2: [1500, 1020],
  jkia: [1750, 1110],
  mo4: [2080, 1230],
  la1: [900, 960],
  lmb: [745, 1053],
  la2: [700, 1080],
  karen: [450, 1250],
  la4: [250, 1480],
  by0: [-80, 1080],
  by1: [450, 1180],
  mbs: [750, 1170],
  by3: [1000, 1080],
  mb1: [760, 900],
  a1: [640, 700],
  a2: [800, 640],
  l1: [380, 700],
  k1: [560, 560],
};
const ROAD_ROWS: [string, string, RoadClass, string[]][] = [
  [
    "uhuru",
    "Uhuru Highway",
    "A",
    ["uh0", "uh1", "museum", "cbd", "nyayo", "uhs"],
  ],
  [
    "ngong",
    "Ngong Road",
    "A",
    ["ng0", "ng1", "ng2", "kilimani", "prestige", "ng4", "cbd"],
  ],
  ["waiyaki", "Waiyaki Way", "A", ["wa0", "wa1", "westlands", "wa3", "museum"]],
  [
    "thika",
    "Thika Road",
    "A",
    ["cbd", "ngara", "th1", "th2", "roysambu", "th4"],
  ],
  ["mombasa", "Mombasa Road", "A", ["nyayo", "cabanas", "mo2", "jkia", "mo4"]],
  ["bypass", "Southern Bypass", "A", ["by0", "by1", "mbs", "by3", "cabanas"]],
  ["kiambu", "Kiambu Road", "B", ["ngara", "ki1", "gigiri", "ki3"]],
  ["jogoo", "Jogoo Road", "B", ["cbd", "jo1", "buruburu", "jo3"]],
  [
    "langata",
    "Lang'ata Road",
    "B",
    ["nyayo", "la1", "lmb", "la2", "karen", "la4"],
  ],
  ["mbagathi", "Mbagathi Way", "B", ["prestige", "mb1", "lmb", "mbs"]],
  ["argwings", "Argwings Kodhek Road", "C", ["ng2", "a1", "a2", "museum"]],
  ["gichuru", "James Gichuru Road", "C", ["ng1", "l1", "westlands"]],
  ["kileleshwa", "Kileleshwa Road", "C", ["a1", "k1", "westlands"]],
  ["karenrd", "Karen Road", "C", ["karen", "by1"]],
];

export const ROADS: Road[] = ROAD_ROWS.map(([id, name, c, n]) => ({
  id,
  name,
  c,
  n,
}));
export const ROAD: Record<string, Road> = Object.fromEntries(
  ROADS.map((r) => [r.id, r]),
);
export const dist = (a: Point, b: Point) =>
  Math.hypot(a[0] - b[0], a[1] - b[1]);
