import { departure, arrival, calendar, person } from "../assets/icons";
import { motion, AnimatePresence } from "framer-motion";

import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import { format } from "date-fns";
import { useState } from "react";

const SelectDetails = () => {
  const [openDate, setOpenDate] = useState(false);

  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [openOptions, setOpenOptions] = useState(false);

  const [options, setOptions] = useState({
    adult: 1,
    minor: 0,
  });

  const handleOptions = (name, operation) => {
    setOptions((prev) => ({
      ...prev,
      [name]:
        operation === "i"
          ? prev[name] + 1
          : prev[name] > (name === "adult" ? 1 : 0)
          ? prev[name] - 1
          : prev[name],
    }));
  };

  return (
    <section className="w-full px-4 sm:px-6 lg:px-0">

      <motion.div
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="lg:w-[872px] w-full flex flex-col gap-10"
      >

        {/* SEARCH PANEL */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full flex flex-col lg:flex-row rounded-2xl overflow-visible bg-white/90 backdrop-blur-md shadow-2xl"
        >

          {/* FROM */}
          <motion.div
            whileHover={{ boxShadow: "0px 15px 30px rgba(96,93,236,0.12)" }}
            className="flex flex-1 items-center border border-[#CBD4E6] p-4"
          >
            <img src={departure} alt="departure" />
            <input
              type="text"
              placeholder="SFO"
              className="ml-3 outline-none text-[#7C8DB0] bg-transparent w-full"
            />
          </motion.div>

          {/* TO */}
          <motion.div
            whileHover={{ boxShadow: "0px 15px 30px rgba(96,93,236,0.12)" }}
            className="flex flex-1 items-center border border-[#CBD4E6] p-4"
          >
            <img src={arrival} alt="arrival" />
            <input
              type="text"
              placeholder="NRT"
              className="ml-3 outline-none text-[#7C8DB0] bg-transparent w-full"
            />
          </motion.div>

          {/* DATE */}
          <motion.div
            whileHover={{ boxShadow: "0px 15px 30px rgba(96,93,236,0.12)" }}
            className="flex flex-1 items-center border border-[#CBD4E6] p-4 relative"
          >
            <img src={calendar} alt="calendar" />

            <span
              className="ml-3 text-[#7C8DB0] cursor-pointer"
              onClick={() => setOpenDate(!openDate)}
            >
              {`${format(date[0].startDate, "dd/MM/yyyy")} - ${format(
                date[0].endDate,
                "dd/MM/yyyy"
              )}`}
            </span>

            <AnimatePresence>
              {openDate && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-16 left-0 z-50 scale-[0.85] sm:scale-100 origin-top-left"
                >
                  <DateRange
                    editableDateInputs
                    onChange={(item) => setDate([item.selection])}
                    moveRangeOnFirstSelection={false}
                    ranges={date}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* PASSENGERS */}
          <motion.div
            whileHover={{ boxShadow: "0px 15px 30px rgba(96,93,236,0.12)" }}
            className="flex flex-1 items-center border border-[#CBD4E6] p-4 relative"
          >
            <img src={person} alt="person" />

            <span
              className="ml-3 text-[#7C8DB0] cursor-pointer"
              onClick={() => setOpenOptions(!openOptions)}
            >
              {options.adult} Adult - {options.minor} Minor
            </span>

            <AnimatePresence>
              {openOptions && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-16 left-0 bg-white rounded-xl shadow-2xl p-4 z-50 w-60"
                >
                  {["adult", "minor"].map((type) => (
                    <div
                      key={type}
                      className="flex justify-between items-center py-2"
                    >
                      <span className="capitalize text-[#334155]">{type}</span>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleOptions(type, "d")}
                          className="w-8 h-8 rounded bg-[#605DEC] text-white"
                        >
                          -
                        </button>

                        <span>{options[type]}</span>

                        <button
                          onClick={() => handleOptions(type, "i")}
                          className="w-8 h-8 rounded bg-[#605DEC] text-white"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* SEARCH BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 18px 40px rgba(96,93,236,0.28)",
            }}
            whileTap={{ scale: 0.97 }}
            className="w-full lg:w-[140px] bg-[#605DEC] text-white font-semibold px-6 py-4"
          >
            Search
          </motion.button>
        </motion.div>

        {/* FILTERS */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          {[
            "Max price",
            "Stops",
            "Times",
            "Airlines",
            "Class",
            "More",
          ].map((item, i) => (
            <motion.select
              key={i}
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 10px 20px rgba(96,93,236,0.10)",
              }}
              className="border border-[#CBD4E6] bg-white text-[#334155] px-4 py-2 rounded-lg cursor-pointer shadow-sm"
            >
              <option>{item}</option>
            </motion.select>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SelectDetails;