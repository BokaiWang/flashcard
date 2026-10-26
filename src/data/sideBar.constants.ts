import { routes } from "@/routes.constants";
import {
  BookOpen,
  ChartColumn,
  Home,
  Layers,
  PlayingCardsFan,
} from "lucide-react";

export const SideBarMenuItems = [
  { key: "home", path: routes.homePage, title: "Home", icon: Home },
  { key: "study", path: routes.studyPage, title: "Study", icon: BookOpen },
  {
    key: "progress",
    path: routes.progressPage,
    title: "Progress",
    icon: ChartColumn,
  },
  { key: "decks", path: routes.decksPage, title: "Decks", icon: Layers },
  {
    key: "cards",
    path: routes.cardsPage,
    title: "Cards",
    icon: PlayingCardsFan,
  },
];
