import logo from "../../assets/images/logo.png";
 const navItems = [ "Events", "Programs", "Community", "Ranks"];
function Navbar() {
  return (
    <nav className="w-full bg-[#111111] border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">
        {/* Logo */}
        <img src={logo} alt="BotLeague Logo" className="h-10 object-contain" />
        {/* Navigation */}
        <ul className="flex items-center gap-14">
  {navItems.map((item) => (
    <li
      key={item}
      className="relative cursor-pointer group"
    >
      <span className="text-white text-[15px] font-medium uppercase tracking-wide transition-colors duration-300 group-hover:text-[#ff4d4d]">
  {item}
</span>

      <span className="absolute left-1/2 -translate-x-1/2 -bottom-4 h-[2px] w-0 bg-[#ff4d4d] transition-all duration-300 group-hover:w-12"></span>
    </li>
  ))}

</ul>
        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button className="border border-red-500 text-white px-4 py-2 rounded-md hover:bg-red-500 transition-all duration-300">
            Login
          </button>

          <button className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-all duration-300">
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;