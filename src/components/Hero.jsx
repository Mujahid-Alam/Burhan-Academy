export default function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      
      {/* Background Image */}
      <img
        src="/background.png"
        alt="Background"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Optional Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

    </section>
  );
}