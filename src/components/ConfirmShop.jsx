import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bessho,
  HotelFlag,
  Ryoka,
  fiveHole,
  kimono,
  teamLab,
} from "../assets/images";

const hotelData = [
  {
    image: Ryoka,
    title: "Ryokan Japan",
    price: "$439",
    desc: "Traditional Japanese stay with peaceful garden views and tatami rooms.",
  },
  {
    image: HotelFlag,
    title: "HOTEL THE FLAG Osaka",
    price: "$139",
    desc: "Modern city hotel located in Osaka’s vibrant center.",
  },
  {
    image: Bessho,
    title: "Bessho SASA",
    price: "$529",
    desc: "Luxury ryokan featuring private onsen and mountain scenery.",
  },
  {
    image: fiveHole,
    title: "9 Hours Shinjuku",
    price: "$59",
    desc: "Smart capsule hotel ideal for quick city stays.",
  },
];

const experienceData = [
  {
    image: kimono,
    title: "Nihon Kimono",
    price: "$89",
    desc: "Experience Japan’s heritage by wearing authentic kimono attire.",
  },
  {
    image: teamLab,
    title: "teamLab Borderless",
    price: "$39",
    desc: "Immersive digital art museum blending light and sound.",
  },
];

export default function ConfirmShop() {
  return (
    <section className="w-full px-4 sm:px-8 md:px-12 lg:px-20 py-16 bg-[#F8FAFC]">

      {/* HOTELS SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#6E7491]">
          Shop <span className="text-[#605DEC]">hotels</span>
        </h2>

        <p className="text-[#7C8DB0] mt-3 max-w-2xl text-base md:text-lg">
          Discover carefully selected stays across Japan with exclusive rates,
          premium comfort, and unforgettable local hospitality.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {hotelData.map((hotel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={hotel.image}
                alt={hotel.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-[#6E7491] font-semibold text-lg">
                    {hotel.title}
                  </h3>
                  <span className="text-[#605DEC] font-bold">{hotel.price}</span>
                </div>

                <p className="text-[#7C8DB0] text-sm mt-3">{hotel.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/packages">
            <button className="px-6 py-3 border border-[#605DEC] text-[#605DEC] rounded-xl hover:bg-[#605DEC] hover:text-white transition-all duration-300">
              Shop all hotels
            </button>
          </Link>
        </div>
      </motion.div>

      {/* EXPERIENCES SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#6E7491]">
          Find unique <span className="text-[#605DEC]">experiences</span>
        </h2>

        <p className="text-[#7C8DB0] mt-3 max-w-2xl text-base md:text-lg">
          Book cultural experiences crafted to make your journey unforgettable —
          from local traditions to futuristic art spaces.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {experienceData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-[#6E7491] font-semibold text-lg">
                    {item.title}
                  </h3>
                  <span className="text-[#605DEC] font-bold">{item.price}</span>
                </div>

                <p className="text-[#7C8DB0] text-sm mt-3">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Link to="/packages">
            <button className="px-6 py-3 border border-[#605DEC] text-[#605DEC] rounded-xl hover:bg-[#605DEC] hover:text-white transition-all duration-300">
              View all experiences
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
}