
import { motion } from "framer-motion";
import { logo } from "../assets/logo";
import {
  appStore,
  facebook,
  googlePlay,
  instagram,
  twitter,
} from "../assets/icons";

const footerSections = [
  {
    title: "About",
    links: [
      "About",
      "How it works",
      "Careers",
      "Blog",
      "Press",
      "Forum",
    ],
  },
  {
    title: "Partner with us",
    links: [
      "Partnership programs",
      "Affiliate program",
      "Connectivity partners",
      "Promotions and events",
      "Integrations",
      "Community",
      "Loyalty program",
    ],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "Contact us",
      "Privacy policy",
      "Terms of service",
      "Trust and safety",
      "Accessibility",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full mt-24 bg-[#F8FAFC] px-6 sm:px-10 lg:px-20 py-16 overflow-hidden">
      {/* TOP FOOTER */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* BRAND BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col"
        >
          {/* LOGO ROW */}
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ rotate: 8, scale: 1.08 }}
              src={logo}
              alt="logo"
              className="w-14 h-16 object-contain cursor-pointer"
            />

            <div className="leading-tight cursor-pointer">
              <motion.h1
                whileHover={{ x: 2 }}
                className="text-[#0F172A] font-extrabold text-xl sm:text-2xl tracking-wide"
              >
                Flight
              </motion.h1>

              <motion.p
                whileHover={{ x: 4 }}
                className="text-[#0284C7] text-xs sm:text-sm font-bold tracking-[3px] uppercase"
              >
                Booking
              </motion.p>
            </div>
          </div>

          {/* DESCRIPTION */}
          <p className="text-[#7C8DB0] mt-5 text-sm leading-7 max-w-[240px]">
            Discover flights, hotels, and unforgettable travel experiences
            worldwide with seamless booking.
          </p>
        </motion.div>

        {/* FOOTER LINKS */}
        {footerSections.map((section, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.15 }}
          >
            <h2 className="text-[#6E7491] font-bold text-lg mb-4">
              {section.title}
            </h2>

            <ul className="space-y-3">
              {section.links.map((item, i) => (
                <li
                  key={i}
                  className="text-[#7C8DB0] hover:text-[#605DEC] cursor-pointer transition-all duration-300 hover:translate-x-2"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}

        {/* APP SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <h2 className="text-[#6E7491] font-bold text-lg mb-4">Get the app</h2>

          <ul className="space-y-3 mb-5">
            <li className="text-[#7C8DB0] hover:text-[#605DEC] cursor-pointer transition">
              Tripma for Android
            </li>
            <li className="text-[#7C8DB0] hover:text-[#605DEC] cursor-pointer transition">
              Tripma for iOS
            </li>
            <li className="text-[#7C8DB0] hover:text-[#605DEC] cursor-pointer transition">
              Mobile site
            </li>
          </ul>

          <div className="space-y-3">
            <img
              src={appStore}
              alt="App Store"
              className="cursor-pointer hover:scale-105 transition duration-300"
            />
            <img
              src={googlePlay}
              alt="Google Play"
              className="cursor-pointer hover:scale-105 transition duration-300"
            />
          </div>
        </motion.div>
      </div>

      {/* BOTTOM FOOTER */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="border-t border-[#CBD4E6] mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-6"
      >
        {/* SOCIAL */}
        <div className="flex gap-5">
          {[twitter, instagram, facebook].map((icon, i) => (
            <motion.img
              key={i}
              src={icon}
              alt="social"
              whileHover={{ scale: 1.2, y: -4 }}
              className="w-6 h-6 sm:w-7 sm:h-7 cursor-pointer"
            />
          ))}
        </div>

        {/* COPYRIGHT */}
        <p className="text-[#7C8DB0] text-sm sm:text-base text-center">
          © 2026 Flight Booking. Crafted for modern travelers worldwide.
        </p>
      </motion.div>
    </footer>
  );
}

