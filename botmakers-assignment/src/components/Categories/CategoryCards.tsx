import { categories } from "./categoriesData";

function CategoryCards() {
  return (
    <section className="bg-[#1f1d1d] pb-20">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="font-teko text-6xl uppercase text-white mb-10">
          Categories
        </h2>

        <div className="grid grid-cols-4 gap-6">
          {categories.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`rounded-xl border p-7 transition duration-300 hover:border-yellow-500 hover:bg-[#2b2b2b]
                ${index === 0 ? "border-yellow-500" : "border-gray-600"}
                `}
              >
                <Icon size={60} className="text-yellow-400" />

                <h3 className="mt-8 whitespace-pre-line font-teko text-4xl uppercase text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-gray-400 leading-6">{item.desc}</p>

                <button className="mt-8 text-red-500 uppercase font-semibold">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CategoryCards;
