import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { right } from "../assets/icons";
import PlacesCard from "../container/PlacesCard";
import { maldivs, mongolia, morocco } from "../assets/images";

const Places = () => {
  const navigate = useNavigate();

  const handleSeeAllClick = (e) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    navigate("/hotels");
  };

  const cardVariants = {
    hidden: { opacity: 0, x: -100 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.3,
        duration: 0.9,
      },
    }),
  };

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-20 bg-gradient-to-br from-[#F8FAFC] via-[#EEF7F6] to-[#FFFFFF] overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
      >
        <div>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#1E293B] font-bold text-2xl sm:text-3xl md:text-4xl leading-snug"
          >
            Explore unique{" "}
            <span className="text-[#0EA5A4]">places to stay</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-[#475569] text-sm sm:text-base max-w-2xl leading-7"
          >
            Stay in extraordinary destinations where architecture, nature,
            and comfort blend beautifully into unforgettable journeys.
          </motion.p>
        </div>

        <motion.div
          whileHover={{ x: 6 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleSeeAllClick}
        >
          <p className="text-[#0EA5A4] text-base md:text-lg font-semibold">
            View All
          </p>
          <img src={right} alt="arrow" className="w-5 h-5 md:w-6 md:h-6" />
        </motion.div>
      </motion.div>

      {/* CARDS */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        <motion.div
          custom={0}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{
            y: -12,
            scale: 1.02,
            boxShadow: "0px 22px 40px rgba(14,165,164,0.18)",
          }}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            y: {
              duration: 3,
              repeat: Infinity,
            },
          }}
          className="rounded-2xl overflow-hidden"
        >
          <PlacesCard
            image={maldivs}
            title="Stay among the atolls in"
            name="Maldives"
            desc="From coral lagoons to luxury villas, Maldives offers unmatched serenity and crystal-clear ocean living."
          />
        </motion.div>

        <motion.div
          custom={1}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{
            y: -12,
            scale: 1.02,
            boxShadow: "0px 22px 40px rgba(14,165,164,0.18)",
          }}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            y: {
              duration: 3.5,
              repeat: Infinity,
            },
          }}
          className="rounded-2xl overflow-hidden"
        >
          <PlacesCard
            image={morocco}
            title="Experience the Ourika Valley in"
            name="Morocco"
            desc="A fusion of culture, mountain valleys and handcrafted architecture in vibrant North Africa."
          />
        </motion.div>

        <motion.div
          custom={2}
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          whileHover={{
            y: -12,
            scale: 1.02,
            boxShadow: "0px 22px 40px rgba(14,165,164,0.18)",
          }}
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            y: {
              duration: 4,
              repeat: Infinity,
            },
          }}
          className="rounded-2xl overflow-hidden"
        >
          <PlacesCard
            image={mongolia}
            title="Live traditionally in"
            name="Mongolia"
            desc="Sleep under endless skies inside authentic yurts and experience nomadic heritage."
          />
        </motion.div>
      </div>

      {/* EXTRA PREMIUM BLOCK */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4, duration: 1 }}
        viewport={{ once: true }}
        className="mt-16 bg-white rounded-3xl shadow-2xl p-6 sm:p-10 border border-[#E2E8F0]"
      >
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-[#0F172A] text-2xl sm:text-3xl font-bold"
        >
          Premium stays designed for unforgettable memories
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-4 text-[#475569] leading-8 text-sm sm:text-base"
        >
          From island escapes to desert retreats and mountain heritage homes,
          every destination offers comfort, local authenticity, and elevated
          travel experiences for modern explorers.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Places;