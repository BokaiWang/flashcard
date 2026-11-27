import { Mode, type DeckType, type Option } from "@/types";
import { n5Flashcards } from "./n5_vocab";
import { n4Flashcards } from "./n4_vocab";
import { n3Flashcards } from "./n3_vocab";

export const JapaneseDeckOptions: Option[] = [
  { label: "N5", value: "N5" },
  { label: "N4", value: "N4" },
  { label: "N3", value: "N3" },
  // { label: "N2", value: "N2" },
  // { label: "N1", value: "N1" },
];

export const WordNumberOptions: Option[] = [
  { label: "10", value: "10" },
  { label: "20", value: "20" },
  { label: "30", value: "30" },
  { label: "Custom", value: "custom" },
];

export const ModeOptions: Option[] = [
  { label: "Review", value: Mode.REVIEW },
  { label: "New Cards", value: Mode.NEW },
  { label: "Mixed", value: Mode.MIXED },
  { label: "Test", value: Mode.TEST },
];

export const JapaneseDecks: { [key: string]: DeckType } = {
  N5: {
    id: "N5",
    name: "Japanese N5 Vocabulary",
    flashcards: n5Flashcards,
    flashcardCount: n5Flashcards.length,
    masteredCount: 0,
  },
  N4: {
    id: "N4",
    name: "Japanese N4 Vocabulary",
    flashcards: n4Flashcards,
    flashcardCount: n4Flashcards.length,
    masteredCount: 0,
  },
  N3: {
    id: "N3",
    name: "Japanese N3 Vocabulary",
    flashcards: n3Flashcards,
    flashcardCount: n3Flashcards.length,
    masteredCount: 0,
  },
  N2: {
    id: "N2",
    name: "Japanese N2 Vocabulary",
    flashcards: [],
    flashcardCount: 0,
    masteredCount: 0,
  },
};
