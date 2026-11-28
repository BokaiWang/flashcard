import useDashboard from "@/hooks/useDashboard";
import CheeringCard from "./CheeringCard";
import DeckCard from "./DeckCard";
import OverviewCard from "./OverviewCard";
import ProgressCard from "./ProgressCard";
import { Spinner } from "../ui/spinner";

const Dashboard = () => {
  const { data: dashboard, isFetching } = useDashboard();

  return (
    <div className="flex flex-col-reverse gap-3 p-4 md:flex-row md:p-6 lg:p-10">
      <div className="flex flex-col gap-3 flex-1">
        {isFetching ? (
          <Spinner />
        ) : (
          <>
            <OverviewCard learningOverview={dashboard?.learningOverview} />
            <ProgressCard progressByDeck={dashboard?.progressByDeck} />
            <CheeringCard />
          </>
        )}
      </div>
      <div className="flex-1">
        {isFetching ? (
          <Spinner />
        ) : (
          <DeckCard recentDecks={dashboard?.recentDecks} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
