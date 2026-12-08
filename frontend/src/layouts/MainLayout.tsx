import { Outlet } from "react-router";
import { Separator } from "../components/ui/separator";
import ProfileDropdown from "@/components/ProfileDropdown";
import SideBar from "@/components/SideBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import BottomBar from "@/components/BottomBar";
import { createPortal } from "react-dom";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/toast";

const MainLayout = ({ installToast }: { installToast: ReactNode }) => {
  const bottomNavigation =
    typeof document === "undefined"
      ? null
      : createPortal(
          <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center pb-[calc(1rem+env(safe-area-inset-bottom))] md:hidden">
            <div className="pointer-events-auto">
              <BottomBar />
            </div>
          </div>,
          document.body,
        );

  return (
    <SidebarProvider>
      <SideBar />
      <div className="min-w-0 flex-1 bg-violet-50 dark:bg-violet-900">
        <div className="sticky top-0 z-50 bg-violet-100 dark:bg-violet-950 flex justify-end items-center gap-3 p-3">
          <ProfileDropdown />
        </div>
        <Separator />
        <main className="h-fit min-w-0 w-full pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:pb-0">
          <Outlet />
        </main>
        <Toaster viewportClassName="bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-4">
          {installToast}
        </Toaster>
      </div>
      {bottomNavigation}
    </SidebarProvider>
  );
};

export default MainLayout;
