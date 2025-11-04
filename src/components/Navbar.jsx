import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiBars3 } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";
import "./navbar.css";
import Logo from "../images/logo.png";
import { links } from "../data";

const Navbar = () => {
  const [isNavShowing, setIsNavShowing] = useState(false);
  const isInitialRender = useRef(true);

  useEffect(() => {
    isInitialRender.current = false;
  }, []);

  return (
    <nav>
      <div className="container nav__container">
        <Link to="/" className="logo" onClick={() => setIsNavShowing(false)}>
          <img src={Logo} alt="Nav Logo" />
        </Link>
        <ul
          className={`nav__links ${
            isNavShowing
              ? "nav__open"
              : isInitialRender.current
              ? "nav__initial"
              : "nav__close"
          }`}
        >
          {links.map(({ name, path }, index) => {
            return (
              <li key={index}>
                <NavLink
                  to={path}
                  className={({ isActive }) => (isActive ? "active-nav" : "")}
                  onClick={() => setIsNavShowing(false)}
                >
                  {name}
                </NavLink>
              </li>
            );
          })}
        </ul>
        <button
          className="nav__toggle-btn"
          onClick={() => setIsNavShowing((prev) => !prev)}
        >
          {isNavShowing ? (
            <IoMdClose className="svg" />
          ) : (
            <HiBars3 className="svg" />
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
