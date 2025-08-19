import "./Header.css";
import logo from "../../assets/images/logo.jpg";

function Header() {
  return (
    <nav>
      <img src={logo} alt="Logo" />
    </nav>
  );
}

export default Header;
