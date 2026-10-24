import { Outlet } from "react-router";
import ThemeToggle from "../components/common/ThemeToggle";
import { Separator } from "../components/ui/separator";
import ProfileDropdown from "@/components/ProfileDropdown";

const MainLayout = () => {
  return (
    <div className="bg-violet-50 dark:bg-violet-900">
      <div className="bg-violet-100 dark:bg-violet-950 flex justify-end items-center gap-3 p-3">
        <ThemeToggle />
        <ProfileDropdown />
      </div>
      <Separator />
      <Outlet />
    </div>
  );
};

export default MainLayout;
