import leaderboard from "../../assets/images/leaderboard.png";
import { registerBenefits } from "./registerData";

function Register() {
  return (
    <section className="bg-[#1f1d1d] py-28">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 gap-24 items-center">
          {/* Left Side */}
          <div>
            <p className="font-rajdhani text-3xl font-semibold uppercase text-[#ff4d4d]">
              Why Register ?
            </p>

            <h2 className="font-teko text-[58px] leading-none uppercase text-white mt-2 mb-12">
              The League Advantage
            </h2>

            <div className="space-y-10">
              {registerBenefits.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-6">
                    <Icon
                      size={48}
                      className="text-[#ff4d4d] mt-1 flex-shrink-0"
                    />

                    <div>
                      <h3 className="font-rajdhani text-3xl font-semibold uppercase text-white">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-gray-400 text-lg leading-7 max-w-lg">
                        "{item.description}"
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center items-center">
            <img
              src={leaderboard}
              alt="Leaderboard"
              className="w-[450px] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Register;
