import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // Sketch theme ke liye background off-white (#FAF9F6) aur border-bottom par patli gold line lagayi hai
    <header className="sticky top-0 z-50 bg-[#FAF9F6] text-[#2C3E50] border-b border-[#C5A880]/30 shadow-sm backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-20">

          {/* Logo Section */}
          <a href="/" className="flex items-center gap-3 group">
            {/* Logo Icon Backdrop - Deep Charcoal with Gold Initial */}
            <div className="h-20 w-20 rounded-xl bg-[#2C3E50] flex items-center justify-center transition-transform group-hover:scale-135">
              <span className="text-[#C5A880] text-xl font-bold">
                <img src="LOGO.png" alt="" />
              </span>
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide text-[#2C3E50]">
                Burhan Academy
              </h1>
              <p className="text-[10px] uppercase tracking-wider text-[#C5A880] font-medium">
                Building the future through education
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-sm">

            <a
              href="/"
              className="hover:text-[#C5A880] transition-colors duration-200"
            >
              Home
            </a>

            {/* About Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#C5A880] transition-colors duration-200 py-2">
                About
                <ChevronDown size={14} className="text-[#C5A880]" />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-[#2C3E50] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 overflow-hidden">
                <a href="about-initiative" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  About Initiative
                </a>

              </div>
            </div>

            {/* Vision Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#C5A880] transition-colors duration-200 py-2">
                Vision
                <ChevronDown size={14} className="text-[#C5A880]" />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-[#2C3E50] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 overflow-hidden">
                <a href="#future-plans" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Future Plans
                </a>
                <a href="#education-model" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Educational Model
                </a>
                <a href="#roadmap" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Roadmap
                </a>
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-[#C5A880] transition-colors duration-200 py-2">
                Resources
                <ChevronDown size={14} className="text-[#C5A880]" />
              </button>

              <div className="absolute top-10 left-0 w-64 bg-white text-[#2C3E50] rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 overflow-hidden">
                <a href="#articles" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Articles
                </a>
                <a href="#updates" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Educational Updates
                </a>
                <a href="#books" className="block px-5 py-3 hover:bg-[#FAF9F6] hover:text-[#C5A880] transition-colors">
                  Book Updates
                </a>
              </div>
            </div>

            <a
              href="#contact"
              className="hover:text-[#C5A880] transition-colors duration-200"
            >
              Contact
            </a>

          </nav>

          {/* CTA Button - Muted Gold Solid Button */}
          <div className="hidden lg:block">
            <a
              href="#join-community"
              className="bg-[#C5A880] text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-[#b39670] shadow-sm hover:shadow transition-all duration-200 block text-sm"
            >
              Join Community
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-[#2C3E50] hover:text-[#C5A880] transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden pb-6 border-t border-gray-200/50 pt-4 animate-fadeIn">
            <div className="flex flex-col gap-3 font-medium text-sm text-[#2C3E50]">
              <a href="#home" className="hover:text-[#C5A880] py-1">Home</a>
              <hr className="border-gray-100" />
              <span className="text-[11px] text-[#C5A880] uppercase tracking-wider font-bold mt-1">About</span>
              <a href="#about" className="pl-3 hover:text-[#C5A880]">About Initiative</a>
              
              <hr className="border-gray-100" />
              <span className="text-[11px] text-[#C5A880] uppercase tracking-wider font-bold mt-1">Vision</span>
              <a href="#future-plans" className="pl-3 hover:text-[#C5A880]">Future Plans</a>
              <a href="#education-model" className="pl-3 hover:text-[#C5A880]">Educational Model</a>
              <a href="#roadmap" className="pl-3 hover:text-[#C5A880]">Roadmap</a>
              <hr className="border-gray-100" />
              <span className="text-[11px] text-[#C5A880] uppercase tracking-wider font-bold mt-1">Resources</span>
              <a href="#articles" className="pl-3 hover:text-[#C5A880]">Articles</a>
              <a href="#updates" className="pl-3 hover:text-[#C5A880]">Educational Updates</a>
              <a href="#books" className="pl-3 hover:text-[#C5A880]">Book Updates</a>
              <hr className="border-gray-100" />
              <a href="#contact" className="hover:text-[#C5A880] py-1">Contact</a>
              
              <a
                href="#join-community"
                className="mt-4 text-center bg-[#C5A880] text-white py-3 rounded-lg font-semibold shadow-sm"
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