import { useRef } from "react";

const PATH = "/sounds/"

export default function useSound(filename: string) {
  const ref = useRef<HTMLAudioElement>(null);

  if (!ref.current) {
    ref.current = new Audio(PATH + filename);
    ref.current.preload = "auto";
  }

  return ref.current;
}