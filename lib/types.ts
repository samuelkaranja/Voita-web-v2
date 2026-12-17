export type PinType = "pothole" | "flood" | "closure" | "bump" | "camera" | "washroom" | "garage" | "scout";
export type Status = "v" | "p"; // verified | pending
export type Point = [number, number];

export interface Pin {
  id: number;
  type: PinType;
  rid: string;
  x: number;
  y: number;
  a: string; // road segment start node
  b: string; // road segment end node
  f: number; // position along the segment, 0..1
  st: Status;
  title: string;
  desc: string;
  age: number; // minutes
  seen: number;
  feats?: string[];
  fee?: string;
  hrs?: string;
  makes?: string;
  price?: string;
  rating?: string;
  no?: string;
  free?: boolean;
  does?: string;
  eta?: number;
}
