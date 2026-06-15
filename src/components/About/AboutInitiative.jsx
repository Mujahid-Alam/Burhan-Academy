export default function AboutInitiative() {
  return (
    // Yeh ID navbar ke href="#about-initiative" se match karti hai
    <section id="about-initiative" className="w-full bg-white py-16 md:py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Content */}
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">
            Our Core Mission
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#2C3E50] leading-tight">
            About The Burhan Academy Initiative
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Burhan Academy is a visionary educational model designed to bring world-class learning infrastructure and holistic development opportunities. Our initiative focuses on fostering academic excellence while staying deeply rooted in core ethical and universal values.
          </p>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Through state-of-the-art campus planning, modern curriculum integration, and dedicated community empowerment programs, we aim to shape modern leaders who contribute meaningfully to society.
          </p>
          
          <div className="pt-4">
            <a 
              href="#contact" 
              className="inline-block border-2 border-[#C5A880] text-[#C5A880] hover:bg-[#C5A880] hover:text-white px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200"
            >
              Learn More About Our Roadmap
            </a>
          </div>
        </div>

        {/* Right Side: Visual Graphic Box (Sketch Matching Template) */}
        <div className="bg-[#FAF9F6] p-8 rounded-2xl border border-[#C5A880]/20 shadow-sm space-y-4">
          <h3 className="text-lg font-bold text-[#2C3E50]">Key Pillars of Our Initiative</h3>
          <div className="space-y-3">
            {[
              { title: "Modern Curriculum", desc: "Blending global educational standards with critical thinking." },
              { title: "Holistic Environment", desc: "As visualized in our campus design, optimizing learning and growth spaces." },
              { title: "Community Centric", desc: "Driven towards lifting educational metrics and opportunities locally." }
            ].map((pillar, idx) => (
              <div key={idx} className="flex gap-3 items-start border-l-2 border-[#C5A880] pl-4 py-1">
                <div>
                  <h4 className="font-semibold text-sm text-[#2C3E50]">{pillar.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}