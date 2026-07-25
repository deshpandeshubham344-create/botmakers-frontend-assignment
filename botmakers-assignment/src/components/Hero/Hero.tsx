import hero from "../../assets/images/hero.png";

function Hero() {
  return (
    <section className="relative h-screen">
      {/* Background */}
      <img
        src={hero}
        alt="Hero"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex items-center px-8">
        <div className="max-w-xl">
          <div className="absolute top-8 right-16 z-20">
            <div className="flex items-center gap-3 rounded-md border border-gray-700 bg-black/60 px-5 py-3 backdrop-blur-sm">
              <div className="h-2 w-2 rounded-full bg-red-500"></div>

              <span className="text-red-500 text-sm font-semibold">LIVE :</span>

              <span className="text-gray-300 text-sm">
                Episode 14 · Bengaluru Regionals
              </span>

              <button className="text-red-500 font-semibold hover:underline">
                WATCH LIVE
              </button>
            </div>
          </div>
          <p className="text-white font-['Teko'] text-[56px] leading-none uppercase">
            INDIA'S ULTIMATE
          </p>

          <h1 className="mt-2 font-['Teko'] text-white text-[78px] leading-[0.9] uppercase">
            ROBOTICS ARENA
          </h1>

          <p className="mt-3 text-gray-300 text-[24px] leading-7">
            Build.Compete.Rank.The National
            <br />
            Ecosystem for Robotics Arena
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-[#ff4b4b] px-6 py-3 rounded text-white font-medium uppercase hover:bg-red-600 transition">
              CREATE ACCOUNT
            </button>

            <button className="border border-gray-400 bg-black/20 px-6 py-3 rounded text-white uppercase hover:bg-white hover:text-black transition">
              EXPLORE EVENTS
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;