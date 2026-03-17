import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "../assets/icons";
import { Anthony, Yifei, kaori } from "../assets/images";

const Testimonials = () => {
  const testimonials = [
    {
      image: Yifei,
      name: "Yifei Chen",
      location: "Seoul, South Korea | April 2019",
      text: "Booking international flights became effortless with Flight Booking. During my long travel year, every connection, seat update, and cancellation support was handled quickly and professionally.",
    },
    {
      image: kaori,
      name: "Kaori Yamaguchi",
      location: "Honolulu, Hawaii | February 2017",
      text: "Our family vacation planning became smoother than ever. Flight Booking offered excellent timing options, clear pricing, and a much better booking experience than many larger travel sites.",
    },
    {
      image: Anthony,
      name: "Anthony Lewis",
      location: "Berlin, Germany | April 2019",
      text: "For my Europe route, I found better filters, cleaner comparisons, and faster booking confirmations. The entire process felt premium and reliable from search to boarding.",
    },
  ];

  return (
    <section className="px-4 sm:px-8 lg:px-16 py-20 bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#FFFFFF] overflow-hidden">

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <h1 className="text-[#0F172A] font-bold text-2xl sm:text-3xl md:text-4xl">
          What <span className="text-[#2563EB]">Flight Booking</span> users are saying
        </h1>

        <p className="mt-4 text-[#475569] max-w-2xl mx-auto text-sm sm:text-base leading-7">
          Thousands of travelers trust our booking experience for comfort,
          reliability, and smooth international journeys.
        </p>
      </motion.div>

      {/* TESTIMONIAL CARDS */}
      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">

        {testimonials.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{
              delay: index * 0.25,
              duration: 0.9,
            }}
            viewport={{ once: true }}
            whileHover={{
              y: -12,
              scale: 1.02,
              boxShadow: "0px 22px 40px rgba(37,99,235,0.16)",
            }}
            animate={{
              y: [0, -6, 0],
            }}
            className="bg-white rounded-3xl shadow-xl p-6 border border-[#E2E8F0]"
          >
            {/* PROFILE */}
            <div className="flex items-start gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-full object-cover"
              />

              <div>
                <h3 className="text-[#0F172A] font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-[#64748B] text-sm">
                  {item.location}
                </p>

                {/* STARS */}
                <div className="flex mt-2 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <img key={i} src={Star} alt="star" className="w-4 h-4" />
                  ))}
                </div>
              </div>
            </div>

            {/* REVIEW */}
            <p className="mt-5 text-[#334155] leading-7 text-sm sm:text-base">
              {item.text}{" "}
              <span className="text-[#2563EB] cursor-pointer font-medium">
                read more...
              </span>
            </p>
          </motion.div>
        ))}
      </div>

      {/* EXTRA INFO */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        viewport={{ once: true }}
        className="mt-16 bg-white rounded-3xl shadow-xl p-6 sm:p-8 border border-[#E2E8F0]"
      >
        <h3 className="text-[#0F172A] text-xl sm:text-2xl font-bold">
          Trusted by global travelers every day
        </h3>

        <p className="mt-4 text-[#475569] leading-8 text-sm sm:text-base">
          Our flight platform helps travelers compare routes, manage schedules,
          and access reliable airline options across hundreds of destinations.
        </p>
      </motion.div>

      {/* BUTTON */}
      <Link to="/hotels" className="flex justify-center mt-12">
        <motion.button
          whileHover={{
            scale: 1.05,
            boxShadow: "0px 20px 35px rgba(37,99,235,0.18)",
          }}
          whileTap={{ scale: 0.96 }}
          className="bg-[#2563EB] text-white px-8 py-3 rounded-xl font-semibold"
        >
          Explore More Stays
        </motion.button>
      </Link>
    </section>
  );
};

export default Testimonials;