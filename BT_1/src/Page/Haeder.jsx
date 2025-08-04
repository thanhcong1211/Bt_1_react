import React from "react";
const Header = () => {
  return (
     <header className="bg-primary text-white text-center py-3">
      <nav className="d-flex justify-content-between container">
        <span className="fs-4">Start Bootstrap</span>
        <ul className="nav">
          <li className="nav-item">
            <a href="#" className="nav-link text-white">Home</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link text-white">About</a>
          </li>
          <li className="nav-item">
            <a href="#" className="nav-link text-white">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;