const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Product Manager",
    review:
      "Clearwave has completely transformed the way our team collaborates. Everything is organized and easy to access.",
  },
  {
    name: "Michael Brown",
    role: "Startup Founder",
    review:
      "The interface is clean, simple, and incredibly powerful. It helped our team increase productivity within weeks.",
  },
  {
    name: "Emily Davis",
    role: "Marketing Lead",
    review:
      "The analytics and project management tools save us hours every week. Highly recommended!",
  },
];

function Testimonials() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-xs text-teal-600 font-semibold">
            Testimonials
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Loved by teams
            <br />
            around the world
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-500 leading-8">
            Thousands of businesses trust Clearwave to manage projects,
            collaborate efficiently, and stay productive.
          </p>

        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-lg transition"
            >

              <div className="text-yellow-400 text-lg mb-6">
                ★★★★★
              </div>

              <p className="text-gray-600 leading-8">
                "{item.review}"
              </p>

              <div className="mt-8">

                <h4 className="font-bold text-slate-900">
                  {item.name}
                </h4>

                <p className="text-gray-500 text-sm mt-1">
                  {item.role}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;