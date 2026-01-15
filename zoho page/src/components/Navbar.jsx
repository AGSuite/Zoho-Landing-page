import { useState, useCallback } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.webp";
import zohologo from "../assets/zoho one logo.webp";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setActiveSection("home");
    setIsOpen(false);
  }, []);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
    setIsOpen(false);
  }, []);

  const navItems = [
    "ZOHO ONE Platform",
    "Why You'll Love ZOHO ONE",
    "ZOHO ONE Applications",
    "ZOHO ONE Advantages",
    "Pricing"
  ];

  return (
    <nav
      className="flex items-center justify-between p-4 bg-white text-black border-b border-gray-200 shadow-md sticky top-0 z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Left Logo */}
      <img
        src={logo}
        alt="Company Logo"
        className="h-9 w-auto cursor-pointer"
        onClick={scrollToTop}
      />

      {/* Desktop Navigation */}
      <ul className="hidden md:flex space-x-6 text-base font-medium">
        {navItems.map((item) => {
          const id = item.toLowerCase().replace(/\s+/g, "");
          return (
            <li key={id}>
              <button
                onClick={() => scrollToSection(id)}
                className={`px-1 py-2 rounded-lg transition-all text-2 ${
                  activeSection === id
                    ? "bg-white text-purple-700"
                    : "hover:bg-white hover:text-red-500"
                }`}
              >
                {item}
              </button>
            </li>
          );
        })}
      </ul>

      {/* Right Logo */}
      <img
        src={zohologo}
        alt="ZOHO ONE Logo"
        className="h-11 w-auto hidden md:block cursor-pointer"
        onClick={scrollToTop}
      />

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-black focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md md:hidden z-50">
          <ul className="flex flex-col items-center space-y-4 py-4">
            {navItems.map((item) => {
              const id = item.toLowerCase().replace(/\s+/g, "");
              return (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    className={`block px-6 py-2 rounded-lg w-full text-center transition-all ${
                      activeSection === id
                        ? "bg-red-500 text-white"
                        : "hover:bg-red-400 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
