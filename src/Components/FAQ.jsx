import { useState } from "react";

const faqData = [
  {
    question: "Is there a free trial?",
    answer:
      "Yes. You can try Clearwave free before choosing any paid plan.",
  },
  {
    question: "How does pricing work for larger teams?",
    answer:
      "Our plans grow with your team size. Enterprise pricing is also available.",
  },
  {
    question: "Can I migrate from another platform?",
    answer:
      "Yes. We provide migration support for popular productivity platforms.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use encrypted storage and industry-standard security practices.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "Yes. Email support is included, and premium support is available on higher plans.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-[#f5fbfb] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-20">

          {/* Left */}

          <div>

            <span className="inline-block border border-teal-200 rounded-full px-5 py-2 text-xs uppercase tracking-[4px] text-teal-600 font-semibold">
              FAQ
            </span>

            <h2 className="mt-8 text-5xl font-bold text-slate-900 leading-tight">
              Questions,
              <br />

              <span className="italic text-teal-600 font-serif font-normal">
                answered
              </span>

            </h2>

            <p className="mt-8 text-gray-500 leading-8">
              Can't find the answer you're looking for?
              Our support team is always ready to help you.
            </p>

            <button className="mt-8 text-teal-600 font-semibold hover:underline">
              + Expand all
            </button>

          </div>

          {/* Right */}

          <div>

            {faqData.map((item, index) => (
              <div
                key={index}
                className="border-b border-gray-200 py-6"
              >

                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center"
                >

                  <span className="text-lg font-semibold text-slate-900">
                    {item.question}
                  </span>

                  <span className="w-10 h-10 rounded-full border border-teal-300 flex items-center justify-center text-teal-600 text-xl">
                    {activeIndex === index ? "−" : "+"}
                  </span>

                </button>

                {activeIndex === index && (
                  <p className="mt-5 text-gray-500 leading-8">
                    {item.answer}
                  </p>
                )}

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default FAQ;