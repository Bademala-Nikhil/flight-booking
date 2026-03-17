import {
  AiFillApple,
  AiOutlineCreditCard,
  AiOutlineGoogle,
} from "react-icons/ai";
import { BsPaypal } from "react-icons/bs";
import { FcGoogle } from "react-icons/fc";
import { SiBitcoin } from "react-icons/si";
import { IoLogoApple } from "react-icons/io";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "react-toastify";

import { iconfacebook } from "../assets/icons";
import { PriceDetails } from "../container";

const Payment = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [date, setDate] = useState("");
  const [ccv, setCcv] = useState("");

  const submitInputs = (e) => {
    e.preventDefault();

    if (
      name.trim() !== "" &&
      number.trim() !== "" &&
      ccv.trim() !== "" &&
      date.trim() !== ""
    ) {
      toast.success("Payment sent successfully");
      navigate("/confirm");
    } else {
      toast.warning("Please fill the card details");
    }
  };

  const inputStyle =
    "w-full border border-[#CBD5E1] rounded-xl px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#DBEAFE] text-[#334155] bg-white";

  return (
    <div className="w-full px-4 sm:px-8 lg:px-12 py-10 bg-[#F8FAFC] flex flex-col lg:flex-row gap-10">

      {/* LEFT PAYMENT SECTION */}
      <motion.div
        initial={{ opacity: 0, x: -70 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="flex-1 flex flex-col gap-10"
      >
        {/* HEADER */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h1 className="text-3xl font-bold text-[#0F172A]">
            Payment Method
          </h1>

          <p className="text-[#64748B] mt-3 leading-7">
            Secure checkout with encrypted payment processing and fraud protection.
          </p>

          {/* PAYMENT METHODS */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
            {[
              {
                icon: <AiOutlineCreditCard />,
                label: "Card",
                active: true,
              },
              {
                icon: <AiOutlineGoogle />,
                label: "Google Pay",
              },
              {
                icon: <AiFillApple />,
                label: "Apple Pay",
              },
              {
                icon: <BsPaypal />,
                label: "PayPal",
              },
              {
                icon: <SiBitcoin />,
                label: "Crypto",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.04 }}
                className={`rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer border ${
                  item.active
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-white text-[#2563EB] border-[#CBD5E1]"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm mt-1">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CARD DETAILS */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A]">
            Credit Card Details
          </h2>

          <div className="flex flex-col gap-4 mt-5">
            <input
              type="text"
              placeholder="Name on card"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputStyle}
            />

            <input
              type="text"
              placeholder="Card Number"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              className={inputStyle}
            />

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="MM / YY"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputStyle}
              />

              <input
                type="text"
                placeholder="CCV"
                value={ccv}
                onChange={(e) => setCcv(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>
        </section>

        {/* ACCOUNT CREATION */}
        <section className="bg-white rounded-3xl shadow-xl border border-[#E2E8F0] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A]">
            Create an Account
          </h2>

          <p className="text-[#64748B] mt-3 leading-7">
            Save trips, earn rewards, access faster future checkouts.
          </p>

          <div className="flex flex-col gap-4 mt-5">
            <input
              type="text"
              placeholder="Email or phone"
              className={inputStyle}
            />

            <input
              type="password"
              placeholder="Password"
              className={inputStyle}
            />
          </div>

          {/* SOCIAL LOGIN */}
          <div className="flex items-center gap-3 mt-7">
            <div className="h-px bg-[#CBD5E1] flex-1"></div>
            <span className="text-[#64748B]">or</span>
            <div className="h-px bg-[#CBD5E1] flex-1"></div>
          </div>

          <div className="flex flex-col gap-4 mt-6">
            {[
              {
                icon: <FcGoogle />,
                text: "Continue with Google",
              },
              {
                icon: <IoLogoApple className="text-black" />,
                text: "Continue with Apple",
              },
              {
                icon: (
                  <img
                    src={iconfacebook}
                    alt="facebook"
                    className="w-5 h-5"
                  />
                ),
                text: "Continue with Facebook",
              },
            ].map((item, index) => (
              <motion.button
                key={index}
                whileHover={{
                  scale: 1.02,
                  boxShadow:
                    "0px 15px 25px rgba(37,99,235,0.12)",
                }}
                className="w-full border border-[#CBD5E1] rounded-xl py-3 flex items-center justify-center gap-3"
              >
                {item.icon}
                <span className="text-[#2563EB]">{item.text}</span>
              </motion.button>
            ))}
          </div>
        </section>

        {/* POLICY */}
        <section className="bg-gradient-to-br from-[#EFF6FF] to-[#F8FAFC] rounded-3xl shadow-xl border border-[#DBEAFE] p-6">
          <h2 className="text-2xl font-semibold text-[#0F172A]">
            Cancellation Policy
          </h2>

          <p className="text-[#64748B] mt-3 leading-7">
            Free cancellation up to 30 days before departure.
            Flexible airline terms apply for selected routes.
          </p>
        </section>

        {/* ACTIONS */}
        <div className="flex flex-wrap gap-4">
          <Link to="/seat-selection">
            <motion.button
              whileHover={{ scale: 1.03 }}
              className="px-6 py-3 border border-[#2563EB] text-[#2563EB] rounded-xl"
            >
              Back to Seat Select
            </motion.button>
          </Link>

          <motion.button
            whileHover={{
              scale: 1.03,
              boxShadow: "0px 15px 25px rgba(37,99,235,0.18)",
            }}
            onClick={submitInputs}
            className="px-6 py-3 bg-[#2563EB] text-white rounded-xl"
          >
            Confirm & Pay
          </motion.button>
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

        <motion.button
          whileHover={{
            scale: 1.03,
            boxShadow: "0px 15px 25px rgba(37,99,235,0.18)",
          }}
          onClick={submitInputs}
          className="w-full bg-[#2563EB] text-white py-4 rounded-2xl font-semibold"
        >
          Confirm & Pay Securely
        </motion.button>
      </motion.div>
    </div>
  );
};

export default Payment;