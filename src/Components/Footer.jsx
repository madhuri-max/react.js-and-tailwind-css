const footerLinks = {
  Product: [
    "Features",
    "Mobile App",
    "Pricing",
    "Integrations",
    "Updates",
  ],
  Company: [
    "About",
    "Careers",
    "Blog",
    "Press Kit",
    "Contact",
  ],
  Support: [
    "Help Center",
    "Documentation",
    "Security",
    "Status",
    "Community",
  ],
};

function Footer() {
  return (
    <footer className="bg-[#0d1d1d] text-white pt-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Top */}

        <div className="grid lg:grid-cols-4 gap-16 pb-16">

          {/* Logo */}

          <div>

            <h2 className="text-3xl font-bold">
              Clear
              <span className="text-teal-400">wave</span>
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              The modern workspace for growing teams.
              Collaborate, organize and deliver everything
              from one place.
            </p>

            {/* Social */}

            <div className="flex gap-4 mt-8">

              {["X", "in", "▶", "♪"].map((icon) => (
                <div
                  key={icon}
                  className="w-11 h-11 border border-gray-700 rounded-lg flex items-center justify-center cursor-pointer hover:border-teal-400 hover:text-teal-400 transition"
                >
                  {icon}
                </div>
              ))}

            </div>

          </div>

          {/* Footer Links */}

          {Object.entries(footerLinks).map(([title, links]) => (

            <div key={title}>

              <h3 className="uppercase text-xs tracking-[3px] text-gray-500 mb-6">
                {title}
              </h3>

              <ul className="space-y-4">

                {links.map((item) => (
                  <li
                    key={item}
                    className="text-gray-400 hover:text-white cursor-pointer transition"
                  >
                    {item}
                  </li>
                ))}

              </ul>

            </div>

          ))}

        </div>

        {/* Bottom */}

        <div className="border-t border-gray-800 py-8 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500 text-sm">
            © 2026 Clearwave. All rights reserved.
          </p>

          <div className="flex gap-8 mt-5 md:mt-0 text-sm">

            <a
              href="#"
              className="text-gray-500 hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-white"
            >
              Terms of Service
            </a>

            <a
              href="#"
              className="text-gray-500 hover:text-white"
            >
              Cookie Policy
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;