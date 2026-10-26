import { SideBarMenuItems } from "@/data/sideBar.constants";
import { cn } from "cn";
import { Link, useLocation } from "react-router";

const BottomBar = () => {
  const { pathname } = useLocation();
  return (
    <nav className="md:hidden bg-violet-100 w-fit rounded-4xl py-1 px-4">
      <li className="flex justify-center items-center gap-3 text-xs w-fit rounded-xl">
        {SideBarMenuItems.map(({ key, icon: Icon, path }) => {
          const isActivePath = pathname === path;
          return (
            <ul key={key}>
              <Link
                to={path}
                className={cn(
                  "flex flex-col justify-center items-center rounded-full p-2",
                  isActivePath && "bg-violet-300",
                )}
              >
                <Icon className={cn(isActivePath && "text-violet-600")} />
              </Link>
            </ul>
          );
        })}
      </li>
    </nav>
  );
};

export default BottomBar;
