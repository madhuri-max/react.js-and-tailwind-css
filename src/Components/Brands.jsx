function Brands() {
  const brands = [
    { name: "Nexaflow", type: "square" },
    { name: "Meridian", type: "circle" },
    { name: "Vanta Labs", type: "ring" },
    { name: "Pulsar HQ", type: "box" },
    { name: "Arclight", type: "person" },
    { name: "Korova Co.", type: "briefcase" },
  ];

  const renderIcon = (type) => {
    switch (type) {
      case "square":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect
              x="5"
              y="5"
              width="14"
              height="14"
              rx="2"
              stroke="#22b8a3"
              strokeWidth="2"
            />
          </svg>
        );

      case "circle":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#22b8a3">
            <circle cx="12" cy="12" r="5" />
          </svg>
        );

      case "ring":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle
              cx="12"
              cy="12"
              r="6"
              stroke="#22b8a3"
              strokeWidth="2"
            />
          </svg>
        );

      case "box":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect
              x="6"
              y="6"
              width="12"
              height="12"
              stroke="#22b8a3"
              strokeWidth="2"
            />
          </svg>
        );

      case "person":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="#22b8a3">
            <circle cx="12" cy="8" r="3" />
            <path d="M6 19c0-3 2.5-5 6-5s6 2 6 5" />
          </svg>
        );

      case "briefcase":
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <rect
              x="4"
              y="7"
              width="16"
              height="11"
              rx="2"
              stroke="#22b8a3"
              strokeWidth="2"
            />
            <path
              d="M9 7V5h6v2"
              stroke="#22b8a3"
              strokeWidth="2"
            />
          </svg>
        );

      default:
        return null;
    }
  };

  return (
    <section className="bg-[#f5fbfb] border-t border-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-[11px] uppercase tracking-[6px] text-gray-400 mb-10">
          Trusted by forward-thinking teams at
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex items-center justify-center gap-3"
            >
              {renderIcon(brand.type)}

              <span className="text-gray-600 font-medium">
                {brand.name}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Brands;