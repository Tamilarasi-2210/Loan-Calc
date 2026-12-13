
import { Calculator, Sun, Moon } from "lucide-react";

const Header = ({ theme, onToggleTheme }) => {
  return (
    <header className="header">
      <div className="header-container">

        <a href="#home" className="brand">
          <Calculator size={28} />
          <span>LoanWise</span>
        </a>

        <nav className="nav-links">
          <a href="#calculator" className="active">
            Calculator
          </a>

          <a href="#about">About</a>
          <a href="#faqs">FAQs</a>
        </nav>

        <button
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          type="button"
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}

          <span>
            {theme === "light" ? "Dark" : "Light"}
          </span>
        </button>

      </div>
    </header>
  );
};

export default Header;
