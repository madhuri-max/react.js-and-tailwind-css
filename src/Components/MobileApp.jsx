import screen1 from "../assets/images/tm-622-screen-01.jpg";
import screen2 from "../assets/images/tm-622-screen-02.jpg";
import screen3 from "../assets/images/tm-622-screen-03.jpg";
import screen4 from "../assets/images/tm-622-screen-04.jpg";
import screen5 from "../assets/images/tm-622-screen-05.jpg";
function MobileApp() {
  const screens = [
    screen1,
    screen2,
    screen3,
    screen4,
    screen5,
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <p className="text-teal-600 uppercase tracking-[4px] text-xs font-semibold">
            Mobile App
          </p>

          <h2 className="mt-4 text-5xl font-bold text-slate-900 leading-tight">
            Work from anywhere,
            <br />
            anytime.
          </h2>

          <p className="mt-6 text-gray-500 max-w-2xl mx-auto leading-8">
            Clearwave keeps your projects, conversations, and files
            connected across all your devices.
            Stay productive wherever you are.
          </p>

        </div>

        {/* Mobile Screens */}
        <div className="mt-20 flex justify-center items-end gap-6 flex-wrap">

          {screens.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Screen ${index + 1}`}
              className={`rounded-3xl shadow-xl transition duration-300 hover:-translate-y-2 ${
                index === 2
                  ? "w-56"
                  : "w-44"
              }`}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default MobileApp;