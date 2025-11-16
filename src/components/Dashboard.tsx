import {
  Activity,
  type PropsWithChildren,
  useState,
  useContext,
  useEffect,
} from "react";
import cis from "../assets/CIS.png";
import Header from "../components/Header";
import SwitchTheme from "../components/SwithTheme";
import { ThemeProvider } from "../contexts/Themes";
import { NavLink } from "react-router";
import { SideMenuContext } from "../contexts/SideMenu";
import SideMenu from "../components/SideMenu";
import { FeedCard } from "../components/CardContents";
import { getStatus } from "../services/apiService";
import { useFormStatus } from "react-dom";

export default function Dashboard({ children }: PropsWithChildren) {
  const { isCollapsed, ToggleCollapse } = useContext(SideMenuContext);
  useEffect(() => {}, [isCollapsed]);



  return (
    <>
      <div className="grid grid-rows-[auto_1fr] min-h-screen">
        <Header />
        <section className={`grid grid-cols-[auto_1fr]`}>
          {/* side menu */}
          <SideMenu />

          {/* content */}
          <article
            className={`border border-gray-200 m-2 p-4 rounded bg-gray-50`}
          >
            {children}
          </article>
        </section>
      </div>
    </>
  );
}
