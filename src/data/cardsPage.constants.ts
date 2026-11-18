export type CardLearningState = "New" | "Familiar" | "Mastered";

export type CardSource = "System" | "My Card";

export type CardListItem = {
  id: string;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  wordType: string;
  learningState: CardLearningState;
  source: CardSource;
  updatedAt: string;
};

export const cardsPageItems: CardListItem[] = [
  {
    id: "card-1",
    word: "食べる",
    pronunciation: "たべる",
    meaning: "吃；進食 / to eat",
    example: "朝ご飯を食べます。",
    wordType: "動詞（一段）",
    learningState: "Mastered",
    source: "System",
    updatedAt: "2026-11-15",
  },
  {
    id: "card-2",
    word: "飲む",
    pronunciation: "のむ",
    meaning: "喝；飲用 / to drink",
    example: "毎朝、水を飲みます。",
    wordType: "動詞（五段）",
    learningState: "Familiar",
    source: "System",
    updatedAt: "2026-11-14",
  },
  {
    id: "card-3",
    word: "行く",
    pronunciation: "いく",
    meaning: "去；前往 / to go",
    example: "明日、学校へ行きます。",
    wordType: "動詞（五段）",
    learningState: "New",
    source: "System",
    updatedAt: "2026-11-13",
  },
  {
    id: "card-4",
    word: "見る",
    pronunciation: "みる",
    meaning: "看；觀看 / to see; to watch",
    example: "週末に映画を見ます。",
    wordType: "動詞（一段）",
    learningState: "Familiar",
    source: "My Card",
    updatedAt: "2026-11-12",
  },
  {
    id: "card-5",
    word: "大きい",
    pronunciation: "おおきい",
    meaning: "大（形容大小） / big; large",
    example: "大きい犬ですね。",
    wordType: "形容詞（い）",
    learningState: "Mastered",
    source: "My Card",
    updatedAt: "2026-11-12",
  },
  {
    id: "card-6",
    word: "話す",
    pronunciation: "はなす",
    meaning: "說；交談 / to speak",
    example: "日本語で話しましょう。",
    wordType: "動詞（五段）",
    learningState: "Familiar",
    source: "System",
    updatedAt: "2026-11-10",
  },
  {
    id: "card-7",
    word: "静か",
    pronunciation: "しずか",
    meaning: "安靜 / quiet",
    example: "ここは静かな町です。",
    wordType: "形容詞（な）",
    learningState: "New",
    source: "My Card",
    updatedAt: "2026-11-09",
  },
  {
    id: "card-8",
    word: "学校",
    pronunciation: "がっこう",
    meaning: "學校 / school",
    example: "学校は八時に始まります。",
    wordType: "名詞",
    learningState: "Mastered",
    source: "System",
    updatedAt: "2026-11-08",
  },
  {
    id: "card-9",
    word: "新しい",
    pronunciation: "あたらしい",
    meaning: "新的 / new",
    example: "新しい本を買いました。",
    wordType: "形容詞（い）",
    learningState: "Familiar",
    source: "System",
    updatedAt: "2026-11-07",
  },
  {
    id: "card-10",
    word: "勉強する",
    pronunciation: "べんきょうする",
    meaning: "學習 / to study",
    example: "毎晩、日本語を勉強します。",
    wordType: "動詞（不規則）",
    learningState: "New",
    source: "My Card",
    updatedAt: "2026-11-06",
  },
  {
    id: "card-11",
    word: "先生",
    pronunciation: "せんせい",
    meaning: "老師 / teacher",
    example: "田中さんは日本語の先生です。",
    wordType: "名詞",
    learningState: "Mastered",
    source: "System",
    updatedAt: "2026-11-04",
  },
  {
    id: "card-12",
    word: "ゆっくり",
    pronunciation: "ゆっくり",
    meaning: "慢慢地；悠閒地 / slowly",
    example: "もう一度ゆっくり話してください。",
    wordType: "副詞",
    learningState: "Familiar",
    source: "My Card",
    updatedAt: "2026-11-02",
  },
];
