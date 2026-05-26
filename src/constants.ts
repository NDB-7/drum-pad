import type { SampleType } from "./types";

/**
 * A list of samples for the drum pad to use
 */
export const SAMPLES: SampleType[] = [
  {
    name: "Kick",
    filename: "kick.wav",
  },
  {
    name: "Snare",
    filename: "snare.wav",
  },
  {
    name: "Hi-Hat",
    filename: "hihat.wav",
  },
  {
    name: "Open-Hat",
    filename: "openhat.wav",
  },
];

/**
 * An array of shortcuts with names linked to sample names
 */
export const SHORTCUTS = [
  {
    key: "1",
    name: "Kick",
  },
  {
    key: "2",
    name: "Snare",
  },
  {
    key: "3",
    name: "Hi-Hat",
  },
  {
    key: "4",
    name: "Open-Hat",
  },
];
