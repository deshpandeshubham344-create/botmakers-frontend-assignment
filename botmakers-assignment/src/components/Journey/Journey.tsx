import { journeySteps } from "./journeyData";

function Journey() {
  return (
    <section className="bg-black py-24">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}

        <p className="text-red-500 text-xl text-center font-semibold uppercase">
          User Journey
        </p>

        <h2 className="font-teko text-6xl uppercase text-center text-white mt-2">
          Your Path To The League
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Lorem Ipsum Lorem Ipsum Lorem Ipsum
        </p>

        {/* Timeline */}

        <div className="relative mt-20">
          {/* Blue Line */}

          <div className="absolute top-12 left-0 right-0 h-[2px] bg-blue-700"></div>

          <div className="relative grid grid-cols-4">
            {journeySteps.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center"
                >
                  {/* Circle */}

                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-[6px] border-blue-700 bg-[#1f1f1f] shadow-[0_0_0_8px_#2b2b2b]">
                    <Icon className="text-4xl text-white" />
                  </div>

                  {/* Small vertical line */}

                  <div className="h-6 w-[2px] bg-gray-500"></div>

                  {/* Step */}

                  <p className="mt-2 text-red-500 font-semibold uppercase">
                    {item.step}
                  </p>

                  {/* Title */}

                  <h3 className="mt-2 text-white font-semibold uppercase leading-7">
                    {item.title}
                    <br />
                    {item.subtitle}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Journey;
