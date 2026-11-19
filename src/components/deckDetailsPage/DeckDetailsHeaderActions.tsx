import { Button } from "@/components/ui/button";
import { routes } from "@/routes.constants";
import { Copy, Plus } from "lucide-react";
import { Link } from "react-router";

const DeckDetailsHeaderActions = () => (
  <>
    <Button
      variant="outline"
      className="h-11 rounded-xl px-5"
      render={<Link to={routes.cardsPage} />}
    >
      <Plus className="size-5" />
      Add Cards
    </Button>
    <Button
      type="button"
      variant="outline"
      className="h-11 rounded-xl px-5"
      title="Deck cloning is not supported by the current API"
    >
      <Copy className="size-5" />
      Clone Deck
    </Button>
  </>
);

export default DeckDetailsHeaderActions;
