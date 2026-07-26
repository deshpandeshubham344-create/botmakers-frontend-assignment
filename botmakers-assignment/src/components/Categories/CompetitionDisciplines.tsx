import { disciplines } from "./disciplinesData";

function CompetitionDisciplines() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <p className="text-red-500 font-semibold uppercase tracking-wide">
          Sports
        </p>

        <h2 className="font-teko text-5xl uppercase text-white mb-10">
          Competition Disciplines
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-4 gap-6">
          {disciplines.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-lg border border-gray-700 bg-[#242222] hover:border-red-500 transition duration-300"
            >
              {/* Image */}
              <div className="overflow-hidden">
  <img
    src={item.image}
    alt={item.title}
    className="h-44 w-full object-cover transition-transform duration-300 hover:scale-110"
  />
</div>

              {/* Title */}
              <div className="p-4">
                <h3 className="font-rajdhani text-2xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CompetitionDisciplines;
