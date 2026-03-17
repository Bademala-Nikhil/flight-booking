import { motion } from "framer-motion";

/* eslint-disable react/prop-types */

const FlightCard = ({
  img,
  duration,
  name,
  time,
  stop,
  trip,
  price,
  hnl,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      whileHover={{
        y: -6,
        scale: 1.01,
        boxShadow: "0px 18px 35px rgba(37,99,235,0.12)",
      }}
      className="w-full bg-white rounded-2xl border border-[#E2E8F0] p-4 sm:p-5 transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

        {/* AIRLINE INFO */}
        <div className="flex items-center gap-3 min-w-[180px]">
          <motion.img
            whileHover={{ scale: 1.1 }}
            src={img}
            alt={name}
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-lg"
          />

          <div>
            <h2 className="text-[#0F172A] font-semibold text-sm sm:text-base">
              {duration}
            </h2>

            <p className="text-[#64748B] text-xs sm:text-sm">
              {name}
            </p>
          </div>
        </div>

        {/* TIME */}
        <div className="flex flex-col sm:items-center">
          <p className="text-[#1E293B] font-medium text-sm sm:text-base">
            {time}
          </p>

          <p className="text-[#94A3B8] text-xs mt-1">
            Departure → Arrival
          </p>
        </div>

        {/* STOP DETAILS */}
        <div className="flex flex-col sm:items-center">
          <p className="text-[#1E293B] font-medium text-sm sm:text-base">
            {stop}
          </p>

          <p className="text-[#64748B] text-xs sm:text-sm">
            {hnl}
          </p>
        </div>

        {/* PRICE */}
        <div className="flex flex-col sm:items-end">
          <p className="text-[#2563EB] font-bold text-base sm:text-lg">
            {price}
          </p>

          <p className="text-[#64748B] text-xs sm:text-sm">
            {trip}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default FlightCard;