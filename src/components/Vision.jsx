export default function Vision() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900">
            Our Vision
          </h2>

          <p className="mt-6 text-lg text-gray-600">
            Burhan Academy is envisioned as a future center of educational
            excellence that combines academics, technology, leadership,
            and character development for the students of Seemanchal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          <div className="p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-3">
              Academic Excellence
            </h3>
            <p className="text-gray-600">
              High-quality learning environment focused on student growth.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-3">
              Technology
            </h3>
            <p className="text-gray-600">
              Modern digital learning and future-ready skills.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-3">
              Leadership
            </h3>
            <p className="text-gray-600">
              Developing confidence and leadership qualities.
            </p>
          </div>

          <div className="p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold mb-3">
              Values
            </h3>
            <p className="text-gray-600">
              Character building and ethical development.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}