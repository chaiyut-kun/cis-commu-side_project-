import { useEffect, useContext, Activity, type PropsWithChildren } from "react";
import { NavLink } from "react-router";
import { ThemeProvider } from "../contexts/Themes";
import { SideMenuContext } from "../contexts/SideMenu";

import SwitchTheme from "./SwithTheme";

export default function SideMenu() {
  const { isCollapsed, ToggleCollapse } = useContext(SideMenuContext);

  useEffect(() => {}, [isCollapsed]);
  return (
    <>
      <aside
        className={`
      ${isCollapsed ? "w-20" : "w-56"}
      duration-300 transition-all overflow-hidden
       bg-[#FAFAFA] border border-gray-200 py-2 px-4 flex flex-col justify-between`}
      >
        <section>
          <h1
            className={`${isCollapsed ? "text-lg" : "text-3xl"} font-bold text-center`}
          >
            <Activity mode={isCollapsed ? "hidden" : "visible"}>CIS</Activity>
            Menu
          </h1>
          <div className="flex justify-center my-4">
            <Activity mode={isCollapsed ? "hidden" : "visible"}>
              <ThemeProvider>
                <SwitchTheme />
              </ThemeProvider>
            </Activity>
          </div>
          <NavMenu isCollapsed={isCollapsed} path="/" title="Home">
            <i className="bi bi-house text-2xl"></i>
          </NavMenu>
          <NavMenu isCollapsed={isCollapsed} path="/profile" title="Profile">
            <i className="bi bi-person-workspace text-2xl"></i>
          </NavMenu>
          <NavMenu isCollapsed={isCollapsed} path="/feed" title="feed">
            <i className="bi bi-display text-2xl"></i>
          </NavMenu>
          <NavMenu isCollapsed={isCollapsed} path="/class" title="Class">
            <i className="bi bi-easel text-2xl"></i>
          </NavMenu>
        </section>
        {/* group of bottom button logout collapse*/}
        <section className="flex flex-col gap-4 items-center">
          <button
            className={`
          hover:cursor-pointer
          bg-[#6888CE] text-white w-4/5 py-2 px-8 rounded flex justify-evenly items-center text-lg font-semibold
          ${isCollapsed ? "px-[4px]" : ""}
        `}
            onClick={() => ToggleCollapse()}
          >
            <i className={`bi ${isCollapsed ? 'bi-arrow-bar-right' : 'bi-arrow-bar-left'} text-2xl`}></i>
            <Activity mode={isCollapsed ? "hidden" : "visible"}>
              Collapse
            </Activity>
          </button>
          <Activity mode={isCollapsed ? "hidden" : "visible"}>
            <button className="logout w-4/5">Logout</button>
          </Activity>
        </section>
      </aside>
    </>
  );
}
type NavProps = PropsWithChildren & {
  title: string;
  path: string;
  isCollapsed: boolean;
};

function NavMenu({ path, title, children, isCollapsed }: NavProps) {
  return (
    <>
      <NavLink
        to={path}
        className={
          ({ isActive }) =>
            `${isActive ? "bg-[#6888CE] text-white read-only my-3 hover:text-white" : "bg-[#FAFAFA] text-gray-700"}
          flex justify-start items-start gap-2 will-change-contents mx-2 pb-1 my-2 px-4 rounded
          hover:opacity-90 hover:text-[#6888CE]
          ${isCollapsed ? "px-[3px]" : ""}
          `
          // ${isCollapsed ? "px-[3px]" : ""} เมื่อทำการหดจะปรับ padding เพื่อให้ icon สมดุลกับพื้นที่ตรงกลาง
        }
      >
        {children}
        <Activity mode={isCollapsed ? "hidden" : "visible"}>
          <h2 className="text-lg mt-1">{title}</h2>
        </Activity>
      </NavLink>
    </>
  );
}
