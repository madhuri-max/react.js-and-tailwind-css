const heroStats = [
  {
    value: "94%",
    label: "Task Rate",
  },
  {
    value: "2.4k",
    label: "Users",
  },
  {
    value: "18h",
    label: "Saved",
  },
];

function Hero() {
  return (
    <section className="bg-[#f8fbfb] py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-full px-5 py-2 shadow-sm">
              <div className="w-2 h-2 bg-teal-500 rounded-full"></div>

              <span className="text-sm text-gray-600">
                Rated #1 Productivity SaaS of 2024
              </span>
            </div>

            <h1 className="mt-8 text-6xl font-bold leading-tight text-slate-900">
              Your workflow,
              <br />

              <span className="italic text-teal-600 font-serif font-normal">
                finally clear.
              </span>
            </h1>

            <p className="mt-8 text-gray-500 text-lg leading-8 max-w-xl">
              Clearwave unifies your team's projects, data and communication
              into one calm, focused workspace.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">

              <button className="bg-teal-600 hover:bg-teal-700 transition text-white px-8 py-4 rounded-full font-semibold">
                Start Free →
              </button>

              <button className="border border-gray-300 hover:border-teal-600 px-8 py-4 rounded-full font-medium">
                ▶ See it in action
              </button>

            </div>

            <div className="flex flex-wrap gap-8 mt-10 text-gray-500 text-sm">

              <span>🛡 SOC 2 Certified</span>

              <span>⚡ 99.9% Uptime SLA</span>

              <span>👥 50k+ Teams</span>

            </div>

          </div>

          {/* Right Side */}

          <div className="bg-white rounded-[32px] shadow-xl p-8 relative">

            <h3 className="font-bold text-xl mb-8">
              Team Performance
            </h3>

            <div className="flex items-end justify-between h-64">

              {[35, 55, 45, 80, 50, 100, 55, 105].map((height, index) => (
                <div
                  key={index}
                  className={`w-10 rounded-md ${
                    index % 2 === 0
                      ? "bg-teal-100"
                      : "bg-teal-600"
                  }`}
                  style={{ height: `${height}%` }}
                ></div>
              ))}

            </div>

            <div className="grid grid-cols-3 gap-4 mt-8">

              {heroStats.map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-50 rounded-2xl p-5"
                >
                  <h4 className="text-3xl font-bold">
                    {item.value}
                  </h4>

                  <p className="text-gray-500 mt-1">
                    {item.label}
                  </p>
                </div>
              ))}

            </div>

            <div className="absolute -top-6 -right-6 bg-teal-600 rounded-2xl text-white px-6 py-5 shadow-xl">

              <h2 className="text-4xl font-bold">
                ↑34%
              </h2>

              <p className="text-sm mt-1">
                Output this week
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;