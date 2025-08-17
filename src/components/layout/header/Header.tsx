import { Link } from "react-router-dom";
import "./Header.scss"
import imgFone from "../../../assets/image/image 2 (1).png"

const Header = () => {
  return (
    <header id="header">
      <div className="container">
        <div className="header">
          <img src={imgFone} alt="img" />
          <div className="header--menu">
            <Link to={"/"}>Menu</Link>
            <Link to={"/orders"}>Orders</Link>
            <Link to={"/admin"}>Admin</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
