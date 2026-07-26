import { FaYoutube, FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { FaUniversity } from "react-icons/fa";
import { signupCards, sponsors, quickLinks, supportLinks } from "./footerData";


function Footer() {
  return (
    <footer className="bg-black py-24">
      <div className="max-w-screen-xl mx-auto px-8">
        {/* Heading */}

        <h2 className="font-teko text-[58px] leading-none uppercase text-white mb-12">
          Join The Ecosystem
        </h2>

        {/* Signup Cards */}

        <div className="grid grid-cols-3 gap-10 mb-20">
          {signupCards.map((card) => (
            <div
              key={card.title}
              className="border border-gray-700 rounded-lg bg-[#1d1b1b] p-8"
            >
              <h3 className="font-rajdhani text-2xl uppercase text-white mb-6">
                {card.title}
              </h3>

              <input
                type="text"
                placeholder="Name"
                className="w-full mb-4 bg-[#2b2b2b] border border-gray-600 rounded px-4 py-3.5 text-white outline-none"
              />

              <input
                type="text"
                placeholder="Location"
                className="w-full mb-4 bg-[#2b2b2b] border border-gray-600 rounded px-4 py-3.5 text-white outline-none"
              />

              <input
                type="text"
                placeholder="Enroll"
                className="w-full mb-6 bg-[#2b2b2b] border border-gray-600 rounded px-4 py-3.5 text-white outline-none"
              />

              <button className="w-full bg-[#ff4d4d] hover:bg-red-600 transition py-3 rounded font-semibold uppercase text-white">
                Sign Up
              </button>
            </div>
          ))}
        </div>

        {/* Sponsors */}

        <h3 className="font-rajdhani text-3xl uppercase text-white mb-8">
          Sponsors
        </h3>

        <div className="grid grid-cols-3 gap-8 mb-20">
          {sponsors.map((item) => (
            <div key={item.name} className="flex items-center gap-4">
              <img
                src={item.logo}
                alt={item.name}
                className={`object-contain ${
                  item.name === "ROBO COMPANY" ||
                  item.name === "GENERAL ROBOTICS"
                    ? "h-16 w-16"
                    : "h-12 w-12"
                }`}
              />

              <span className="font-rajdhani uppercase text-gray-300 text-lg">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}

        <div className="border-t border-gray-800 my-12"></div>

        {/* Bottom */}

        <div className="flex justify-between">
          {/* Links */}

          <div className="flex gap-24">
            <div>
              <h4 className="font-rajdhani text-xl uppercase text-white mb-4">
                Quick Links
              </h4>

              <div className="space-y-3">
                {quickLinks.map((item) => (
                  <p
                    key={item}
                    className="text-gray-400 hover:text-white cursor-pointer transition"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-rajdhani text-xl uppercase text-white mb-4">
                Support
              </h4>

              <div className="space-y-3">
                {supportLinks.map((item) => (
                  <p
                    key={item}
                    className="text-gray-400 hover:text-white cursor-pointer transition"
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Social */}

          <div>
            <h4 className="font-rajdhani text-xl uppercase text-white mb-5">
              Social Media
            </h4>

            <div className="flex gap-8 text-2xl md:text-3xl text-gray-300 leading-8">
              <FaYoutube className="hover:text-red-500 cursor-pointer transition" />
              <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
              <FaFacebookF className="hover:text-blue-500 cursor-pointer transition" />
              <FaTwitter className="hover:text-sky-500 cursor-pointer transition" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
