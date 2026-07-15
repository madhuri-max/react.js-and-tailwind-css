import { useState } from "react";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const menuLinks = [
  "Features",
  "Mobile App",
  "Integrations",
  "Pricing",
  "FAQ",
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="w-full sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="h-20 flex items-center justify-between">

          {/* Logo */}

          <div className="flex items-center gap-2 cursor-pointer">

            <div className="w-3 h-3 rounded-full bg-teal-500"></div>

            <h1 className="text-2xl font-bold text-slate-900">
              Clear
              <span className="text-teal-600">wave</span>
            </h1>

          </div>

          {/* Desktop Navigation */}

          <nav className="hidden lg:flex items-center gap-10">

            {menuLinks.map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-600 hover:text-teal-600 transition font-medium"
              >
                {item}
              </a>
            ))}

          </nav>

          {/* Desktop Buttons */}

          <div className="hidden lg:flex items-center gap-4">

            <button className="text-gray-700 font-medium hover:text-teal-600 transition">
              Sign In
            </button>

            <button className="bg-teal-600 hover:bg-teal-700 transition text-white px-6 py-3 rounded-full font-semibold">
              Get Started
            </button>

          </div>

          {/* Mobile Menu Icon */}

          <button
            onClick={toggleMenu}
            className="lg:hidden text-3xl text-slate-700"
          >
            {isMenuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
          </button>

        </div>

      </div>

      {/* Mobile Navigation */}

      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">

          <div className="px-6 py-6 flex flex-col gap-5">

            {menuLinks.map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-700 hover:text-teal-600 transition"
              >
                {item}
              </a>
            ))}

            <button className="text-left font-medium">
              Sign In
            </button>

            <button className="bg-teal-600 text-white rounded-full py-3 font-semibold">
              Get Started
            </button>

          </div>

        </div>
      )}
    </header>
  );
}

export default Navbar;