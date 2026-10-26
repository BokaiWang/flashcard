import { Outlet } from "react-router";
import ThemeToggle from "../components/common/ThemeToggle";
import { Separator } from "../components/ui/separator";
import ProfileDropdown from "@/components/ProfileDropdown";
import SideBar from "@/components/SideBar";
import { SidebarProvider } from "@/components/ui/sidebar";

const MainLayout = () => {
  return (
    <SidebarProvider>
      <SideBar />
      <div className="bg-violet-50 dark:bg-violet-900 flex-1">
        <div className="sticky top-0 z-50 bg-violet-100 dark:bg-violet-950 flex justify-end items-center gap-3 p-3">
          <ThemeToggle />
          <ProfileDropdown />
        </div>
        <Separator />
        <main className="h-fit w-full">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
};

export default MainLayout;
