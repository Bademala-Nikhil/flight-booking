import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { bag } from "../assets/images";
import { PriceDetails } from "../container";

const PassengerInfo = () => {
  const [sameAsPassenger, setSameAsPassenger] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const [emergencyFirstName, setEmergencyFirstName] = useState("");
  const [emergencyLastName, setEmergencyLastName] = useState("");
  const [emergencyEmail, setEmergencyEmail] = useState("");
  const [emergencyPhoneNumber, setEmergencyPhoneNumber] = useState("");

  const [numOfBag, setNumOfBag] = useState({
    numbag: 1,
  });

  const handleCheckboxChange = (e) => {
    setSameAsPassenger(e.target.checked);

    if (e.target.checked) {
      setEmergencyFirstName(firstName);
      setEmergencyLastName(lastName);
      setEmergencyEmail(email);
      setEmergencyPhoneNumber(phoneNumber);
    } else {
      setEmergencyFirstName("");
      setEmergencyLastName("");
      setEmergencyEmail("");
      setEmergencyPhoneNumber("");
    }
  };

  const handleBagNumber = (operation) => {
    setNumOfBag((prev) => ({
      numbag:
        operation === "i"
          ? prev.numbag + 1
          : Math.max(prev.numbag - 1, 0),
    }));
  };

  const inputStyle =
    "w-full border border-[#CBD5E1] rounded-xl px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] text-[#334155] bg-white";

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 flex flex-col lg:flex-row gap-10 bg-[#F8FAFC]">

      {/* LEFT FORM */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex flex-col gap-10"
      >

        {/* PASSENGER INFO */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Passenger Information
          </h1>

          <p className="text-[#64748B] mt-3 leading-7">
            Enter details exactly as shown on your government-issued ID.
          </p>

          <h2 className="mt-8 text-xl font-semibold text-[#2563EB]">
            Passenger 1 (Adult)
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mt-5">
            <input
              className={inputStyle}
              placeholder="First Name*"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />

            <input className={inputStyle} placeholder="Middle Name" />

            <input
              className={inputStyle}
              placeholder="Last Name*"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <input className={inputStyle} placeholder="Date of Birth*" />
            <input className={inputStyle} placeholder="Suffix" />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <input
              className={inputStyle}
              placeholder="Email Address*"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              className={inputStyle}
              placeholder="Phone Number*"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <input className={inputStyle} placeholder="Redress Number" />
            <input className={inputStyle} placeholder="Known Traveller Number" />
          </div>
        </section>

        {/* EMERGENCY CONTACT */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A]">
            Emergency Contact
          </h2>

          <label className="flex gap-3 mt-4 text-[#64748B]">
            <input
              type="checkbox"
              checked={sameAsPassenger}
              onChange={handleCheckboxChange}
            />
            Same as Passenger 1
          </label>

          <div className="grid md:grid-cols-2 gap-4 mt-5">
            <input
              className={inputStyle}
              placeholder="First Name"
              value={sameAsPassenger ? firstName : emergencyFirstName}
              onChange={(e) => setEmergencyFirstName(e.target.value)}
            />

            <input
              className={inputStyle}
              placeholder="Last Name"
              value={sameAsPassenger ? lastName : emergencyLastName}
              onChange={(e) => setEmergencyLastName(e.target.value)}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <input
              className={inputStyle}
              placeholder="Email"
              value={sameAsPassenger ? email : emergencyEmail}
              onChange={(e) => setEmergencyEmail(e.target.value)}
            />

            <input
              className={inputStyle}
              placeholder="Phone"
              value={sameAsPassenger ? phoneNumber : emergencyPhoneNumber}
              onChange={(e) => setEmergencyPhoneNumber(e.target.value)}
            />
          </div>
        </section>

        {/* BAG INFO */}
        <section className="bg-gradient-to-br from-[#EFF6FF] to-[#F8FAFC] rounded-3xl shadow-xl border border-[#DBEAFE] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A]">
            Bag Information
          </h2>

          <p className="text-[#64748B] mt-3 leading-7">
            First checked bag is free. Loyalty members may receive extra baggage benefits.
          </p>

          <div className="flex justify-between items-center mt-6 flex-wrap gap-6">
            <div>
              <p className="text-[#64748B]">Passenger 1</p>
              <p className="text-[#0F172A] font-semibold">
                {firstName || "First"} {lastName || "Last"}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => handleBagNumber("d")}
                className="text-2xl text-[#2563EB]"
              >
                -
              </button>

              <span className="font-semibold text-lg">{numOfBag.numbag}</span>

              <button
                onClick={() => handleBagNumber("i")}
                className="text-2xl text-[#2563EB]"
              >
                +
              </button>
            </div>
          </div>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-wrap gap-4">
          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 15px 25px rgba(37,99,235,0.15)",
            }}
            className="px-6 py-3 border border-[#2563EB] text-[#2563EB] rounded-xl"
          >
            Save & Close
          </motion.button>

          <Link to="/seat-selection">
            <motion.button
              whileHover={{
                scale: 1.03,
                boxShadow: "0px 15px 25px rgba(37,99,235,0.15)",
              }}
              className="px-6 py-3 bg-[#2563EB] text-white rounded-xl"
            >
              Select Seats
            </motion.button>
          </Link>
        </div>
      </motion.div>

      {/* RIGHT SIDEBAR */}
      <motion.div
        initial={{ opacity: 0, x: 70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-[420px] flex flex-col gap-8"
      >
        <PriceDetails />

        <div className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-4">
          <img
            src={bag}
            alt="bag"
            className="w-full object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
};

export default PassengerInfo;