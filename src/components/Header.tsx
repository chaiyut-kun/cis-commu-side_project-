import { Link } from "react-router";
import cis from "../assets/CIS.png";
export default function Header() {
  return (
    <header className="flex items-center justify-between px-8 h-26 border border-s-slate-950">
      <div>
        <img
          src={cis}
          alt="CIS Logo"
          className="my-4 w-32 h-20 mx-auto hover:scale-110"
        />
      </div>
      <div className="flex gap-6 items-center">
        {/*<button className="logout">Logout</button>*/}
      </div>
    </header>
  );
}
