import LiveNow from "./LiveNow";
import Upcoming from "./Upcoming";
import PastResults from "./PastResults";

function Competition() {
  return (
    <section className="bg-[#1d1b1b] pt-12 pb-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="font-teko text-[58px] uppercase text-white">
          COMPETITIONS & EVENTS
        </h2>

        <div className="grid grid-cols-3 gap-6 mt-4 mb-4">
          <h3 className="text-[#ff4d4d] text-3xl font-semibold uppercase">Live Now</h3>
          <h3 className="text-white text-3xl font-semibold uppercase">Upcoming</h3>
          <h3 className="text-white text-3xl font-semibold uppercase">Past Results</h3>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <LiveNow />
          <Upcoming />
          <PastResults />
        </div>

      </div>
    </section>
  );
}

export default Competition;