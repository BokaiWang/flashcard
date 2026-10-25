import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { SideBarMenuItems } from "@/data/sideBar.constants";
import { Link, useLocation } from "react-router";

const SideBar = () => {
  const { pathname } = useLocation();

  return (
    <Sidebar>
      <SidebarHeader className="bg-violet-100 h-13" />
      <SidebarContent className="bg-violet-100">
        <SidebarGroup>
          <SidebarMenu className="flex flex-col gap-5">
            {SideBarMenuItems.map(({ key, title, path }) => {
              const isActivePath = pathname === path;
              return (
                <SidebarMenuItem key={key}>
                  <SidebarMenuButton
                    render={<Link to={path} />}
                    isActive={isActivePath}
                  >
                    {title}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default SideBar;
