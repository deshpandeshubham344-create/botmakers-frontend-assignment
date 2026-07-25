import logo from "../../assets/images/logo.png";

function Navbar() {
  return (
    <nav className="w-full bg-[#0d0d0d] border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="BotLeague Logo"
            className="h-12"
          />
        </div>

        {/* Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-white text-sm font-medium">
          <li className="hover:text-red-500 cursor-pointer transition">Community</li>
          <li className="hover:text-red-500 cursor-pointer transition">Events</li>
          <li className="hover:text-red-500 cursor-pointer transition">Prizes</li>
          <li className="hover:text-red-500 cursor-pointer transition">Leaderboard</li>
          <li className="hover:text-red-500 cursor-pointer transition">Blog</li>
          <li className="hover:text-red-500 cursor-pointer transition">Contact</li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="border border-red-500 px-5 py-2 rounded-md text-white hover:bg-red-500 transition">
            Login
          </button>

          <button className="bg-red-600 hover:bg-red-700 transition px-5 py-2 rounded-md text-white">
            Register
          </button>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;