import { useState } from "react";
import cis from "./assets/CIS.png";
import "./App.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import { NavLink } from "react-router";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="py-16 font-momo-trust-display font-thin *:transition-all *:duration-300">
      <h1 className="text-center text-5xl hover:scale-90">
        Welcome to <b>CIS</b> Community
      </h1>
      <img
        src={cis}
        alt="CIS Logo"
        className="my-4 w-86 h-56 mx-auto hover:scale-110"
      />
      <div className="flex justify-center">
        <NavLink
          className="px-4 py-2 rounded-4xl bg-purple-700 hover:bg-purple-600 text-white hover:scale-110"
          to={"/feed"}
        >
          Get Started
        </NavLink>
      </div>
    </div>
  );
}

export default App;
