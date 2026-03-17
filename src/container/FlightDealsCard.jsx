import { motion } from "framer-motion";

/* eslint-disable react/prop-types */

const FlightDealsCard = ({ image, title, name, price, des }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: "0px 22px 40px rgba(37,99,235,0.15)",
      }}
      className="w-full sm:max-w-[410px] rounded-3xl overflow-hidden bg-white border border-[#E2E8F0] shadow-xl transition-all duration-300"
    >

      {/* IMAGE */}
      <div className="relative overflow-hidden h-[260px] sm:h-[320px] md:h-[360px]">
        <motion.img
          src={image}
          alt={name}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.5 }}
          className="w-full h-full object-cover"
        />

        {/* IMAGE OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="p-5 flex flex-col gap-3">

        {/* TOP ROW */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-[#0F172A] text-base sm:text-lg font-semibold leading-snug">
            {title}{" "}
            <span className="text-[#2563EB] font-bold">{name}</span>
          </h1>

          <p className="text-[#2563EB] text-lg font-bold">
            {price}
          </p>
        </div>

        {/* DESCRIPTION */}
        <p className="text-[#64748B] text-sm sm:text-base leading-7">
          {des}
        </p>

        {/* EXTRA INFO */}
        <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
          <span className="text-[#0EA5E9] text-sm font-medium">
            Limited offer
          </span>

          <span className="text-[#94A3B8] text-sm">
            Round trip available
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default FlightDealsCard;