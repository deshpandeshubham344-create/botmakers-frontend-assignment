import { pastResults } from "./data";

function PastResults() {
  return (
    <div className="rounded-md border border-[#4a4a4a] bg-[#262222] p-4 h-full">
      {pastResults.map((item, index) => (
        <div key={item.id}>
          <h3 className="text-3xl font-semibold text-white font-['Rajdhani']">
            {item.title}
          </h3>

          <p className="text-gray-500">{item.subtitle}</p>

          {index !== pastResults.length - 1 && (
            <hr className="my-4 border-gray-600" />
          )}
        </div>
      ))}
    </div>
  );
}

export default PastResults;
