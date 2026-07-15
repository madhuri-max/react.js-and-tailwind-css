const plans = [
  {
    title: "Starter",
    price: "$19",
    users: "Up to 5 users",
    features: [
      "Unlimited Projects",
      "Basic Analytics",
      "5 GB Storage",
      "Email Support",
    ],
    button: "Get Started",
    featured: false,
  },
  {
    title: "Professional",
    price: "$49",
    users: "Up to 25 users",
    features: [
      "Unlimited Projects",
      "Advanced Analytics",
      "100 GB Storage",
      "Priority Support",
    ],
    button: "Start Free Trial",
    featured: true,
  },
  {
    title: "Enterprise",
    price: "$99",
    users: "Unlimited Users",
    features: [
      "Unlimited Everything",
      "Custom Reports",
      "Unlimited Storage",
      "24/7 Premium Support",
    ],
    button: "Contact Sales",
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-xs text-teal-600 font-semibold">
            Pricing
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900">
            Choose the plan
            <br />
            that's right for you
          </h2>

          <p className="mt-6 text-gray-500 max-w-2xl mx-auto">
            Flexible pricing designed for startups,
            growing businesses, and enterprise teams.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">

          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-3xl p-8 shadow-lg border transition duration-300 ${
                plan.featured
                  ? "bg-teal-600 text-white border-teal-600 scale-105"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3 className="text-2xl font-bold">
                {plan.title}
              </h3>

              <div className="mt-6 flex items-end">
                <span className="text-5xl font-bold">
                  {plan.price}
                </span>

                <span className="ml-2 mb-2">
                  /month
                </span>
              </div>

              <p
                className={`mt-3 ${
                  plan.featured
                    ? "text-teal-100"
                    : "text-gray-500"
                }`}
              >
                {plan.users}
              </p>

              <ul className="mt-8 space-y-4">
                {plan.features.map((item) => (
                  <li key={item}>
                    ✓ {item}
                  </li>
                ))}
              </ul>

              <button
                className={`mt-10 w-full py-4 rounded-full font-semibold ${
                  plan.featured
                    ? "bg-white text-teal-700"
                    : "bg-teal-600 text-white"
                }`}
              >
                {plan.button}
              </button>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Pricing;