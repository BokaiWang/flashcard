import PageHeader from "@/components/common/PageHeader";
import PitchAccent from "@/components/common/PitchAccent";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "cn";
import { LogOut } from "lucide-react";
import { useState } from "react";

const mockData = [
  {
    id: "1",
    word: "行く",
    pronunciation: "いく",
    meaning: "去，前往 / to go",
    wordType: "動詞(一類・自動詞)",
    pitchAccent: 0,
    example: "毎日学校に行きます。",
    cloze: "毎日学校に___きます。",
  },
  {
    id: "2",
    word: "来る",
    pronunciation: "くる",
    meaning: "來 / to come",
    wordType: "動詞(三類・自動詞)",
    pitchAccent: 1,
    example: "友だちが家に来ます。",
    cloze: "友だちが家に___ます。",
  },
  {
    id: "3",
    word: "食べる",
    pronunciation: "たべる",
    meaning: "吃 / to eat",
    wordType: "動詞(二類・他動詞)",
    pitchAccent: 2,
    example: "朝ご飯を食べます。",
    cloze: "朝ご飯を___ます。",
  },
  {
    id: "4",
    word: "飲む",
    pronunciation: "のむ",
    meaning: "喝 / to drink",
    wordType: "動詞(一類・他動詞)",
    pitchAccent: 1,
    example: "水を飲みます。",
    cloze: "水を___みます。",
  },
  {
    id: "5",
    word: "見る",
    pronunciation: "みる",
    meaning: "看 / to see",
    wordType: "動詞(二類・他動詞)",
    pitchAccent: 1,
    example: "映画を見ます。",
    cloze: "映画を___ます。",
  },
  {
    id: "6",
    word: "話す",
    pronunciation: "はなす",
    meaning: "說話 / to speak",
    wordType: "動詞(一類・自動詞)",
    pitchAccent: 2,
    example: "日本語で話します。",
    cloze: "日本語で___します。",
  },
  {
    id: "7",
    word: "買う",
    pronunciation: "かう",
    meaning: "買 / to buy",
    wordType: "動詞(一類・他動詞)",
    pitchAccent: 0,
    example: "パンを買います。",
    cloze: "パンを___います。",
  },
  {
    id: "8",
    word: "勉強する",
    pronunciation: "べんきょうする",
    meaning: "學習 / to study",
    wordType: "動詞(三類・自動詞)",
    pitchAccent: 0,
    example: "毎日日本語を勉強します。",
    cloze: "毎日日本語を___します。",
  },
  {
    id: "9",
    word: "寝る",
    pronunciation: "ねる",
    meaning: "睡覺 / to sleep",
    wordType: "動詞(二類・自動詞)",
    pitchAccent: 0,
    example: "十一時に寝ます。",
    cloze: "十一時に___ます。",
  },
  {
    id: "10",
    word: "起きる",
    pronunciation: "おきる",
    meaning: "起床 / to wake up",
    wordType: "動詞(二類・自動詞)",
    pitchAccent: 2,
    example: "毎朝七時に起きます。",
    cloze: "毎朝七時に___ます。",
  },
];

const StudySessionPage = () => {
  const card = {
    id: "10",
    word: "起きる",
    pronunciation: "おきる",
    meaning: "起床 / to wake up",
    wordType: "動詞(二類・自動詞)",
    pitchAccent: 2,
    example: "毎朝七時に起きます。",
    cloze: "毎朝七時に___ます。",
  };
  const [shouldReveal, setShouldReveal] = useState(false);

  return (
    <>
      <PageHeader
        title="Study session"
        japaneseTitle="勉強しています!"
        description={
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>{"Japanese N5"}</span>
            <span aria-hidden="true">•</span>
            <span>{"Mixed practice"}</span>
            <span aria-hidden="true">•</span>
            <span>{"10"} cards</span>
          </div>
        }
        rightAction={{
          actionIcon: LogOut,
          actionTitle: "Exit session",
          onClick: () => console.log("Exit"),
        }}
      />
      <div className="p-6">
        <div className="flex flex-col gap-3 border p-3 rounded-md bg-neutral-50">
          <Progress className={"flex justify-between"} value={56}>
            <ProgressLabel className={"text-lg"}>Card 3 of 10</ProgressLabel>
            <div>
              <ProgressValue />
            </div>
          </Progress>
        </div>
        <div className="flex flex-col gap-6 md:mx-30">
          <Card className="bg-neutral-50 mt-5 h-100 pb-0">
            <CardContent className="text-2xl flex flex-col justify-between items-center gap-1 flex-1">
              <div className="border-b pb-6 flex flex-col gap-3 justify-center items-center w-full">
                <div className="flex gap-3 justify-center items-center">
                  <p>{card.word}</p>
                </div>
                <div className="flex gap-3 justify-center items-center">
                  <p className="text-2xl">{card.pronunciation}</p>
                  <PitchAccent pitchAccent={card.pitchAccent} />
                </div>
                <p className="text-2xl">{card.wordType}</p>
              </div>
              <div className="flex w-full flex-1 flex-col">
                {shouldReveal ? (
                  <>
                    <div className="flex flex-1 items-center justify-center">
                      <p className="text-center">{card.meaning}</p>
                    </div>
                    <Separator />
                    <div className="flex flex-1 items-center justify-center">
                      <p className="text-center text-xl">{card.example}</p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-1 items-center justify-center">
                    <p className="text-center text-base text-muted-foreground">
                      Try to recall the meaning before revealing the answer.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          <div>
            <Button
              onClick={() => setShouldReveal((prev) => !prev)}
              className={"w-full text-xl h-14"}
            >
              Reveal answer
            </Button>
          </div>
        </div>
        <div className="flex justify-between">
          <Button variant={"outline"} className={"text-lg h-12"}>
            Previous
          </Button>
          <Button className={"text-lg h-12"}>Next</Button>
        </div>
      </div>
    </>
  );
};

export default StudySessionPage;
