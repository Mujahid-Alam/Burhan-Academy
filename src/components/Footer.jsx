export default function Footer() {
  return (
    <footer className="bg-[rgb(38,0,99)] text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">
        
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Academy Info */}
          <div>
            <h2 className="text-2xl font-bold mb-3">
              Burhan Academy
            </h2>
            <p className="text-gray-300">
              Providing quality education rooted in Islamic values and academic excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              Quick Links
            </h3>

            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Home
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Admissions
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">
              Contact Info
            </h3>

            <p className="text-gray-300">
              📍 My School Address
            </p>

            <p className="text-gray-300 mt-2">
              📞 +91 9507008132
            </p>

            <p className="text-gray-300 mt-2">
              ✉️ mujahid8132alam@gmail.com
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/20 mt-8 pt-4 text-center text-sm text-gray-300">
          © {new Date().getFullYear()} Burhan Academy. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}