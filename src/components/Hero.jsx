import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { departure, arrival, calendar, person } from "../assets/icons";
import { cloudgif, flight } from "../assets/images";

import { DateRange } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

import { format } from "date-fns";
import { Link } from "react-router-dom";
import { suggestions } from "../data/constant";

const AutoSuggest = () => {
  const [input, setInput] = useState("");
  const [matchingSuggestions, setMatchingSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleInputChange = (event) => {
    const inputValue = event.target.value.toLowerCase();
    setInput(inputValue);

    const filteredSuggestions = suggestions.filter((suggestion) =>
      suggestion.toLowerCase().startsWith(inputValue)
    );

    setMatchingSuggestions(filteredSuggestions);
  };

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion);
    setIsOpen(false);
  };

  return {
    input,
    matchingSuggestions,
    isOpen,
    setIsOpen,
    handleInputChange,
    handleSuggestionClick,
  };
};

export default function Hero() {
  const [openDate, setOpenDate] = useState(false);
  const [openOptions, setOpenOptions] = useState(false);

  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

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

  const departureSuggest = AutoSuggest();
  const arrivalSuggest = AutoSuggest();

  return (
        <header className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden -mt-[88px] pt-[88px]">

      {/* CLOUD BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <img
          src={cloudgif}
          alt="cloud background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* AIRPLANE */}
      <motion.img
        src={flight}
        alt="flight"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute top-0 right-0 w-[68%] sm:w-[62%] md:w-[58%] max-w-[950px] z-10 object-contain pointer-events-none mix-blend-multiply"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/15 z-10" />

      {/* MAIN CONTENT */}
      <div className="relative z-20 px-4 sm:px-8 lg:px-16 pt-0 pb-16">

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mt-[10px] sm:mt-[20px] md:mt-[30px]"
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="font-extrabold text-4xl sm:text-6xl md:text-8xl leading-tight text-white drop-shadow-2xl"
          >
            It's more than <br /> just a trip
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-0 text-black/95 text-base md:text-lg max-w-2xl mx-auto font-medium drop-shadow-lg"
          >
            Search flights worldwide with comfort, flexibility and unforgettable journeys.
          </motion.p>
        </motion.div>

        {/* SEARCH BAR */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="relative mt-8 max-w-7xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl flex flex-col lg:flex-row overflow-visible"
        >

          {/* FROM */}
          <div className="flex-1 border border-[#CBD4E6] p-4 relative">
            <div className="flex items-center">
              <img src={departure} alt="departure" />
              <input
                type="text"
                placeholder="From where?"
                value={departureSuggest.input}
                onChange={departureSuggest.handleInputChange}
                onFocus={() => departureSuggest.setIsOpen(true)}
                className="ml-3 w-full outline-none text-[#7C8DB0]"
              />
            </div>
          </div>

          {/* TO */}
          <div className="flex-1 border border-[#CBD4E6] p-4 relative">
            <div className="flex items-center">
              <img src={arrival} alt="arrival" />
              <input
                type="text"
                placeholder="Where to?"
                value={arrivalSuggest.input}
                onChange={arrivalSuggest.handleInputChange}
                onFocus={() => arrivalSuggest.setIsOpen(true)}
                className="ml-3 w-full outline-none text-[#7C8DB0]"
              />
            </div>
          </div>

          {/* DATE */}
          <div className="flex-1 border border-[#CBD4E6] p-4 relative">
            <div
              className="flex items-center cursor-pointer"
              onClick={() => setOpenDate(!openDate)}
            >
              <img src={calendar} alt="calendar" />
              <span className="ml-3 text-black text-sm sm:text-base">
                {`${format(date[0].startDate, "dd/MM/yyyy")} - ${format(
                  date[0].endDate,
                  "dd/MM/yyyy"
                )}`}
              </span>
            </div>

            {openDate && (
              <div className="absolute top-16 left-0 z-50 scale-[0.85] sm:scale-100 origin-top-left">
                <DateRange
                  editableDateInputs
                  onChange={(item) => setDate([item.selection])}
                  moveRangeOnFirstSelection={false}
                  ranges={date}
                />
              </div>
            )}
          </div>

          {/* PASSENGERS */}
          <div className="flex-1 border border-[#CBD4E6] p-4 relative">
            <div
              className="flex items-center cursor-pointer"
              onClick={() => setOpenOptions(!openOptions)}
            >
              <img src={person} alt="person" />
              <span className="ml-3 text-[#7C8DB0] text-sm sm:text-base">
                {options.adult} Adult - {options.minor} Minor
              </span>
            </div>

            {openOptions && (
              <div className="absolute top-16 left-0 bg-white rounded-xl shadow-xl p-4 z-50 w-60">
                {["adult", "minor"].map((type) => (
                  <div key={type} className="flex justify-between items-center py-2">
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
              </div>
            )}
          </div>

          {/* BUTTON */}
          <Link to="/explore" className="w-full lg:w-auto">
            <motion.button
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 18px 40px rgba(96,93,236,0.28)",
              }}
              whileTap={{ scale: 0.97 }}
              className="w-full lg:w-[180px] h-full bg-[#605DEC] text-white font-semibold px-8 py-5 rounded-b-2xl lg:rounded-none lg:rounded-r-2xl"
            >
              Search Flights
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </header>
  );
}