import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { map } from "../assets/images";
import {
  delta,
  france,
  hawaiian,
  japan,
  quantas,
  united,
} from "../assets/logo";
import { FlightCard, PriceDetails, PriceGraph } from "../container";
import { Link } from "react-router-dom";

const flights = [
  {
    img: hawaiian,
    duration: "16h 45m",
    name: "Hawaiian Airlines",
    time: "7:00AM - 4:15PM",
    stop: "1 stop",
    hnl: "2h 45m in HNL",
    price: "$624",
  },
  {
    img: japan,
    duration: "18h 22m",
    name: "Japan Airlines",
    time: "7:35AM - 12:15PM",
    stop: "1 stop",
    hnl: "50m in HKG",
    price: "$663",
  },
  {
    img: delta,
    duration: "18h 52m",
    name: "Delta Airlines",
    time: "9:47 AM - 4:15 PM",
    stop: "1 stop",
    hnl: "4h 05m in ICN",
    price: "$756",
  },
  {
    img: quantas,
    duration: "15h 45m",
    name: "Qantas Airlines",
    time: "10:55 AM - 8:15 PM",
    stop: "Nonstop",
    price: "$839",
  },
  {
    img: united,
    duration: "16h 05m",
    name: "United Airlines",
    time: "11:15 AM - 7:45 PM",
    stop: "Nonstop",
    price: "$837",
  },
  {
    img: france,
    duration: "18h 30m",
    name: "France Airlines",
    time: "10:15 AM - 8:45 PM",
    stop: "Nonstop",
    price: "$964",
  },
];

export default function FlightChoose() {
  const [priceShown, setPriceShow] = useState(true);

  return (
    <section className="w-full px-4 sm:px-8 lg:px-12 py-10 bg-[#F8FAFC] overflow-hidden">
      <div className="flex flex-col xl:flex-row gap-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full xl:w-[65%]"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#6E7491] mb-6">
            Choose a <span className="text-[#605DEC]">departing</span> /{" "}
            <span className="text-[#605DEC]">returning</span> flight
          </h2>

          <div className="rounded-2xl border border-[#E9E8FC] bg-white overflow-hidden shadow-sm">

            {flights.map((flight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -70 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{
                  x: 10,
                  scale: 1.01,
                  boxShadow: "0px 15px 35px rgba(96,93,236,0.15)",
                }}
                className="cursor-pointer border-b border-[#E9E8FC] last:border-none hover:bg-[#F6F6FE] transition-all duration-300"
                onClick={() => setPriceShow(false)}
              >
                <FlightCard
                  img={flight.img}
                  duration={flight.duration}
                  name={flight.name}
                  time={flight.time}
                  stop={flight.stop}
                  hnl={flight.hnl}
                  price={flight.price}
                  trip="round trip"
                />
              </motion.div>
            ))}
          </div>

          {/* MAP */}
          <motion.div
            initial={{ opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-10 rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src={map}
              alt="flight map"
              className="w-full h-auto object-cover hover:scale-105 transition duration-700"
            />
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <div className="w-full xl:w-[35%]">
          <AnimatePresence mode="wait">

            {priceShown ? (
              <motion.div
                key="graph"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 80 }}
                transition={{ duration: 0.6 }}
              >
                <PriceGraph />
              </motion.div>
            ) : (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 80 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-8"
              >
                <PriceDetails />

                <Link to="/passenger-info">
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 12px 30px rgba(96,93,236,0.3)",
                    }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-3 rounded-xl border-2 border-[#605DEC] text-[#605DEC] hover:bg-[#605DEC] hover:text-white transition-all duration-300 font-medium"
                  >
                    Save & Continue
                  </motion.button>
                </Link>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}