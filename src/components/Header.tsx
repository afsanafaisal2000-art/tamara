import { Search, UserRound, ShoppingBag } from "lucide-react";
import "../styles/Header.css";

function Header() {
  return (
    <header className="header">

      <div className="logo">
        <div className="lotus">♧</div>

        <div>
          <h1>TAAMARA</h1>
          <span>SAREES</span>
        </div>
      </div>


      <nav className="nav">

        <a href="#">HOME</a>
        <a href="#">COLLECTION</a>
        <a href="#">SAREES</a>
        <a href="#">NEW ARRIVALS</a>
        <a href="#">ABOUT US</a>
        <a href="#">CONTACT</a>

      </nav>


      <div className="icons">

        <Search />
        <UserRound />
        <ShoppingBag />

      </div>

    </header>
  );
}

export default Header;