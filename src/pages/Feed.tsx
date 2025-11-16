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
import Dashboard from "../components/Dashboard";

export default function Feed({ children }: PropsWithChildren) {
  const { isCollapsed, ToggleCollapse } = useContext(SideMenuContext);
  // all status
  const [status, setStatus] = useState([])

  const fetchStatus = async () => {
    const response = await getStatus()
    const posts = response.data.slice(0,11)

    setStatus(posts)

  }

  useEffect(() => {
    fetchStatus()
  }, [isCollapsed]);



  return (
    <>
      <Dashboard>
        <div className="grid grid-cols-2 gap-4">
              {status.map((post) => (

                <div className="" key={post._id}>
                  <FeedCard
                    content={post.content}
                    email={post.createdBy.email}
                    likes={[]}
                    statusId={post._id}
                  />
                </div>

              ))}
            </div>
      </Dashboard>
    </>
  );
}