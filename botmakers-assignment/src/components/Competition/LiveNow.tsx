function LiveNow() {
  return (
    <div className="rounded-md border border-[#4a4a4a] bg-[#262222] p-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-3xl font-semibold text-white font-['Rajdhani']">
            Bengaluru Regionals
          </h3>

          <p className="text-gray-500">Lorem Ipsum</p>
        </div>

        <span className="rounded bg-red-500 px-2 py-1 text-xs text-white">
          Ongoing
        </span>
      </div>

      <hr className="my-4 border-gray-600" />
    <div className="relative h-[190px] mt-6">

  {/* Left Round */}
  <div className="absolute left-0 top-0 w-16 h-6 rounded bg-gray-600"></div>
  <div className="absolute left-0 top-44 w-16 h-6 rounded bg-gray-600"></div>

  <div className="absolute left-0 top-90 w-16 h-6 rounded bg-gray-600"></div>
  <div className="absolute left-0 top-[135px] w-16 h-6 rounded bg-gray-600"></div>

  {/* Second Round */}
  <div className="absolute left-[95px] top-[22px] w-14 h-6 rounded bg-gray-600"></div>

  <div className="absolute left-[95px] top-[112px] w-14 h-6 rounded bg-gray-600"></div>

  {/* Final */}
  <div className="absolute right-0 top-[67px] w-14 h-6 rounded bg-gray-600"></div>

  {/* ------------ RED LINES ------------ */}

  {/* First Pair */}
  <div className="absolute left-16 top-3 w-4 h-[2px] bg-red-500"></div>

  <div className="absolute left-16 top-[47px] w-4 h-[2px] bg-red-500"></div>

  <div className="absolute left-20 top-3 h-[46px] w-[2px] bg-red-500"></div>

  <div className="absolute left-[82px] top-[24px] w-[20px] h-[2px] bg-red-500"></div>

  {/* Second Pair */}

  <div className="absolute left-16 top-[93px] w-4 h-[2px] bg-red-500"></div>

  <div className="absolute left-16 top-[137px] w-4 h-[2px] bg-red-500"></div>

  <div className="absolute left-20 top-[93px] h-[46px] w-[2px] bg-red-500"></div>

  <div className="absolute left-[82px] top-[114px] w-[20px] h-[2px] bg-red-500"></div>

  {/* Middle */}

  <div className="absolute left-[150px] top-[33px] w-[20px] h-[2px] bg-red-500"></div>

  <div className="absolute left-[150px] top-[123px] w-[20px] h-[2px] bg-red-500"></div>

  <div className="absolute left-[170px] top-[33px] h-[92px] w-[2px] bg-red-500"></div>

  <div className="absolute left-[170px] top-[78px] w-[38px] h-[2px] bg-red-500"></div>

</div>
</div>
      
  );
}

export default LiveNow;
