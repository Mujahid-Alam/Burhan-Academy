import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
// rgb(25, 13, 61)
// rgb(38,0,99)
  return (
    <header className="sticky top-0 z-50 bg-[rgb(38,0,99)] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <a href="/" className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-white flex items-center justify-center">
              <span className="text-[rgb(38,0,99)] text-xl font-bold">
                B
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold">
                Burhan Academy
              </h1>

              <p className="text-xs text-gray-300">
                Future Educational Initiative for Seemanchal
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">

            <a
              href="#home"
              className="hover:text-yellow-300 transition"
            >
              Home
            </a>

            {/* About Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-yellow-300 transition">
                About
                <ChevronDown size={16} />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-gray-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

                <a
                  href="#about"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  About Initiative
                </a>

                <a
                  href="#seemanchal"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Seemanchal Focus
                </a>

                <a
                  href="#founder"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Founder’s Message
                </a>

              </div>
            </div>

            {/* Vision Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-yellow-300 transition">
                Vision
                <ChevronDown size={16} />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-gray-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

                <a
                  href="#future-plans"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Future Plans
                </a>

                <a
                  href="#education-model"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Educational Model
                </a>

                <a
                  href="#roadmap"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Roadmap
                </a>

              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-yellow-300 transition">
                Resources
                <ChevronDown size={16} />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-gray-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">

                <a
                  href="#articles"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Articles
                </a>

                <a
                  href="#updates"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Educational Updates
                </a>

                <a
                  href="#books"
                  className="block px-5 py-3 hover:bg-gray-100"
                >
                  Book Updates
                </a>

              </div>
            </div>

            <a
              href="#contact"
              className="hover:text-yellow-300 transition"
            >
              Contact
            </a>

          </nav>

          {/* CTA */}
          <div className="hidden lg:block">
            <a
              href="#join-community"
              className="bg-white text-[rgb(38,0,99)] px-5 py-2 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Join Community
            </a>
          </div>

          {/* Mobile Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-5 border-t border-white/10 pt-4">

            <div className="flex flex-col gap-3">

              <a href="#home">Home</a>

              <a href="#about">About Initiative</a>

              <a href="#seemanchal">Seemanchal Focus</a>

              <a href="#future-plans">Future Plans</a>

              <a href="#education-model">
                Educational Model
              </a>

              <a href="#roadmap">Roadmap</a>

              <a href="#articles">Articles</a>

              <a href="#updates">
                Educational Updates
              </a>

              <a href="#books">
                Book Updates
              </a>

              <a href="#contact">Contact</a>

              <a
                href="#join-community"
                className="mt-4 text-center bg-white text-[rgb(38,0,99)] py-3 rounded-lg font-semibold"
              >
                Join Community
              </a>

            </div>
          </div>
        )}
      </div>
    </header>
  );
}