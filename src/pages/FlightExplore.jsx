import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { FlightChoose, SelectDetails } from "../components";
import { FlightDealsCard, PlacesCard } from "../container";

import { right } from "../assets/icons";
import {
  bed,
  holes,
  kenya,
  seoul,
  shangai,
  wall,
} from "../assets/images";

const sectionVariant = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const childVariant = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

const FlightExplore = () => {
  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-8 flex flex-col gap-20 bg-[#F8FAFC]">

      {/* SEARCH SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
      >
        <motion.div variants={childVariant}>
          <SelectDetails />
        </motion.div>

        <motion.div variants={childVariant} className="mt-16">
          <FlightChoose />
        </motion.div>
      </motion.section>

      {/* JAPAN STAYS */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
        className="flex flex-col gap-8"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Find <span className="text-[#0EA5A4]">places to stay</span> in Japan
          </h2>

          <Link
            to="/hotels"
            className="flex items-center gap-2 text-[#2563EB] font-medium hover:gap-3 transition-all"
          >
            <span>View all</span>
            <img src={right} alt="arrow" className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <motion.div variants={childVariant}>
            <PlacesCard
              image={bed}
              title="Luxury stay at"
              name="Hotel Kaneyamaen"
              desc="Traditional Japanese ryokan with private onsen bath and premium kaiseki dining near Mount Fuji."
            />
          </motion.div>

          <motion.div variants={childVariant}>
            <PlacesCard
              image={wall}
              title="Modern comfort at"
              name="HOTEL THE FLAG"
              desc="Perfect Osaka location with direct access to shopping streets and authentic food culture."
            />
          </motion.div>

          <motion.div variants={childVariant}>
            <PlacesCard
              image={holes}
              title="Capsule experience at"
              name="9 Hours Shinjuku"
              desc="Minimal modern capsule hotel steps away from Tokyo transport connections."
            />
          </motion.div>
        </div>
      </motion.section>

      {/* PEOPLE ALSO SEARCHED */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariant}
        className="flex flex-col gap-8"
      >
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            People in <span className="text-[#2563EB]">San Francisco</span> also searched for
          </h2>

          <Link
            to="/packages"
            className="flex items-center gap-2 text-[#2563EB] font-medium hover:gap-3 transition-all"
          >
            <span>View all</span>
            <img src={right} alt="arrow" className="w-5 h-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <motion.div variants={childVariant}>
            <FlightDealsCard
              image={shangai}
              title="Shanghai,"
              name="China"
              price="$598"
              des="China’s global financial city with stunning skyline and luxury travel options."
            />
          </motion.div>

          <motion.div variants={childVariant}>
            <FlightDealsCard
              image={kenya}
              title="Nairobi,"
              name="Kenya"
              price="$1,248"
              des="Gateway to safari adventures and premium wildlife travel experiences."
            />
          </motion.div>

          <motion.div variants={childVariant}>
            <FlightDealsCard
              image={seoul}
              title="Seoul,"
              name="South Korea"
              price="$589"
              des="Modern city blending technology, food culture, and premium urban travel."
            />
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
};

export default FlightExplore;