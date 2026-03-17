import { motion } from "framer-motion";
import { kenya, seoul, shangai, sydney } from "../assets/images";

const packageData = [
  {
    id: 1,
    image: shangai,
    title: "The Bund",
    city: "Shanghai",
    price: "$580",
    days: "5 Days",
  },
  {
    id: 2,
    image: kenya,
    title: "Safari Adventure",
    city: "Kenya",
    price: "$760",
    days: "7 Days",
  },
  {
    id: 3,
    image: seoul,
    title: "City Lights",
    city: "Seoul",
    price: "$640",
    days: "4 Days",
  },
  {
    id: 4,
    image: sydney,
    title: "Harbour Escape",
    city: "Sydney",
    price: "$820",
    days: "6 Days",
  },
];

export default function Packages() {
  return (
    <section className="w-full px-6 md:px-12 lg:px-20 py-16 bg-white">
      
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-[#0F172A] leading-tight">
          Find your next adventure <br />
          with <span className="text-[#F97316]">flight deals</span>
        </h2>

        <p className="mt-4 text-gray-500 text-base md:text-lg max-w-xl">
          Discover amazing travel packages with best offers and smooth booking.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {packageData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{ y: -12 }}
            className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer"
          >
            <img
              src={item.image}
              alt={item.city}
              className="w-full h-64 object-cover"
            />

            <div className="p-5">
              <h3 className="text-xl font-bold text-[#0F172A]">{item.title}</h3>
              <p className="text-gray-500 mt-1">{item.city}</p>

              <div className="flex justify-between items-center mt-5">
                <span className="text-[#F97316] font-bold text-lg">
                  {item.price}
                </span>
                <span className="text-sm text-gray-400">{item.days}</span>
              </div>

              <button className="mt-5 w-full py-3 rounded-xl bg-[#0F172A] text-white hover:bg-[#1E293B] transition">
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}