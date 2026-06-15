export default function Hero() {
  return (
    // Background ko navbar ke Ivory rang (#FAF9F6) se match kiya hai taaki sketch usme blend ho jaye
    <section className="relative w-full bg-[#FAF9F6] py-5 md:py-10 overflow-hidden flex flex-col items-center justify-center">
      
      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col items-center">
        
        {/* Main Sketch Image Wrapper */}
        <div className="w-full max-w-5xl bg-white p-2 md:p-4 rounded-2xl shadow-md border border-[#C5A880]/20">
          <img
            src="/future-plan.png"
            alt="Burhan Academy Campus Model Sketch"
            // object-contain aur h-auto se image bottom se kabhi nahi kategi
            className="w-full h-auto object-contain rounded-xl"
          />
        </div>

      </div>

    </section>
  );
}