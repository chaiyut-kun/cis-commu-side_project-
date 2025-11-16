import { createContext, useState, type PropsWithChildren } from "react";

const SideMenuContext = createContext({});

const SideMenuProvider = ({ children }: PropsWithChildren) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const ToggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <SideMenuContext.Provider value={{ isCollapsed, ToggleCollapse }}>
      {children}
    </SideMenuContext.Provider>
  );
};

export { SideMenuProvider, SideMenuContext };
