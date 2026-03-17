import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MdOutlineClose } from "react-icons/md";
import { FlightCard } from "../container";
import { hawaiian } from "../assets/logo";
import { creditCard } from "../assets/icons";
import { map1 } from "../assets/images";
import { ConfirmShop } from "../components";

const Confirm = () => {
  const [close, setClose] = useState(true);

  return (
    <div className="px-4 sm:px-8 lg:px-12 py-10 w-full flex flex-col lg:flex-row gap-10">

      {/* LEFT SECTION */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex flex-col gap-12"
      >

        {/* SUCCESS ALERT */}
        <AnimatePresence>
          {close && (
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full bg-[#ECFDF5] border border-[#10B981] rounded-2xl px-4 py-4 flex justify-between items-center shadow-sm"
            >
              <p className="text-[#047857] text-sm sm:text-base font-medium">
                Your flight has been booked successfully! Confirmation:
                <span className="font-semibold"> #381029404387</span>
              </p>

              <MdOutlineClose
                className="text-[#334155] cursor-pointer text-xl"
                onClick={() => setClose(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A]">
            Bon voyage, Sophia ✈️
          </h1>

          <p className="text-[#2563EB] mt-2 font-medium">
            Confirmation number: #381029404387
          </p>

          <p className="text-[#64748B] mt-4 leading-8 max-w-3xl">
            Thank you for booking with Flight Booking. Your trip to Tokyo is
            confirmed and details are ready below.
          </p>
        </div>

        {/* FLIGHT SUMMARY */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0F172A] mb-6">
            Flight Summary
          </h2>

          <div className="space-y-8">

            <div>
              <p className="text-[#2563EB] font-medium mb-3">
                Departing February 25th, 2023
              </p>

              <motion.div
                whileHover={{
                  y: -3,
                  boxShadow: "0px 15px 25px rgba(37,99,235,0.10)",
                }}
                className="border border-[#E2E8F0] rounded-2xl bg-white shadow-sm"
              >
                <FlightCard
                  img={hawaiian}
                  duration="16h 45m"
                  name="Hawaiian Airlines"
                  time="7:00AM - 4:15PM"
                  stop="1 stop"
                  hnl="2h 45m in HNL"
                  price="$624"
                  trip="round trip"
                />
              </motion.div>

              <p className="text-[#64748B] mt-2 text-sm">
                Seat 9F (economy, window), 1 checked bag
              </p>
            </div>

            <div>
              <p className="text-[#2563EB] font-medium mb-3">
                Arriving March 21st, 2023
              </p>

              <motion.div
                whileHover={{
                  y: -3,
                  boxShadow: "0px 15px 25px rgba(37,99,235,0.10)",
                }}
                className="border border-[#E2E8F0] rounded-2xl bg-white shadow-sm"
              >
                <FlightCard
                  img={hawaiian}
                  duration="16h 45m"
                  name="Hawaiian Airlines"
                  time="7:00AM - 4:15PM"
                  stop="1 stop"
                  hnl="2h 45m in HNL"
                  price="$624"
                  trip="round trip"
                />
              </motion.div>

              <p className="text-[#64748B] mt-2 text-sm">
                Seat 4F (business, window), 1 checked bag
              </p>
            </div>
          </div>
        </section>

        {/* PRICE BREAKDOWN */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A] mb-5">
            Price Breakdown
          </h2>

          {[
            ["Departing Flight", "$251.50"],
            ["Arriving Flight", "$251.50"],
            ["Baggage Fees", "$0"],
            ["Seat Upgrade", "$199"],
            ["Subtotal", "$702"],
            ["Taxes", "$66"],
          ].map(([label, value], i) => (
            <div key={i} className="flex justify-between py-2 text-[#334155]">
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}

          <div className="border-t mt-4 pt-4 flex justify-between font-bold text-lg">
            <span>Amount Paid</span>
            <span className="text-[#2563EB]">$768</span>
          </div>
        </section>

        {/* PAYMENT */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0F172A] mb-4">
            Payment Method
          </h2>

          <motion.img
            whileHover={{ scale: 1.02 }}
            src={creditCard}
            alt="credit card"
            className="w-full max-w-[340px] rounded-2xl"
          />
        </section>

        {/* EMAIL */}
        <section className="bg-[#F8FAFC] rounded-3xl p-6 border border-[#E2E8F0]">
          <h2 className="text-2xl font-semibold text-[#0F172A] mb-4">
            Share Travel Itinerary
          </h2>

          <p className="text-[#64748B] mb-4">
            Send trip details directly to your travel companions.
          </p>

          <div className="space-y-3">
            {[1, 2, 3].map((_, i) => (
              <input
                key={i}
                placeholder="Email address"
                className="w-full max-w-[420px] border border-[#CBD5E1] rounded-xl px-4 py-3 outline-none focus:border-[#2563EB]"
              />
            ))}
          </div>

          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 15px 25px rgba(37,99,235,0.15)",
            }}
            className="mt-5 bg-[#2563EB] text-white px-6 py-3 rounded-xl"
          >
            Email itinerary
          </motion.button>
        </section>

        {/* MAP */}
        <section>
          <h2 className="text-2xl font-semibold text-[#0F172A] mb-4">
            Flight Route
          </h2>

          <motion.img
            whileHover={{ scale: 1.01 }}
            src={map1}
            alt="route"
            className="w-full rounded-3xl shadow-lg"
          />
        </section>
      </motion.div>

      {/* RIGHT SECTION */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-[400px]"
      >
        <ConfirmShop />
      </motion.div>
    </div>
  );
};

export default Confirm;