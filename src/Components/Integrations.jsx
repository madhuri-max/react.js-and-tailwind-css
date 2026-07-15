const integrations = [
  "Slack",
  "Google Drive",
  "Dropbox",
  "GitHub",
  "Figma",
  "Notion",
  "Zapier",
  "Stripe",
  "Trello",
  "Zoom",
  "Mailchimp",
  "HubSpot",
];

function Integrations() {
  return (
    <section className="bg-[#f5fbfb] py-24">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-block border border-teal-200 text-teal-600 rounded-full px-6 py-2 text-xs uppercase tracking-[4px] font-semibold">
            Integrations
          </span>

          <h2 className="mt-8 text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            Connects with your
            <br />
            <span className="italic text-teal-600 font-serif font-normal">
              existing stack
            </span>
          </h2>

          <p className="mt-8 text-gray-500 max-w-2xl mx-auto leading-8">
            Bring all your favorite tools together in one place.
            Clearwave integrates seamlessly with the apps your team
            already uses every day.
          </p>

        </div>

        {/* Integration Pills */}

        <div className="mt-16 flex flex-wrap justify-center gap-5">

          {integrations.map((tool) => (
            <div
              key={tool}
              className="bg-white rounded-full px-8 py-4 border border-gray-200 shadow-sm hover:shadow-md transition"
            >
              <span className="font-medium text-gray-700">
                {tool}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Integrations;