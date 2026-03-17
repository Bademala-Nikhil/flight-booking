import { motion } from "framer-motion";
import { Pricehistory } from "../assets/images";

const gridData = [
  ["3/7", "232", "248", "260", "279", "295"],
  ["3/8", "238", "242", "255", "270", "288"],
  ["3/9", "240", "252", "265", "281", "299"],
  ["3/10", "245", "258", "270", "286", "305"],
  ["3/11", "250", "262", "275", "292", "310"],
];

const PriceGraph = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 80 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="w-full flex flex-col gap-8"
    >

      {/* PRICE GRID */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: "0px 18px 30px rgba(37,99,235,0.10)",
        }}
        className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-5"
      >
        <h1 className="text-[#0F172A] font-semibold text-lg mb-5">
          Price Grid <span className="text-[#2563EB]">(Flexible Dates)</span>
        </h1>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-center border-collapse">
            <thead>
              <tr>
                <th className="p-3 text-[#64748B] border-b border-[#E2E8F0]"></th>
                <th className="p-3 text-[#2563EB] border-b border-[#E2E8F0]">232</th>
                <th className="p-3 text-[#2563EB] border-b border-[#E2E8F0]">248</th>
                <th className="p-3 text-[#2563EB] border-b border-[#E2E8F0]">260</th>
                <th className="p-3 text-[#2563EB] border-b border-[#E2E8F0]">279</th>
                <th className="p-3 text-[#2563EB] border-b border-[#E2E8F0]">295</th>
              </tr>
            </thead>

            <tbody>
              {gridData.map((row, index) => (
                <tr key={index}>
                  {row.map((item, i) => (
                    <td
                      key={i}
                      className={`p-3 border-b border-[#E2E8F0] ${
                        i === 0
                          ? "text-[#0F172A] font-medium"
                          : "text-[#64748B]"
                      }`}
                    >
                      {item}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* PRICE HISTORY */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: "0px 18px 30px rgba(14,165,233,0.10)",
        }}
        className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xl p-5"
      >
        <h1 className="text-[#0F172A] font-semibold text-lg mb-5">
          Price History
        </h1>

        <img
          src={Pricehistory}
          alt="Price history"
          className="w-full rounded-2xl object-cover"
        />
      </motion.div>

      {/* PRICE RATING */}
      <motion.div
        whileHover={{
          y: -4,
          boxShadow: "0px 18px 30px rgba(16,185,129,0.10)",
        }}
        className="bg-gradient-to-br from-[#F0FDF4] to-[#ECFEFF] rounded-3xl border border-[#D1FAE5] shadow-xl p-5"
      >
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <h1 className="text-[#0F172A] font-semibold text-lg">
            Price Rating
          </h1>

          <span className="bg-[#10B981] text-white px-3 py-1 rounded-full text-sm font-medium">
            Buy Soon
          </span>
        </div>

        <p className="text-[#334155] leading-7 mb-3">
          We recommend booking soon. The average cost of this flight is
          <span className="font-semibold text-[#2563EB]"> $750 </span>
          and may rise by
          <span className="font-semibold text-[#10B981]"> 18% </span>
          within two weeks.
        </p>

        <p className="text-[#64748B] leading-7">
          Flight Booking analyzes thousands of live airline trends so you can
          secure the best fare before prices increase.
        </p>
      </motion.div>
    </motion.div>
  );
};

export default PriceGraph;