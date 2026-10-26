import CheeringCard from "./CheeringCard";
import DeckCard from "./DeckCard";
import OverviewCard from "./OverviewCard";
import ProgressCard from "./ProgressCard";

const Dashboard = () => {
  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-3 p-10">
      <div className="flex flex-col gap-3 flex-1">
        <OverviewCard />
        <ProgressCard />
        <CheeringCard />
      </div>
      <div className="flex-1">
        <DeckCard />
      </div>
    </div>
  );
};

export default Dashboard;
