import { upcomingEvents } from "./data";

function Upcoming() {
  return (
    <div className="space-y-4">
      {upcomingEvents.map((event) => (
        <div
          key={event.id}
          className="rounded-md border border-[#4a4a4a] bg-[#262222] p-4"
        >
          <h3 className="text-3xl font-semibold text-white font-['Rajdhani']">
            {event.title}
          </h3>

          <div className="mt-4 grid grid-cols-3 text-white text-sm">

            <div>
              <p className="text-gray-400">Date</p>
              <p>{event.date}</p>
            </div>

            <div>
              <p className="text-gray-400">Location</p>
              <p>{event.location}</p>
            </div>

            <div>
              <p className="text-gray-400">Category</p>
              <p>{event.category}</p>
            </div>

          </div>

          <button
            className="mt-6 w-full rounded bg-[#ff4d4d] py-2 text-lg font-semibold uppercase text-white hover:bg-red-600 transition"
          >
            Register
          </button>
        </div>
      ))}
    </div>
  );
}

export default Upcoming;