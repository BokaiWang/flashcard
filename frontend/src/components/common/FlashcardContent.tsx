import PitchAccent from "./PitchAccent";
import type { FlashcardType } from "@/types";

interface Props {
  card: FlashcardType;
}

const FlashcardContent = ({ card }: Props) => {
  return (
    <>
      <div className="flex flex-col gap-3 justify-center items-center border-y w-full py-6">
        <div className="flex gap-3 justify-center items-center">
          <p>{card.word}</p>
          <PitchAccent pitchAccent={card.pitchAccent} />
        </div>
        <p className="text-2xl">{card.pronunciation}</p>
        <p className="text-2xl ">{card.wordType}</p>
      </div>
      <div>
        <p>{card.meaning}</p>
      </div>
      <div className="border-y w-full py-6 ">
        <p className="text-xl text-center">{card.example}</p>
      </div>
    </>
  );
};

export default FlashcardContent;
