import type { LevelDef, PropType } from "./types";

/* ---------- levels: each has its own mechanic mix + theme ---------- */
export const LEVELS: LevelDef[] =[
 {bpm:128,dur:30,spawn:0.62,life:1.25,
  mix:{tap:1},theme:0},
 {bpm:134,dur:30,spawn:0.66,life:1.2,
  mix:{tap:1},mashEvery:6.5,theme:1},
 {bpm:132,dur:30,spawn:0.7,life:1.25,
  mix:{tap:0.5,hold:0.28,drag:0.22},theme:2},
 {bpm:138,dur:30,spawn:0.66,life:1.25,
  mix:{tap:0.45,swipe:0.55},theme:3},
 {bpm:142,dur:32,spawn:0.6,life:1.15,
  mix:{tap:0.44,hold:0.14,swipe:0.16,drag:0.14,bomb:0.12},mashEvery:8,theme:4},
 {bpm:148,dur:32,spawn:0.52,life:1.05,
  mix:{tap:0.42,hold:0.14,swipe:0.18,drag:0.16,bomb:0.1},mashEvery:7.5,theme:5},
];
export const THEMES: string[][] =[
 ["#2EC4E6","#5BD2EE","#A5E9F7"],["#FF8AC2","#FFA9D2","#FFD3E8"],
 ["#7B5CFF","#9678FF","#C4AEFF"],["#FF8A3D","#FFB03D","#FFD98A"],
 ["#23203A","#3B3560","#5B4B9E"],["#FF4D8D","#FF8A3D","#FFD23F"],
];
export const SPOTS: [number, number][] =[[72,208],[180,168],[288,208],[104,336],[256,336],[180,272]];
export const FRUITS =["apple","orange","grape"];

export const PROP_TYPES: PropType[] = ["slow", "clear", "double", "shield"];
