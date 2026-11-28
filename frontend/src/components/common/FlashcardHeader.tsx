import { CardTitle } from "../ui/card";

interface Props {
  deckName: string;
}

const FlashcardHeader = ({ deckName }: Props) => {
  return <CardTitle className="text-2xl text-center">{deckName}</CardTitle>;
};

export default FlashcardHeader;
