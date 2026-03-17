
import { Link, useLocation, useNavigate } from "react-router-dom";
import { MdOutlineClose } from "react-icons/md";
import { BiMenuAltLeft } from "react-icons/bi";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { logo } from "../assets/logo";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [toggle, setToggle] = useState(false);

  const locationPath = (route) => route === location.pathname;

  const navLinks = [
    { path: "/", label: "Flights" },
    { path: "/hotels", label: "Places" },
    { path: "/packages", label: "Packages" },
  ];

  return (
    <nav className="w-full px-4 sm:px-8 lg:px-16 py-4 flex items-center justify-between bg-white/90 backdrop-blur-xl sticky top-0 z-40 border-b border-[#8E977D] shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
      {/* LEFT SIDE */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex items-center gap-3"
      >
        {/* MOBILE MENU */}
        <div className="md:hidden relative">
          {toggle ? (
            <MdOutlineClose
              className="w-7 h-7 text-[#0F172A] cursor-pointer"
              onClick={() => setToggle(false)}
            />
          ) : (
            <BiMenuAltLeft
              className="w-7 h-7 text-[#0F172A] cursor-pointer"
              onClick={() => setToggle(true)}
            />
          )}

          <AnimatePresence>
            {toggle && (
              <motion.ul
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                className="absolute top-14 left-0 bg-white rounded-2xl shadow-2xl border border-[#E2E8F0] w-44 p-4 flex flex-col gap-3"
              >
                {navLinks.map((item, index) => (
                  <Link
                    key={index}
                    to={item.path}
                    onClick={() => setToggle(false)}
                    className={`px-3 py-2 rounded-xl transition-all duration-300 ${
                      locationPath(item.path)
                        ? "bg-[#E0F2FE] text-[#0284C7]"
                        : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0284C7]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* LOGO */}
        <motion.img
          whileHover={{ rotate: 8, scale: 1.08 }}
          src={logo}
          alt="logo"
          className="w-14 h-16 object-contain cursor-pointer"
        />

        {/* LOGO TEXT */}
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
      </motion.div>

      {/* DESKTOP NAV */}
      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
        className="hidden md:flex items-center gap-10"
      >
        <ul className="flex gap-4">
          {navLinks.map((item, index) => (
            <motion.li key={index} whileHover={{ y: -2 }}>
              <Link
                to={item.path}
                className={`relative px-5 py-2 rounded-xl font-medium transition-all duration-300 overflow-hidden group ${
                  locationPath(item.path)
                    ? "bg-[#E0F2FE] text-[#0284C7]"
                    : "text-[#475569]"
                }`}
              >
                <span className="relative z-10">{item.label}</span>

                <span className="absolute inset-0 bg-[#F1F5F9] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></span>

                <span className="absolute bottom-0 left-4 h-[2px] w-0 bg-[#0284C7] group-hover:w-[70%] transition-all duration-300"></span>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* SIGNUP BUTTON */}
        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 18px 35px rgba(2,132,199,0.20)",
          }}
          whileTap={{ scale: 0.96 }}
          onClick={() => navigate("/signin")}
          className="relative overflow-hidden bg-[#0F172A] text-white px-7 py-3 rounded-xl border border-[#0F172A] group"
        >
          <span className="relative z-10 group-hover:text-[#0F172A] transition-all duration-300">
            Sign Up
          </span>

          <span className="absolute inset-0 bg-[#FACC15] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl"></span>
        </motion.button>
      </motion.div>

      {/* MOBILE SIGNUP */}
      <div className="md:hidden">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/signin")}
          className="bg-[#0F172A] text-white px-4 py-2 rounded-xl"
        >
          Sign Up
        </motion.button>
      </div>
    </nav>
  );
}
