function Features() {
  return (
    <section className="bg-[#f5fbfb] py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="text-teal-600 uppercase tracking-[4px] text-xs font-semibold">
            Features
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900 leading-tight">
            Built for
            <span className="italic text-teal-600 font-serif font-normal">
              {" "}clarity
            </span>
            <br />
            at every scale
          </h2>

          <p className="mt-6 text-gray-500 max-w-xl mx-auto leading-8">
            Every feature is designed to reduce friction and surface
            what matters most. No clutter, no configuration maze.
          </p>

        </div>

        {/* Feature 1 */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">

          <div>

            <p className="uppercase text-xs tracking-[4px] text-teal-500 mb-5">
              01 — Unified Dashboard
            </p>

            <h3 className="text-3xl font-bold text-slate-900">
              Every metric,
              <br />
              one calm surface
            </h3>

            <p className="mt-6 text-gray-500 leading-8">
              Put data from every source into one composable view.
              Share live dashboards with stakeholders — no exports,
              no screenshots.
            </p>

            <ul className="mt-8 space-y-4 text-gray-600">
              <li>✔ Drag and drop widget builder</li>
              <li>✔ Real-time data sync across all sources</li>
              <li>✔ Role-based sharing with granular permissions</li>
            </ul>

          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">

            <div className="grid grid-cols-2 gap-5">

              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-gray-400 text-sm">
                  Monthly Revenue
                </p>

                <h4 className="text-3xl font-bold mt-3">
                  $84.2k
                </h4>

                <div className="h-2 rounded-full bg-teal-500 mt-5"></div>
              </div>

              <div className="bg-slate-50 rounded-2xl p-5">
                <p className="text-gray-400 text-sm">
                  Active Users
                </p>

                <h4 className="text-3xl font-bold mt-3">
                  24,841
                </h4>

                <div className="h-2 rounded-full bg-teal-500 mt-5"></div>
              </div>

            </div>

            <div className="mt-8 space-y-4">

              {[
                "Weekly report",
                "Invoice ready",
                "Payment received",
                "Budget approved",
              ].map((item) => (
                <div
                  key={item}
                  className="flex justify-between items-center bg-slate-50 rounded-xl px-5 py-4"
                >
                  <span>{item}</span>

                  <span className="text-teal-600 text-sm font-semibold">
                    Done
                  </span>
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Features;