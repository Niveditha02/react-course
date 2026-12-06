import { useContext } from "react";
import UserContext from "./userContext";
import "./index.css";

function Header() {
  const username = useContext(UserContext);

  return( 
  <header className="header">
    <h1>Welcome, {username}</h1>
  </header>
);
}

export default Header;