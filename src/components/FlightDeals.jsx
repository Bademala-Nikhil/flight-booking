import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { right } from "../assets/icons";
import {
  msunrise,
  shangai,
  sunrise,
  sydney,
  temple,
} from "../assets/images";
import FlightDealsCard from "../container/FlightDealsCard";

const flightDealsData = [
  {
    image: shangai,
    title: "The Bund,",
    name: "Shanghai",
    price: "$598",
    des: "China’s most international city full of skyline views.",
  },
  {
    image: sydney,
    title: "Sydney Opera House,",
    name: "Sydney",
    price: "$981",
    des: "Take a stroll along the world-famous harbor.",
  },
  {
    image: temple,
    title: "Kōdaiji Temple,",
    name: "Kyoto",
    price: "$633",
    des: "Step back in time in Kyoto’s historic district.",
  },
  {
    image: shangai,
    title: "Marina Bay,",
    name: "Singapore",
    price: "$712",
    des: "Luxury skyline and futuristic waterfront experience.",
  },
  {
    image: sydney,
    title: "Burj Khalifa,",
    name: "Dubai",
    price: "$884",
    des: "Sky-high luxury in the heart of UAE.",
  },
];

export default function FlightDeals() {
  const navigate = useNavigate();

  const handleSeeAllClick = (e) => {
    e.preventDefault();
    window.scrollTo(0, 0);
    navigate("/packages");
  };

  return (
    <section className="w-full px-4 sm:px-8 lg:px-16 py-16 bg-[#F8FAFC] overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, x: -80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7 }}
        className="flex items-center justify-between mb-10"
      >
        <p className="text-[#6E7491] font-bold text-2xl md:text-4xl leading-tight">
          Find your next adventure <br className="block sm:hidden" />
          with these <span className="text-[#605DEC]">flight deals</span>
        </p>

        <motion.div
          whileHover={{ x: 6 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={handleSeeAllClick}
        >
          <p className="text-[#A1B0CC] text-base md:text-lg">View All</p>
          <img src={right} alt="arrow" className="w-5 h-5 md:w-6 md:h-6" />
        </motion.div>
      </motion.div>

      {/* DEALS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {flightDealsData.map((deal, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{
              y: -10,
              boxShadow: "0px 20px 40px rgba(96,93,236,0.18)",
            }}
            className="rounded-2xl"
          >
            <FlightDealsCard
              image={deal.image}
              title={deal.title}
              name={deal.name}
              price={deal.price}
              des={deal.des}
            />
          </motion.div>
        ))}

      </div>

      {/* FEATURED DESTINATION */}
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        whileHover={{
          scale: 1.01,
          boxShadow: "0px 25px 50px rgba(0,0,0,0.12)",
        }}
        className="mt-16 bg-white rounded-2xl overflow-hidden shadow-lg"
      >
        <div>
          <img
            src={sunrise}
            alt="Kenya"
            className="w-full hidden md:block h-[420px] object-cover"
          />
          <img
            src={msunrise}
            alt="Kenya mobile"
            className="w-full block md:hidden h-[280px] object-cover"
          />
        </div>

        <div className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <h2 className="text-[#6E7491] text-xl md:text-2xl font-bold">
              Tsavo East National Park,{" "}
              <span className="text-[#605DEC]">Kenya</span>
            </h2>

            <span className="text-[#605DEC] text-xl font-bold">$1,248</span>
          </div>

          <p className="text-[#7C8DB0] mt-4 text-sm md:text-base leading-7">
            Explore one of Kenya’s oldest wildlife reserves, home to elephants,
            lions, and endless savannah landscapes. A perfect escape for nature
            lovers and adventure seekers.
          </p>
        </div>
      </motion.div>
    </section>
  );
}