import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { business, economy, plane3 } from "../assets/images";

const SeatSelect = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 bg-[#F8FAFC] flex flex-col lg:flex-row gap-10">

      {/* LEFT AIRCRAFT IMAGE */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-[420px] flex justify-center"
      >
        <motion.img
          src={plane3}
          alt="plane"
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
          }}
          className="w-full max-w-[420px] object-contain drop-shadow-2xl"
        />
      </motion.div>

      {/* RIGHT CONTENT */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 bg-white rounded-3xl shadow-xl border border-[#E2E8F0] overflow-hidden"
      >

        {/* TOP FLIGHT HEADER */}
        <div className="grid grid-cols-2 md:grid-cols-4 bg-[#0F172A]">

          {[
            {
              code: "SFO",
              sub: "California, US",
            },
            {
              code: "NRT",
              sub: "Tokyo, Japan",
            },
            {
              code: "Feb 25 | 7:00AM",
              sub: "Departing",
            },
            {
              code: "Mar 21 | 12:15PM",
              sub: "Arriving",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                backgroundColor: "#2563EB",
              }}
              className="p-5 border-b md:border-b-0 md:border-r border-[#1E293B]"
            >
              <h1 className="text-white font-bold text-lg">
                {item.code}
              </h1>

              <p className="text-[#CBD5E1] text-sm">
                {item.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CLASS CARDS */}
        <div className="grid md:grid-cols-2 gap-8 p-6">

          {/* ECONOMY */}
          <motion.div
            whileHover={{
              y: -8,
              boxShadow:
                "0px 20px 40px rgba(37,99,235,0.12)",
            }}
            className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]"
          >
            <img
              src={economy}
              alt="economy"
              className="w-full object-cover"
            />

            <div className="p-5">
              <h2 className="text-xl font-bold text-[#0F172A]">
                Economy
              </h2>

              <p className="text-[#64748B] mt-3 leading-7">
                Comfortable seating, meals, entertainment and standard baggage included.
              </p>

              <ul className="mt-5 space-y-3 text-[#2563EB] list-disc pl-5">
                <li>
                  <span className="text-[#475569]">
                    Built-in entertainment
                  </span>
                </li>
                <li>
                  <span className="text-[#475569]">
                    Complimentary snacks
                  </span>
                </li>
                <li>
                  <span className="text-[#475569]">
                    Carry-on included
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* BUSINESS */}
          <motion.div
            whileHover={{
              y: -8,
              boxShadow:
                "0px 20px 40px rgba(37,99,235,0.16)",
            }}
            className="rounded-2xl overflow-hidden border border-[#DBEAFE] bg-[#EFF6FF]"
          >
            <img
              src={business}
              alt="business"
              className="w-full object-cover"
            />

            <div className="p-5">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-[#0F172A]">
                  Business Class
                </h2>

                <span className="bg-[#2563EB] text-white px-3 py-1 rounded-full text-xs">
                  Selected
                </span>
              </div>

              <p className="text-[#64748B] mt-3 leading-7">
                Premium comfort, lounge access, extra baggage and priority boarding.
              </p>

              <ul className="mt-5 space-y-3 text-[#2563EB] list-disc pl-5">
                <li>
                  <span className="text-[#475569]">
                    Extended leg room
                  </span>
                </li>

                <li>
                  <span className="text-[#475569]">
                    Priority boarding
                  </span>
                </li>

                <li>
                  <span className="text-[#475569]">
                    Premium dining service
                  </span>
                </li>

                <li>
                  <span className="text-[#475569]">
                    2 checked bags included
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* FOOTER */}
        <div className="border-t border-[#E2E8F0] p-6 flex flex-col md:flex-row justify-between gap-5">

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="text-[#64748B] text-sm">
                Passenger
              </p>

              <h3 className="text-[#0F172A] font-semibold">
                Sofia Knowles
              </h3>
            </div>

            <div>
              <p className="text-[#64748B] text-sm">
                Seat Number
              </p>

              <h3 className="text-[#0F172A] font-semibold">
                9F
              </h3>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              className="px-5 py-3 border border-[#2563EB] text-[#2563EB] rounded-xl"
            >
              Save & Close
            </motion.button>

            <Link to="/payment">
              <motion.button
                whileHover={{
                  scale: 1.03,
                  boxShadow:
                    "0px 15px 25px rgba(37,99,235,0.18)",
                }}
                className="px-5 py-3 bg-[#2563EB] text-white rounded-xl"
              >
                Continue to Payment
              </motion.button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SeatSelect;