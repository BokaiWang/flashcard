import { SideBarMenuItems } from "@/data/sideBar.constants";
import { cn } from "cn";
import { Link, useLocation } from "react-router";
import { motion } from "motion/react";

const BottomBar = () => {
  const { pathname } = useLocation();
  return (
    <nav className="bg-violet-100 w-fit rounded-4xl py-1 px-4">
      <ul className="flex justify-center items-center gap-3 text-xs w-fit rounded-xl">
        {SideBarMenuItems.map(({ key, icon: Icon, path }) => {
          const isActivePath =
            pathname === path ||
            (path !== "/" && pathname.startsWith(`${path}/`));
          return (
            <li key={key}>
              <Link
                to={path}
                aria-label={key}
                aria-current={isActivePath ? "page" : undefined}
                className="relative flex size-12 items-center justify-center rounded-full"
              >
                {isActivePath && (
                  <motion.div
                    layoutId="bottom-bar-active-indicator"
                    className="absolute inset-0 rounded-full bg-violet-300"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 40,
                    }}
                  />
                )}
                <motion.div
                  className="relative z-10"
                  animate={{
                    scale: isActivePath ? 1.1 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 40,
                  }}
                >
                  <Icon
                    className={cn(
                      "size-6 transition-colors duration-200",
                      isActivePath ? "text-violet-600" : "text-black",
                    )}
                  />
                </motion.div>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default BottomBar;
