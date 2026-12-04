import type { LucideIcon } from "lucide-react";
import type { buttonVariants } from "./components/ui/button";
import type { VariantProps } from "class-variance-authority";

type WordType =
  | "名詞"
  | "副詞"
  | "助詞"
  | "い形容詞"
  | "な形容詞"
  | "動詞"
  | string;

export enum LearningState {
  NEW = "NEW",
  UNKNOWN = "UNKNOWN",
  FAMILIAR = "FAMILIAR",
  MASTERED = "MASTERED",
}

export type Progress = {
  flashcardId: string;
  learningState?: LearningState;
  incorrectCount?: number;
  correctCount?: number;
  lastReviewedAt?: string;
  nextReviewAt?: string;
  interval?: number;
};

export type FlashcardType = {
  id: string;
  word: string; // 単語
  pronunciation: string; // たんご
  meaning: string; // "word"
  ownerId?: string | null;
  createdAt?: string;
  updatedAt?: string;

  // Japanese-specific
  wordType: WordType;
  pitchAccent: number; // 0, 1, 2, 3...
  example?: string;
  cloze: string;
  flashcardProgress?: Progress;

  // spaced repetition (future)
  lastReviewedAt?: Date;
  nextReviewAt?: Date;
  interval?: number;
};

export type DeckType = {
  id: string;
  name: string; // "N5 Vocabulary"
  ownerId?: string | null;
  updatedAt?: string;
  flashcards?: FlashcardType[];
  flashcardCount: number;
  masteredCount: number;
};

export enum Mode {
  REVIEW = "REVIEW",
  NEW = "NEW",
  MIXED = "MIXED",
  TEST = "TEST",
}

export type Option = {
  label: string;
  value: string;
};

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  emailVerifiedAt: string | null;
};

export type SignUpInput = Pick<User, "firstName" | "lastName" | "email"> & {
  password: string;
};

export type Dashboard = {
  learningOverview: {
    wordsStudied: number;
    mastered: number;
    familiar: number;
    unknown: number;
    dueForReview: number;
  };
  progressByDeck: {
    deckId: string;
    deckName: string;
    totalCount: number;
    masteredCount: number;
  }[];
  recentDecks: {
    deckId: string;
    deckName: string;
    lastStudiedAt: Date;
    dueForReviewCount: number;
  }[];
  mostDifficultWords: {
    flashcardId: string;
    word: string;
    pronunciation: string;
    meaning: string;
    learningState: LearningState;
    incorrectCount: number;
  }[];
};

export type StudyActivity = {
  id: string;
  studiedAt: string;
  flashcardsCount: number;
  userId: string;
  deckId: string;
};

export type CardSource = "System" | "My Card";

export type CardListItem = {
  id: string;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  cloze: string;
  wordType: string;
  pitchAccent: number;
  learningState: LearningState;
  source: CardSource;
  updatedAt: string;
  incorrectCount: number;
  lastReviewedAt?: string;
};

export type TestResult = {
  id: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
};

export type BulkAction = {
  key: string;
  label: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  icon: LucideIcon;
  onClick: () => void;
};

export type AccountProfile = Pick<
  User,
  "id" | "firstName" | "lastName" | "email"
>;
