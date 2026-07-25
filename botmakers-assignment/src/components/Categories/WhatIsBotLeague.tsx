import {Trophy,Cpu, Briefcase, Medal } from "lucide-react";
import { features } from "./categoriesData";

function WhatIsBotLeague() {
  return (
    <section className="bg-[#1f1d1d] py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-16">
          {/* Left */}

          <div>
            <h2 className="font-teko text-6xl text-white uppercase mb-12">
              What is BotLeague?
            </h2>

            <div className="grid grid-cols-2 gap-10">
              {features.map((item) => (
                <div key={item.number}>
                  <p className="text-red-500 text-4xl font-bold">
                    {item.number}
                  </p>

                  <h3 className="mt-2 font-rajdhani text-3xl text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-gray-400 leading-7">
                    "{item.description}"
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}

          <div className="flex items-center justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-24 w-24 rounded-full border-2 border-gray-500 flex items-center justify-center">
                  <Trophy size={42} className="text-white" />
                </div>
              </div>

              <Cpu className="absolute top-2 right-2 text-gray-400" size={52} />
              <Briefcase
                className="absolute bottom-2 left-2 text-gray-400"
                size={52}
              />
              <Medal
                className="absolute bottom-4 right-2 text-gray-400"
                size={52}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhatIsBotLeague;
