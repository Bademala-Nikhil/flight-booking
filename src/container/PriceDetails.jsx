import { motion } from "framer-motion";
import { hawaiian } from "../assets/logo";

const flightData = [
  {
    airline: "Hawaiian Airlines",
    code: "FIG4312",
    duration: "16h 45m (+1d)",
    time: "7:00 AM - 4:15 PM",
    stop: "2h 45m in HNL",
  },
  {
    airline: "Hawaiian Airlines",
    code: "FIG4313",
    duration: "16h 45m (+1d)",
    time: "7:00 AM - 4:15 PM",
    stop: "2h 45m in HNL",
  },
];

const PriceDetails = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full lg:max-w-[430px] flex flex-col gap-6"
    >

      {/* FLIGHT DETAILS CARD */}
      <motion.div
        whileHover={{
          y: -5,
          boxShadow: "0px 20px 35px rgba(37,99,235,0.12)",
        }}
        className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xl overflow-hidden"
      >
        {flightData.map((flight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className={`flex justify-between gap-4 p-5 ${
              index !== flightData.length - 1
                ? "border-b border-[#E2E8F0]"
                : ""
            }`}
          >
            {/* LEFT */}
            <div className="flex gap-3">
              <img
                src={hawaiian}
                alt="hawaiian"
                className="w-10 h-10 object-contain"
              />

              <div>
                <h1 className="text-[#0F172A] font-semibold text-sm sm:text-base">
                  {flight.airline}
                </h1>

                <p className="text-[#64748B] text-sm">
                  {flight.code}
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="text-right">
              <p className="text-[#0F172A] font-medium text-sm sm:text-base">
                {flight.duration}
              </p>

              <p className="text-[#334155] text-sm">
                {flight.time}
              </p>

              <p className="text-[#2563EB] text-sm">
                {flight.stop}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* PRICE SUMMARY */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: "0px 18px 30px rgba(14,165,233,0.10)",
        }}
        className="bg-gradient-to-br from-[#F8FAFC] to-[#EFF6FF] rounded-3xl border border-[#E2E8F0] shadow-lg p-6"
      >
        <div className="flex justify-between py-2 text-[#334155]">
          <p>Subtotal</p>
          <p className="font-medium">$503</p>
        </div>

        <div className="flex justify-between py-2 text-[#334155]">
          <p>Taxes & Fees</p>
          <p className="font-medium">$121</p>
        </div>

        <div className="border-t border-[#CBD5E1] my-3" />

        <div className="flex justify-between py-2">
          <p className="text-[#0F172A] font-semibold text-lg">Total</p>
          <p className="text-[#2563EB] font-bold text-xl">$624</p>
        </div>

        <p className="text-[#64748B] text-sm mt-2">
          Includes airport charges and airline service fees.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PriceDetails;