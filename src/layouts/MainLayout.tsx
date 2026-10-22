import { Outlet } from "react-router";
import ThemeToggle from "../components/common/ThemeToggle";
import { Separator } from "../components/ui/separator";

const MainLayout = () => {
  return (
    <div className="bg-amber-50 dark:bg-slate-900">
      <div className="bg-amber-100 dark:bg-slate-950 flex justify-end p-3">
        <ThemeToggle />
      </div>
      <Separator />
      <Outlet />
    </div>
  );
};

export default MainLayout;
