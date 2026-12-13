import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShoppingBasket,
  faTags,
  faSun,
  faMoon,
} from "@fortawesome/free-solid-svg-icons";

import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  };
  const NavLinkClass =
    "text-center text-lg font-primary dark:text-light font-semibold text-primary py-2 hover:underline hover:font-bold transition-105 hover:scale-1  ";
  return (
    <header className="border-b border-gray-300 dark: sticky top-0 z-20 bg-normalbg dark:bg-darkbg">
      <div className="flex justify-between items-center mx-auto max-w-[1152px] px-6 py-4">
        <Link
          to="/"
          className="text-center text-lg font-primary font-semibold text-primary py-2"
        >
          <FontAwesomeIcon icon={faTags} className="h-8 w-8 dark:text-light" />
          <span className="font-bold px-2 dark:text-light">Easy Stickers</span>
        </Link>
        <nav className="flex items-center py-2 z-10">
          <button
            className="flex items-center justify-center mx-6 w-8 h-8 rounded-full border border-primary dark:border-light transition duration-300 hover:bg-gray-300 dark:hover:bg-gray-600 hover:cursor-pointer"
            aria-label="Toggle theme"
            onClick={toggleTheme}
          >
            <FontAwesomeIcon
              icon={theme == "dark" ? faMoon : faSun}
              className="w-4 h-4 dark:text-light text-primary"
            />
          </button>
          <ul className="flex space-x-6 ">
            <li>
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  isActive ? `underline ${NavLinkClass}` : NavLinkClass
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? `underline ${NavLinkClass}` : NavLinkClass
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? `underline ${NavLinkClass}` : NavLinkClass
                }
              >
                Contact
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? `underline ${NavLinkClass}` : NavLinkClass
                }
              >
                Login
              </NavLink>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-primary py-2 hover:font-bold hover:scale-2"
              >
                <FontAwesomeIcon
                  icon={faShoppingBasket}
                  className="dark:text-light"
                />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Header1() {
  return (
    <header className="header">
      <div className="container">
        <a href="/" className="link">
          <FontAwesomeIcon icon={faTags} className="fa-icons" />
          <span className="brand-title">Easy Stickers</span>
        </a>
        <nav className="nav">
          <ul>
            <li>
              <a href="/" className="nav-link">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="nav-link">
                About
              </a>
            </li>
            <li>
              <a href="/contact" className="nav-link">
                Contact
              </a>
            </li>
            <li>
              <a href="/login" className="nav-link">
                Login
              </a>
            </li>
            <li>
              <a href="/cart" className="nav-link">
                <FontAwesomeIcon icon={faShoppingBasket} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
