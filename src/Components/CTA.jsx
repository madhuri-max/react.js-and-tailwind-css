function CTA() {
  return (
    <section className="bg-[#f5fbfb] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="bg-[#0b1f1f] rounded-[40px] px-10 py-16 lg:px-20 lg:py-20">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left */}

            <div>

              <span className="inline-flex items-center gap-2 border border-teal-700 text-teal-400 rounded-full px-5 py-2 text-xs uppercase tracking-[3px] font-semibold">
                ✦ Get Started Today
              </span>

              <h2 className="mt-8 text-5xl lg:text-6xl font-bold text-white leading-tight">
                Ready for a
                <br />

                <span className="italic text-teal-400 font-serif font-normal">
                  clearer workflow?
                </span>

              </h2>

              <p className="mt-8 text-gray-400 text-lg leading-8 max-w-lg">
                Join thousands of modern teams using Clearwave
                to organize projects, communicate better,
                and deliver work faster.
              </p>

            </div>

            {/* Right */}

            <div className="flex flex-col lg:items-end gap-5">

              <button className="w-64 bg-teal-500 hover:bg-teal-600 transition text-white py-4 rounded-full font-semibold">
                Start Free Trial →
              </button>

              <button className="w-64 border border-gray-600 hover:border-teal-500 hover:text-white transition text-gray-300 py-4 rounded-full font-semibold">
                Schedule Demo
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CTA;