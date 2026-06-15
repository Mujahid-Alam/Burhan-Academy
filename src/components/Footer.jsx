export default function Footer() {
  return (
    // Sketch theme ke anusaar dark slate charcoal background aur top par gold accent line
    <footer className="bg-[#2C3E50] text-[#FAF9F6] border-t-2 border-[#C5A880]">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Academy Info */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold tracking-wide text-white">
                Burhan Academy
              </h2>
              <p className="text-[11px] uppercase tracking-wider text-[#C5A880] font-medium">
                Building the future through education
              </p>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Providing quality education rooted in academic excellence and holistic community development.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#C5A880] tracking-wide relative after:content-[''] after:block after:w-10 after:h-[1px] after:bg-[#C5A880]/50 after:mt-1">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <a href="#home" className="hover:text-[#C5A880] transition-colors duration-200 flex items-center gap-1">
                  <span>•</span> Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#C5A880] transition-colors duration-200 flex items-center gap-1">
                  <span>•</span> About Us
                </a>
              </li>
              <li>
                <a href="#future-plans" className="hover:text-[#C5A880] transition-colors duration-200 flex items-center gap-1">
                  <span>•</span> Future Plans
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#C5A880] transition-colors duration-200 flex items-center gap-1">
                  <span>•</span> Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#C5A880] tracking-wide relative after:content-[''] after:block after:w-10 after:h-[1px] after:bg-[#C5A880]/50 after:mt-1">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm text-gray-300">
              <p className="flex items-start gap-2">
                <span className="text-[#C5A880]">📍</span> 
                <span>Seemanchal Region, Bihar, India</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#C5A880]">📞</span> 
                <span>+91 XXXXX XXXXX</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#C5A880]">✉️</span> 
                <a href="mailto:mujahid8132alam@gmail.com" className="hover:text-[#C5A880] transition-colors">
                  mujahid8132alam@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} Burhan Academy. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-[#C5A880] transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-[#C5A880] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}