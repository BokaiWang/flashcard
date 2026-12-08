import logo from "@/assets/logo.png";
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
import { routes } from "@/routes.constants";
import { Link, useLocation } from "react-router";

const SideBar = () => {
  const { pathname } = useLocation();

  return (
    <Sidebar className="hidden md:flex">
      <SidebarHeader className="h-13 shrink-0 bg-violet-100 py-1">
        <Link
          to={routes.homePage}
          aria-label="Kotoba Deck home"
          className="inline-flex h-11 items-center gap-1.5 self-start rounded-lg pr-3 hover:bg-violet-200/60 focus-visible:ring-2 focus-visible:ring-ring"
        >
          <img
            src={logo}
            alt=""
            width={44}
            height={44}
            className="object-contain"
          />
          <span className="text-sm font-semibold text-violet-950">
            Kotoba Deck
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="bg-violet-100">
        <SidebarGroup>
          <SidebarMenu className="flex flex-col gap-5">
            {SideBarMenuItems.map(({ key, title, path, icon: Icon }) => {
              const isActivePath =
                pathname === path ||
                (path !== "/" && pathname.startsWith(`${path}/`));
              return (
                <SidebarMenuItem key={key}>
                  <SidebarMenuButton
                    render={<Link to={path} />}
                    isActive={isActivePath}
                  >
                    <Icon />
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
